import {test} from 'node:test';
import assert from 'node:assert/strict';
import {classify,setPreference,trackWhatsAppIntent} from '../lib/lead-intent.ts';

test('KB opt-in deduplicates taps, retains attribution and respects withdrawal', async () => {
 const data=new Map<string,string>();
 const sent:string[]=[];
 const location=new URL('https://kahablock.com/id?gclid=example-id');
 Object.assign(globalThis,{
  window:{},location,document:{referrer:''},
  sessionStorage:{
   getItem:(key:string)=>data.get(key)??null,
   setItem:(key:string,value:string)=>data.set(key,value),
   removeItem:(key:string)=>data.delete(key)
  },
  fetch:async (_url:string,init:RequestInit)=>{sent.push(String(init.body));return new Response();}
 });
 const href='https://wa.me/628558893030?text=private-draft';
 const tap=()=>trackWhatsAppIntent('KB',href,'hero',true);
 const direct=classify('https://kahablock.com/id','');
 assert.equal(tap(),href);
 setPreference('yes',direct);
 const first=tap();
 assert.match(new URL(first).searchParams.get('text')||'',/Ref: KB-/);
 assert.equal(tap(),first);
 assert.equal(sent.length,1);
 assert.equal(JSON.parse(sent[0]).source,'google_ads');
 assert.doesNotMatch(sent[0]+JSON.stringify([...data]),/example-id|private-draft|628558893030/);
 await new Promise(resolve=>setTimeout(resolve,550));
 assert.notEqual(tap(),first);
 assert.equal(sent.length,2);
 location.href='https://kahablock.com/id/products';
 tap();
 assert.equal(JSON.parse(sent[2]).source,'google_ads');
 location.href='https://kahablock.com/id?utm_source=google&utm_campaign=gbp';
 tap();
 assert.equal(JSON.parse(sent[3]).source,'gbp');
 setPreference('no',direct);
 assert.equal(tap(),href);
 assert.equal(sent.length,4);
 assert.deepEqual(classify('https://kahablock.com/id?gclid=',''),direct);
});
