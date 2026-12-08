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
 return <aside aria-label={en?'Optional measurement':'Pengukuran opsional'} style={{fontSize:12,lineHeight:1.5,padding:'8px 12px',background:'#f8fafc',color:'#334155',borderBottom:'1px solid #e2e8f0'}}>
 {choice===null?<div style={{display:'flex',alignItems:'center',justifyContent:'center',flexWrap:'wrap',gap:8}}>
 <span>{en?'Optional: allow GHOTECH to record click time, page, traffic category and a WhatsApp reference for service measurement. No chat content or phone number is stored. You can contact us without agreeing.':'Opsional: izinkan GHOTECH mencatat waktu klik, halaman, kategori sumber trafik dan referensi WhatsApp untuk evaluasi layanan. Isi chat dan nomor telepon tidak disimpan. Anda tetap dapat menghubungi kami tanpa menyetujui.'}</span>
 <button type="button" style={{padding:'4px 10px',background:'#163b5c',color:'white',borderRadius:4}} onClick={()=>change('yes')}>{en?'Allow':'Izinkan'}</button>
 <button type="button" style={{padding:'4px 10px',border:'1px solid #64748b',borderRadius:4}} onClick={()=>change('no')}>{en?'Decline':'Tolak'}</button>
 </div>:<div style={{textAlign:'center'}}><button type="button" style={{textDecoration:'underline'}} onClick={()=>change(choice==='yes'?'no':'yes')}>{en?(choice==='yes'?'Optional measurement on — disable':'Optional measurement off — enable'):(choice==='yes'?'Pengukuran opsional aktif — nonaktifkan':'Pengukuran opsional nonaktif — aktifkan')}</button></div>}
 </aside>;
}
