import {RULES} from './engine.mjs';
import {Store} from './store.mjs';
import {BUILD,clock} from './runner.mjs';
import {dashboard} from './dashboard.mjs';
import {LabStore,appState,appDashboard} from './lab/app.mjs';
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
const json=(data,status=200)=>Response.json({...data,projectStopped:true}, {status,headers});
const archived=html=>html.replace(/<meta http-equiv="refresh"[^>]*>/i,'').replace('<main>', '<main><p role="status"><strong>Project stopped.</strong> Scheduled scans and paper trades are off. The figures below are archived.</p>');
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
   state.strategies=state.strategies.map(strategy=>({...strategy,state:'STOPPED',message:'Archived paper results'}));
   if(path==='/api/app') return json(state,data.storageError?503:200);
   return new Response(request.method==='HEAD'?null:archived(appDashboard(state)),{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}});
  }
  if(path==='/api/status') return json({...data,trades:undefined,runs:undefined,review:undefined},data.storageError?503:200);
  if(path==='/api/trades') return json({build:BUILD,mode:'PAPER',liveEnabled:false,trades:data.trades||[],storageError:!!data.storageError},data.storageError?503:200);
  if(path==='/api/review') return json({build:BUILD,mode:'PAPER',liveEnabled:false,review:data.review||null,storageError:!!data.storageError},data.storageError?503:200);
  return new Response(request.method==='HEAD'?null:archived(dashboard(data)),{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}});
 },
 // Ignore any invocations while Cloudflare removes the old trigger.
 async scheduled() {}
};
