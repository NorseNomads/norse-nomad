import {RULES} from './engine.mjs';
import {Store} from './store.mjs';
import {runPaper,BUILD,clock} from './runner.mjs';
import {dashboard} from './dashboard.mjs';
import {LabStore,runLab,appState,appDashboard} from './lab/app.mjs';
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
const json=(data,status=200)=>Response.json(data,{status,headers});
export async function readDashboard(env) {
 const db=env.DB?.withSession?env.DB.withSession('first-primary'):env.DB;
 const store=new Store(db),now=clock();
 const [latest,stats,trades,runs,review]=await Promise.all([store.latest(),store.stats(now),store.trades(),store.runs(),store.lastReview()]);
 return {build:BUILD,mode:'PAPER',liveEnabled:false,now,rules:RULES,latest,stats,trades,runs,review};
}
export default {
 async fetch(request,env) {
  if(!['GET','HEAD'].includes(request.method)) return new Response('Read-only dashboard',{status:405,headers:{...headers,Allow:'GET, HEAD'}});
  const path=new URL(request.url).pathname;
  if(!['/','/polymarket','/api/app','/api/status','/api/trades','/api/review','/api/report'].includes(path)) return new Response('Not found',{status:404,headers});
  if(path==='/api/report') {
   try {return json({build:BUILD,...await new Store(env.DB).audit(clock())});}
   catch {return json({build:BUILD,mode:'PAPER',liveEnabled:false,storageError:true},503);}
  }
  let data;
  try { data=await readDashboard(env); }
  catch { data={build:BUILD,mode:'PAPER',liveEnabled:false,now:clock(),storageError:true}; }
  if(path==='/'||path==='/api/app') {
   let lab;try {const db=env.DB?.withSession?env.DB.withSession('first-primary'):env.DB;lab=await new LabStore(db).latest();}catch{}
   const state=appState(lab,data,clock());
   if(path==='/api/app') return json(state,data.storageError?503:200);
   return new Response(request.method==='HEAD'?null:appDashboard(state),{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}});
  }
  if(path==='/api/status') return json({...data,trades:undefined,runs:undefined,review:undefined},data.storageError?503:200);
  if(path==='/api/trades') return json({build:BUILD,mode:'PAPER',liveEnabled:false,trades:data.trades||[],storageError:!!data.storageError},data.storageError?503:200);
  if(path==='/api/review') return json({build:BUILD,mode:'PAPER',liveEnabled:false,review:data.review||null,storageError:!!data.storageError},data.storageError?503:200);
  return new Response(request.method==='HEAD'?null:dashboard(data),{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}});
 },
 async scheduled(controller,env) {
  const results=await Promise.allSettled([runPaper(env),runLab(env)]);
  for(let i=0;i<results.length;i++) if(results[i].status==='rejected') console.error(JSON.stringify({component:i===0?'polymarket':'lab',message:String(results[i].reason?.message||'Scheduled scan failed').slice(0,180)}));
 }
};
