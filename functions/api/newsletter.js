// Cloudflare Pages Function. All credentials come from server-side bindings.
const segment='9f25c650-0f8f-43d8-87e2-dc58621452bf';
const site='https://norsenomad.com', sender='The Raven’s Dispatch <dispatch@news.norsenomad.com>';
const reply=(status,message,extra={})=>Response.json({message,...extra},{status,headers:{'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
const ready=e=>e.NEWSLETTER_ENABLED==='true'&&e.RESEND_API_KEY&&e.NEWSLETTER_TOKEN_SECRET?.length>=32&&e.TURNSTILE_SECRET&&e.TURNSTILE_SITE_KEY&&e.NEWSLETTER_DB;
const validEmail=e=>typeof e==='string'&&e.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const bytes=s=>new TextEncoder().encode(s);
const enc=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));
async function key(secret){return crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',bytes(secret)),{name:'AES-GCM'},false,['encrypt','decrypt']);}
async function seal(email,secret){const iv=crypto.getRandomValues(new Uint8Array(12));const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(secret),bytes(JSON.stringify({email,expires:Date.now()+3600000})));return enc(iv)+'.'+enc(cipher);}
async function unseal(token,secret){try{if(typeof token!=='string'||token.length>1024)return null;const [iv,data,...rest]=token.split('.');if(rest.length)return null;const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:dec(iv)},await key(secret),dec(data));const obj=JSON.parse(new TextDecoder().decode(plain));return obj.expires>Date.now()&&validEmail(obj.email)?obj.email:null;}catch{return null;}}
async function resend(env,path,method='GET',body){return fetch('https://api.resend.com'+path,{method,headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});}
// D1 fixed-window budgets. Keys are HMAC digests, never raw IPs or addresses.
async function budget(env,request,action,email){
  const now=Math.floor(Date.now()/1000);
  const ip=request.headers.get('CF-Connecting-IP')||'unknown';
  const hmac=await crypto.subtle.importKey('raw',bytes(env.NEWSLETTER_TOKEN_SECRET),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const digest=async value=>enc(await crypto.subtle.sign('HMAC',hmac,bytes(value)));
  const checks=action==='subscribe'?[['ip:'+ip,600,6],['email:'+email,3600,2]]:[['confirm-ip:'+ip,600,20],['confirm-email:'+email,3600,5]];
  const statements=await Promise.all(checks.map(async ([value,seconds,max])=>{
    const window=Math.floor(now/seconds);
    const bucket=await digest(value+':'+seconds+':'+window);
    return env.NEWSLETTER_DB.prepare('INSERT INTO newsletter_rate_limit(bucket,hits,expires_at) VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 RETURNING hits').bind(bucket,(window+1)*seconds);
  }));
  // D1 batch is atomic. Database failure fails closed and does not send email.
  const results=await env.NEWSLETTER_DB.batch(statements);
  if(results.length!==checks.length||results.some(r=>!r.success||!Number.isInteger(r.results?.[0]?.hits)))throw new Error('Rate limit unavailable');
  await env.NEWSLETTER_DB.prepare('DELETE FROM newsletter_rate_limit WHERE expires_at < ?').bind(now-86400).run();
  if(!results.every((r,i)=>r.results[0].hits<=checks[i][2]))return false;
  if(action!=='subscribe')return true;
  const day=Math.floor(now/86400);
  const daily=await env.NEWSLETTER_DB.prepare('INSERT INTO newsletter_rate_limit(bucket,hits,expires_at) VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 RETURNING hits').bind(await digest('daily:'+day),(day+1)*86400).first('hits');
  if(!Number.isInteger(daily))throw new Error('Rate limit unavailable');
  return daily<=60;
}
export async function onRequestGet({env}){return reply(200,'Newsletter availability',{sitekey:ready(env)?env.TURNSTILE_SITE_KEY:null});}
export async function onRequestPost({request,env}){
  if(!ready(env))return reply(503,'Website subscriptions are temporarily unavailable.');
  if(request.headers.get('Origin')!==site)return reply(403,'Invalid request.');
  if(!request.headers.get('Content-Type')?.startsWith('application/json'))return reply(415,'Invalid request.');
  let data;try{const body=await request.text();if(body.length>4096)return reply(413,'Request too large.');data=JSON.parse(body);if(!data||typeof data!=='object')return reply(400,'Invalid request.');}catch{return reply(400,'Invalid request.');}
  try{
    if(data.action==='subscribe'){
      const email=typeof data.email==='string'?data.email.trim().toLowerCase():'';
      if(!validEmail(email)||data.consent!==true||typeof data.token!=='string'||data.token.length>2048)return reply(400,'Enter a valid email, agree to subscribe, and complete the security check.');
      const verified=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret:env.TURNSTILE_SECRET,response:data.token})});
      const check=await verified.json();if(!verified.ok||!check.success||check.hostname!=='norsenomad.com'||check.action!=='newsletter')return reply(400,'Security check expired. Please try again.');
      if(!await budget(env,request,'subscribe',email))return reply(429,'Too many requests. Please try again later.');
      const confirm=site+'/newsletter#confirm='+await seal(email,env.NEWSLETTER_TOKEN_SECRET);
      const sent=await resend(env,'/emails','POST',{from:sender,to:[email],reply_to:'contact@norsenomad.com',subject:'Confirm your Raven’s Dispatch subscription',text:'Confirm your subscription by opening this link: '+confirm+'\n\nIf you did not request this, ignore this email. This link expires in one hour.'});
      if(!sent.ok)return reply(503,'We could not send the confirmation email. Please try again later.');
      return reply(200,'Check your inbox for a confirmation email. You are not subscribed until you confirm.');
    }
    if(data.action==='confirm'){
      const email=await unseal(data.token,env.NEWSLETTER_TOKEN_SECRET);if(!email)return reply(400,'This confirmation link is invalid or has expired.');
      if(!await budget(env,request,'confirm',email))return reply(429,'Too many requests. Please try again later.');
      const existing=await resend(env,'/contacts/'+encodeURIComponent(email));
      if(existing.ok){const contact=await existing.json();if(contact.unsubscribed!==false||!contact.id)return reply(409,'This address has previously opted out. Contact us to request a new subscription.');const added=await resend(env,'/contacts/'+encodeURIComponent(contact.id)+'/segments/'+segment,'POST');if(!added.ok)return reply(503,'Could not complete your subscription. Please try again.');}
      else if(existing.status===404){const created=await resend(env,'/contacts','POST',{email,segments:[{id:segment}]});if(!created.ok)return reply(503,'Could not complete your subscription. Please try again.');}
      else return reply(503,'Could not complete your subscription. Please try again.');
      return reply(200,'Subscription confirmed.');
    }
    return reply(400,'Invalid request.');
  }catch{return reply(503,'The subscription service is temporarily unavailable.');}
}
