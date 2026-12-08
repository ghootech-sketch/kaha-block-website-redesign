const BRAND = 'KB';
const ORIGINS = ["https://kahablock.com", "https://www.kahablock.com"];
const DESTINATION = 'https://ghotech-lead-intelligence.vercel.app/api/collect';
const allowedSources=['google_ads','organic','gbp','referral','direct','unknown'];
function enabled(req:Request){return ORIGINS.includes(new URL(req.url).origin)&&process.env.LEAD_TRACKING_ENABLED==='true'&&(process.env.INGEST_KEY_KB?.length||0)>=32;}
function result(data:object,status=200){return Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});}
export function GET(req:Request){return result({enabled:enabled(req),mode:process.env.LEAD_TRACKING_MODE==='automatic'?'automatic':'opt_in'});}
export async function POST(req:Request){
 if(!enabled(req))return result({error:'Not enabled'},503);
 if(!ORIGINS.includes(req.headers.get('origin')||'')||req.headers.get('sec-fetch-site')==='cross-site')return result({error:'Forbidden'},403);
 if(!(req.headers.get('content-type')||'').startsWith('application/json'))return result({error:'Unsupported media'},415);
 try{
  // Limit the body even when the sender does not provide Content-Length.
  if(Number(req.headers.get('content-length')||0)>2048)return result({error:'Too large'},413);
  const reader=req.body?.getReader();if(!reader)return result({error:'Missing body'},400);
  const chunks:Uint8Array[]=[];let size=0;
  for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>2048){await reader.cancel();return result({error:'Too large'},413);}chunks.push(value);}
  const x=JSON.parse(new TextDecoder().decode(Buffer.concat(chunks)));
  if(!x||typeof x!=='object'||typeof x.reference!=='string'||!new RegExp('^'+BRAND+'-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$').test(x.reference)||typeof x.page_path!=='string'||!/^\/[a-zA-Z0-9/_-]{0,299}$/.test(x.page_path)||typeof x.cta!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(x.cta)||!allowedSources.includes(x.source)||!(x.campaign===null||x.campaign==='gbp'))return result({error:'Invalid payload'},400);
  const upstream=await fetch(DESTINATION,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+process.env.INGEST_KEY_KB},body:JSON.stringify({brand:BRAND,reference:x.reference,page_path:x.page_path,cta:x.cta,source:x.source,campaign:x.campaign}),cache:'no-store',signal:AbortSignal.timeout(4500)});
  if(!upstream.ok)return result({error:'Collector unavailable'},503);
  return result({ok:true},202);
 }catch{return result({error:'Invalid or unavailable'},400);}
}
