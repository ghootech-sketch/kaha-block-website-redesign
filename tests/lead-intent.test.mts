import {test} from 'node:test';import assert from 'node:assert/strict';
import {addReference,classify,safePath,safeCta} from '../lib/lead-intent.ts';
const id='KB-12345678-1234-1234-1234-123456789abc';
test('keeps number and message',()=>{const u=new URL(addReference('KB','https://wa.me/628558893030?text=Halo%20KSM',id));assert.equal(u.pathname,'/628558893030');assert.equal(u.searchParams.get('text'),'Halo KSM\n\nRef: '+id);});
test('rejects unexpected number and domain',()=>{for(const u of ['https://wa.me/123','https://example.com/6281318948968','http://wa.me/628558893030'])assert.equal(addReference('KB',u,id),u);});
test('does not store raw click identifiers',()=>assert.deepEqual(classify('https://example.com/?gclid=PRIVATE',''),{source:'google_ads',campaign:null}));
test('GBP, organic and internal attribution',()=>{assert.equal(classify('https://example.com/?utm_source=google&utm_campaign=gbp&utm_medium=organic','').source,'gbp');assert.equal(classify('https://example.com/','https://www.google.com/').source,'organic');assert.equal(classify('https://example.com/','https://example.com/a').source,'unknown');});
test('invalid path and CTA sanitized',()=>{assert.equal(safePath('/x?name=123'),'/unknown');assert.equal(safeCta('name 123'),'unlabeled_whatsapp');});
