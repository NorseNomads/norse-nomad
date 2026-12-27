import React,{useEffect,useRef,useState} from 'react';
import { DispatchArchive } from './DispatchArchive.jsx';
import './newsletter.css';

const api='/api/newsletter';
export default function Newsletter(){
  const [email,setEmail]=useState(''),[consent,setConsent]=useState(false),[config,setConfig]=useState(null),[token,setToken]=useState(''),[status,setStatus]=useState(''),[busy,setBusy]=useState(false);
  const [confirmToken]=useState(()=>new URLSearchParams((location.hash||'').slice(1)).get('confirm')||'');
  const widget=useRef(null),widgetId=useRef(null);
  useEffect(()=>{if(confirmToken)return;let active=true;fetch(api,{cache:'no-store'}).then(r=>r.ok?r.json():null).then(c=>{if(active)setConfig(c||{});}).catch(()=>{if(active)setConfig({});});return()=>{active=false};},[confirmToken]);
  useEffect(()=>{if(!config?.sitekey||!widget.current)return;let active=true;const render=()=>{if(active&&widget.current&&window.turnstile&&widgetId.current===null){widgetId.current=window.turnstile.render(widget.current,{sitekey:config.sitekey,action:'newsletter',size:'flexible',callback:setToken,'expired-callback':()=>setToken(''),'error-callback':()=>setToken('')})}};let script=document.querySelector('script[data-dispatch-turnstile]');if(!script){script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;script.dataset.dispatchTurnstile='1';document.head.appendChild(script)}if(window.turnstile)render();else script.addEventListener('load',render);return()=>{active=false;script.removeEventListener('load',render);if(widgetId.current!==null&&window.turnstile){window.turnstile.remove(widgetId.current);widgetId.current=null}};},[config]);
  async function send(payload){setBusy(true);setStatus('');try{const res=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await res.json();setStatus(data.message||'Could not complete the request. Please try again.');if(res.ok&&payload.action==='confirm'){history.replaceState(null,'','/newsletter');location.assign('/dispatch/joined');}else if(res.ok){setEmail('');setConsent(false)}}catch{setStatus('The subscription service is temporarily unavailable. Please try again later.')}finally{setBusy(false);setToken('');if(widgetId.current!==null)window.turnstile?.reset(widgetId.current);}}

  // Only offer a form when the server reports a configured sending service.
  // A confirmation must be intentional, even when a mail scanner opens a link.
  if (confirmToken) return <main className="rd-archive dispatch-confirm">
    <section aria-labelledby="dispatch-confirm-title" className="dispatch-signup">
      <h1 id="dispatch-confirm-title">Confirm your subscription</h1>
      <p>Receive The Raven’s Dispatch from Norse Nomad by email.</p>
      <button type="button" disabled={busy} onClick={()=>send({action:'confirm',token:confirmToken})}>
        {busy?'Confirming…':'Confirm subscription'}
      </button>
      <p role="status" aria-live="polite">{status}</p>
      <a href="/newsletter">Back to all issues</a>
    </section>
  </main>;
  const form = config?.sitekey ? <section id="subscribe" className="dispatch-signup" aria-labelledby="dispatch-signup-title">
    <h2 id="dispatch-signup-title">Receive The Raven’s Dispatch</h2>
    <p>Get Erin’s illustrated letters about Norse mythology, archaeology and history by email.</p>
    <form onSubmit={e=>{e.preventDefault();if(!busy&&token&&consent)send({action:'subscribe',email,consent,token})}}>
      <label htmlFor="dispatch-email">Email address</label>
      <input id="dispatch-email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required maxLength={254}/>
      <label className="dispatch-consent">
        <input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)}/>
        <span>I agree to receive Norse Nomad’s newsletter. I can unsubscribe at any time.</span>
      </label>
      <div ref={widget}/>
      <button type="submit" disabled={busy||!token||!consent}>{busy?'Sending…':'Subscribe free'}</button>
    </form>
    <p role="status" aria-live="polite">{status}</p>
    <small>Read our <a href="/privacy">privacy policy</a>.</small>
  </section> : null;
  return <DispatchArchive signup={form}/>;
}
