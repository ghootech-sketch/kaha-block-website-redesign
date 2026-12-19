export type Brand = 'KSM' | 'KB';
export type TrackingMode = 'opt_in' | 'automatic';
export type Source = 'google_ads' | 'organic' | 'gbp' | 'referral' | 'direct' | 'unknown';
type Attribution = {source: Source; campaign: string | null};
const preference = 'gho_lead_consent_v1';
const attribution = 'gho_lead_source_v1';
const hosts = {KSM:['kahasuksesmandiri.com','www.kahasuksesmandiri.com'],KB:['kahablock.com','www.kahablock.com']};
const numbers = {KSM:['6281318948968','6281283812475'],KB:['628558893030','6281318948968']};
export function allowedHost(brand:Brand,host:string){return hosts[brand].includes(host.toLowerCase());}
export function classify(href:string,referrer:string):Attribution{
 try{
  const u=new URL(href),q=u.searchParams;
  const medium=(q.get('utm_medium')||'').toLowerCase(),source=(q.get('utm_source')||'').toLowerCase(),campaign=(q.get('utm_campaign')||'').toLowerCase();
  if(['gclid','gbraid','wbraid'].some(key=>q.get(key)?.trim())||(source==='google'&&['cpc','ppc','paidsearch','paid_search'].includes(medium)))return {source:'google_ads',campaign:null};
  if(source==='google'&&campaign==='gbp')return {source:'gbp',campaign:'gbp'};
  if(referrer){const r=new URL(referrer);if(r.hostname===u.hostname||r.hostname.replace(/^www\./,'')===u.hostname.replace(/^www\./,''))return {source:'unknown',campaign:null};if(/(^|\.)google\.(com|co\.id|id|com\.sg)$/.test(r.hostname))return {source:'organic',campaign:null};return {source:'referral',campaign:null};}
  if(source==='google'&&medium==='organic')return {source:'organic',campaign:null};
  if(source||medium)return {source:'unknown',campaign:null};
  return {source:'direct',campaign:null};
 }catch{return {source:'unknown',campaign:null};}
}
export function safePath(path:string){return /^\/(?:[a-zA-Z0-9/_-]{0,299})$/.test(path)?path:'/unknown';}
export function safeCta(value:string){return /^[a-zA-Z0-9_-]{1,80}$/.test(value)?value:'unlabeled_whatsapp';}
export function getPreference(){try{return sessionStorage.getItem(preference);}catch{return null;}}
export function setPreference(value:'yes'|'no',source:Attribution,mode:TrackingMode='opt_in'){recent=undefined;try{sessionStorage.setItem(preference,value);if(value==='yes'&&mode==='opt_in')sessionStorage.setItem(attribution,JSON.stringify(source));else sessionStorage.removeItem(attribution);}catch{/* preference unavailable */}}
export function rememberSource(source:Attribution){
 try{if(getPreference()!=='yes')return;const old=sessionStorage.getItem(attribution);if(!old||source.source==='google_ads'||source.source==='gbp')sessionStorage.setItem(attribution,JSON.stringify(source));}catch{}
}
export function addReference(brand:Brand,href:string,ref:string):string{
 try{
  const u=new URL(href);
  if(u.protocol!=='https:'||!['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(u.hostname))return href;
  const phone=u.hostname==='wa.me'?u.pathname.slice(1).replace(/\D/g,''): (u.searchParams.get('phone')||'').replace(/\D/g,'');
  if(!numbers[brand].includes(phone))return href;
  const text=(u.searchParams.get('text')||'').replace(/\n?Ref: (?:KSM|KB)-[a-f0-9-]{36}$/,'');
  u.searchParams.set('text',(text?text+'\n\n':'')+'Ref: '+ref);
  return u.toString();
 }catch{return href;}
}
export function permitsMeasurement(mode:TrackingMode,choice:string|null,privacySignal=false){return !privacySignal&&(mode==='automatic'?choice!=='no':choice==='yes');}
export function hasPrivacySignal(){return navigator.doNotTrack==='1'||(navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl===true;}
// Match the 500 ms window used by the existing Google click handler.
// Keep only a short-lived reference and non-message metadata in memory.
let recent: {key:string; reference:string} | undefined;
export function trackWhatsAppIntent(brand:Brand,href:string,cta:string,enabled:boolean,mode:TrackingMode='opt_in'):string{
 if(!enabled||typeof window==='undefined'||!allowedHost(brand,location.hostname)||!permitsMeasurement(mode,getPreference(),hasPrivacySignal()))return href;
 try{
  const current=classify(location.href,document.referrer);
  const destination=new URL(href);
  const key=JSON.stringify([brand,mode,location.pathname,cta,destination.origin,destination.pathname,destination.searchParams.get('phone')]);
  if(recent?.key===key)return addReference(brand,href,recent.reference);
  const reference=brand+'-'+crypto.randomUUID(),next=addReference(brand,href,reference);
  if(next===href)return href;
  let source=current;
  if(mode==='opt_in'){
   rememberSource(current);
   try{
    const saved=JSON.parse(sessionStorage.getItem(attribution)||'null');
    if(current.source!=='google_ads'&&current.source!=='gbp'&&
       ['google_ads','organic','gbp','referral','direct','unknown'].includes(saved?.source)){
     source={source:saved.source,campaign:saved.source==='gbp'?'gbp':null};
    }
   }catch{/* Use the current source if storage is unavailable. */}
  }
  const payload={reference,page_path:safePath(location.pathname),cta:safeCta(cta),source:source.source,campaign:source.campaign};
  // Do not submit chat text, phone, raw URLs or advertising click identifiers. Reference may be linkable to a later message.
  void fetch('/api/lead-intent',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true,credentials:'same-origin',cache:'no-store'}).catch(()=>{});
  recent={key,reference};
  setTimeout(()=>{if(recent?.reference===reference)recent=undefined;},500);
  return next;
 }catch{return href;}
}

let activeBrand:Brand|null=null;
let activeMode:TrackingMode='opt_in';
export function setLeadTrackingActive(brand:Brand|null,mode:TrackingMode='opt_in'){activeBrand=brand;activeMode=mode;}
export function trackFormWhatsApp(brand:Brand,href:string){return trackWhatsAppIntent(brand,href,'contact_form',activeBrand===brand,activeMode);}
