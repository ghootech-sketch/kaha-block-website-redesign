'use client';
import {useEffect,useState,useRef} from 'react';
import {allowedHost,classify,getPreference,setPreference,rememberSource,trackWhatsAppIntent,setLeadTrackingActive,hasPrivacySignal,permitsMeasurement,type TrackingMode,type Brand} from '../lib/lead-intent';
export default function LeadConsent({brand,lang='id'}:{brand:Brand;lang?:string}){
 const [enabled,setEnabled]=useState(false),[choice,setChoice]=useState<string|null>(null);
 const [mode,setMode]=useState<TrackingMode>('opt_in');
 const [privacySignal,setPrivacySignal]=useState(false);
 const source=useRef<ReturnType<typeof classify>>({source:'unknown',campaign:null});
 useEffect(()=>{
  if(!allowedHost(brand,location.hostname))return;
  source.current=classify(location.href,document.referrer);
  let active=true;
  fetch('/api/lead-intent',{cache:'no-store',credentials:'same-origin'}).then(r=>r.ok?r.json():null).then(d=>{
   if(active&&d?.enabled===true){const m:TrackingMode=d.mode==='automatic'?'automatic':'opt_in';setMode(m);setChoice(getPreference());setPrivacySignal(hasPrivacySignal());if(m==='opt_in')rememberSource(source.current);setEnabled(true);setLeadTrackingActive(brand,m);}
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
   const next=trackWhatsAppIntent(brand,a.href,a.getAttribute('data-cta-location')||a.id||'unlabeled_whatsapp',true,mode);
   if(next===a.href)return;
   // Let browser open WA normally. Do not delay or prevent default.
   a.href=next;setTimeout(()=>{if(a.getAttribute('href')===next)a.setAttribute('href',old);},0);
  };
  document.addEventListener('click',handler,true);
  return()=>document.removeEventListener('click',handler,true);
 },[enabled,brand,mode]);
 const en=lang==='en';
 if(!enabled)return null;
 const change=(v:'yes'|'no')=>{setPreference(v,source.current,mode);setChoice(getPreference());};
 const permitted=permitsMeasurement(mode,choice,privacySignal);
 return <section aria-label={en?'Contact privacy':'Privasi kontak'} style={{padding:'14px 16px 100px',background:'#f8fafc',color:'#475569',borderTop:'1px solid #e2e8f0',fontSize:12,lineHeight:1.6,textAlign:'center'}}>
 <div style={{maxWidth:900,margin:'0 auto'}}>
 <strong>{en?'Contact privacy':'Privasi kontak'}</strong>
 <p style={{margin:'4px 0'}}>{en?'Contact measurement by GHOTECH records a reference, time, page and traffic category only when WhatsApp is clicked. No chat text or phone number is saved by this feature. A reference may be matched to an incoming message after verification.':'Pengukuran kontak oleh GHOTECH mencatat referensi, waktu, halaman dan kategori sumber trafik hanya saat WhatsApp diklik. Fitur ini tidak menyimpan isi chat atau nomor telepon. Referensi dapat dicocokkan dengan pesan masuk setelah verifikasi.'}</p>
 <p style={{margin:'4px 0'}}>{en?'You can contact us regardless of your preference.':'Anda tetap dapat menghubungi kami apa pun pilihan Anda.'}</p>
 {privacySignal?<span>{en?'Browser privacy preference respected. Measurement disabled.':'Preferensi privasi browser dihormati. Pengukuran nonaktif.'}</span>:<button type="button" onClick={()=>change(permitted?'no':'yes')} style={{minHeight:44,textDecoration:'underline',cursor:'pointer',color:'#163b5c',fontWeight:600}}>{en?(permitted?'Disable contact measurement':'Enable contact measurement'):(permitted?'Nonaktifkan pengukuran kontak':'Aktifkan pengukuran kontak')}</button>}
 </div>
 </section>;
}
