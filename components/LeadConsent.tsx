'use client';
import {useEffect,useState,useRef} from 'react';
import {allowedHost,classify,getPreference,setPreference,rememberSource,trackWhatsAppIntent,setLeadTrackingActive,type Brand} from '../lib/lead-intent';
export default function LeadConsent({brand,lang='id'}:{brand:Brand;lang?:string}){
 const [enabled,setEnabled]=useState(false),[choice,setChoice]=useState<string|null>(null);
 const source=useRef<ReturnType<typeof classify>>({source:'unknown',campaign:null});
 useEffect(()=>{
  if(!allowedHost(brand,location.hostname))return;
  source.current=classify(location.href,document.referrer);
  let active=true;
  fetch('/api/lead-intent',{cache:'no-store',credentials:'same-origin'}).then(r=>r.ok?r.json():null).then(d=>{
   if(active&&d?.enabled===true){setChoice(getPreference());rememberSource(source.current);setEnabled(true);setLeadTrackingActive(brand);}
  }).catch(()=>{});
  return()=>{active=false;setLeadTrackingActive(null);};
 },[brand]);
 useEffect(()=>{
  if(!enabled)return;
  const seen=new WeakSet<Event>();
  const handler=(e:MouseEvent)=>{
   if(!e.isTrusted||seen.has(e)||e.button!==0)return;
   seen.add(e);
   const target=e.target;
   const a=target instanceof Element?target.closest('a[href]'):null;
   if(!(a instanceof HTMLAnchorElement))return;
   const old=a.getAttribute('href');if(!old)return;
   const next=trackWhatsAppIntent(brand,a.href,a.getAttribute('data-cta-location')||a.id||'unlabeled_whatsapp',true);
   if(next===a.href)return;
   // Let browser open WA normally. Do not delay or prevent default.
   a.href=next;setTimeout(()=>{if(a.getAttribute('href')===next)a.setAttribute('href',old);},0);
  };
  document.addEventListener('click',handler,true);
  return()=>document.removeEventListener('click',handler,true);
 },[enabled,brand]);
 const en=lang==='en';
 if(!enabled)return null;
 const change=(v:'yes'|'no')=>{setPreference(v,source.current);setChoice(getPreference());};
 return <aside aria-label={en?'Optional measurement':'Pengukuran opsional'} className="gho-lead-preferences">
 <style>{`
 .gho-lead-preferences{position:fixed;z-index:70;left:12px;bottom:calc(92px + env(safe-area-inset-bottom,0px));max-width:calc(100vw - 24px);font:inherit;font-size:13px;line-height:1.5;color:#334155;pointer-events:auto}
 .gho-lead-panel{width:352px;max-width:100%;max-height:calc(100dvh - 180px);overflow:auto;box-sizing:border-box;background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:14px;box-shadow:0 4px 18px rgba(15,23,42,.13)}
 .gho-lead-panel p{margin:6px 0 12px}
 .gho-lead-actions{display:flex;gap:8px}
 .gho-lead-actions button{flex:1;min-height:44px;cursor:pointer;border:1px solid #64748b;border-radius:6px;background:#fff;color:#163b5c;font:inherit;font-weight:600}
 .gho-lead-actions button:focus-visible,.gho-lead-toggle:focus-visible{outline:3px solid #2563eb;outline-offset:2px}
 .gho-lead-toggle{min-height:44px;cursor:pointer;background:#fff;color:#334155;border:1px solid #cbd5e1;border-radius:6px;padding:6px 10px;font:inherit;font-size:11px;box-shadow:0 2px 8px rgba(15,23,42,.1)}
 @media(min-width:768px){.gho-lead-preferences{left:20px;bottom:24px}}
 @media(max-height:420px){.gho-lead-preferences{bottom:calc(72px + env(safe-area-inset-bottom,0px))}.gho-lead-panel{max-height:calc(100dvh - 120px)}}
 `}</style>
 {choice===null?<div className="gho-lead-panel">
 <strong>{en?'Optional measurement':'Pengukuran opsional'}</strong>
 <p>{en?'Allow GHOTECH to record click time, page, traffic category and a WhatsApp reference to evaluate services. Chat content and phone numbers are not stored by this feature. WhatsApp works without permission.':'Izinkan GHOTECH mencatat waktu klik, halaman, kategori sumber trafik dan referensi WhatsApp untuk evaluasi layanan. Fitur ini tidak menyimpan isi chat atau nomor telepon. WhatsApp tetap bisa digunakan tanpa izin.'}</p>
 <div className="gho-lead-actions">
 <button type="button" onClick={()=>change('yes')}>{en?'Allow':'Izinkan'}</button>
 <button type="button" onClick={()=>change('no')}>{en?'Decline':'Tolak'}</button>
 </div></div>:<button className="gho-lead-toggle" type="button" onClick={()=>change(choice==='yes'?'no':'yes')}>{en?(choice==='yes'?'Measurement on — disable':'Measurement off — enable'):(choice==='yes'?'Pengukuran aktif — nonaktifkan':'Pengukuran nonaktif — aktifkan')}</button>}
 </aside>;
}
