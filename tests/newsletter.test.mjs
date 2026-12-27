import {test} from 'node:test';
import assert from 'node:assert/strict';
import {onRequestGet,onRequestPost} from '../functions/api/newsletter.js';

function makeDb(){
  const counts=new Map();
  function increment(bucket){let n=(counts.get(bucket)||0)+1;counts.set(bucket,n);return n;}
  return {prepare(sql){return {bind(...args){return {args,sql,run:async()=>({success:true}),first:async()=>increment(args[0])}}}},batch:async statements=>statements.map(s=>({success:true,results:[{hits:increment(s.args[0])}]}))};
}
const env={NEWSLETTER_DB:makeDb(),NEWSLETTER_ENABLED:'true',RESEND_API_KEY:'fake-key',NEWSLETTER_TOKEN_SECRET:'test-secret-not-a-real-credential-000',TURNSTILE_SECRET:'fake-turnstile-secret',TURNSTILE_SITE_KEY:'fake-public-site-key'};
const site='https://norsenomad.com';
const segment='9f25c650-0f8f-43d8-87e2-dc58621452bf';
function request(payload,options={}){
  return onRequestPost({env:options.env??env,request:new Request(site+'/api/newsletter',{method:'POST',headers:{Origin:options.origin??site,'Content-Type':'application/json'},body:JSON.stringify(payload)})});
}
const signUp={action:'subscribe',email:'Subscriber@EXAMPLE.COM',consent:true,token:'fake-token'};
test('newsletter stays disabled until all bindings are available',async()=>{
  const r=await onRequestGet({env:{...env,NEWSLETTER_ENABLED:'false'}});
  assert.equal((await r.json()).sitekey,null);
  assert.equal((await request(signUp,{env:{...env,RESEND_API_KEY:undefined}})).status,503);
  assert.equal((await request(signUp,{env:{...env,NEWSLETTER_DB:undefined}})).status,503);
  assert.equal((await (await onRequestGet({env})).json()).sitekey,env.TURNSTILE_SITE_KEY);
});
test('rejects malformed email, missing consent, cross-site POST and invalid confirmation',async()=>{
  assert.equal((await request({...signUp,email:'bad'})).status,400);
  assert.equal((await request({...signUp,consent:false})).status,400);
  assert.equal((await request(signUp,{origin:'https://example.org'})).status,403);
  assert.equal((await request({action:'confirm',token:'not-valid'})).status,400);
});
test('double opt-in adds contacts only after valid confirmation; suppressions are preserved',async(t)=>{
  let calls=[],confirmation='',existing=null,fail=false;
  t.mock.method(globalThis,'fetch',async(url,options)=>{
    calls.push({url,method:options.method??'GET',body:options.body?JSON.parse(options.body):null});
    if(url.includes('siteverify')) return Response.json({success:!fail,hostname:'norsenomad.com',action:'newsletter'});
    if(url.endsWith('/emails')){
      const p=JSON.parse(options.body);
      assert.deepEqual(p.to,['subscriber@example.com']);
      confirmation=p.text.match(/#confirm=([^\n\s]+)/)[1];
      return Response.json({id:'fake-message'});
    }
    if(url.includes('/contacts/')&&options.method==='GET'){
      return existing?Response.json(existing):Response.json({}, {status:404});
    }
    if(url==='https://api.resend.com/contacts'&&options.method==='POST'){
      assert.deepEqual(JSON.parse(options.body),{email:'subscriber@example.com',segments:[{id:segment}]});
      existing={id:'fake-contact',unsubscribed:false};
      return Response.json({id:'fake-contact'});
    }
    if(url.endsWith('/segments/'+segment)&&options.method==='POST') return Response.json({id:'fake-contact'});
    throw Error('Unexpected API call: '+url);
  });
  fail=true;
  assert.equal((await request(signUp)).status,400);
  assert.equal(calls.length,1);
  calls=[];fail=false;
  assert.equal((await request(signUp)).status,200);
  assert.equal(calls.length,2);
  assert.ok(confirmation);
  assert.ok(!calls.some(c=>c.url.includes('/contacts')));
  calls=[];
  const tampered=confirmation.slice(0,-4)+'AAAA';
  assert.equal((await request({action:'confirm',token:tampered})).status,400);
  assert.equal(calls.length,0);
  assert.equal((await request({action:'confirm',token:confirmation})).status,200);
  assert.equal(calls.filter(c=>c.method==='POST').length,1);
  calls=[];
  assert.equal((await request({action:'confirm',token:confirmation})).status,200);
  assert.ok(calls.some(c=>c.url.endsWith('/segments/'+segment)&&c.method==='POST'));
  existing={id:'fake-contact',unsubscribed:true};calls=[];
  assert.equal((await request({action:'confirm',token:confirmation})).status,409);
  assert.equal(calls.length,1);
  assert.equal(calls[0].method,'GET');
  assert.equal((await request(signUp)).status,200);
  calls=[];
  assert.equal((await request(signUp)).status,429);
  assert.equal(calls.filter(c=>c.url.endsWith('/emails')).length,0);

});
