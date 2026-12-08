import {test} from 'node:test';import assert from 'node:assert/strict';import {permitsMeasurement,addReference} from '../lib/lead-intent.ts';
test('default mode requires prior choice',()=>{assert.equal(permitsMeasurement('opt_in',null),false);assert.equal(permitsMeasurement('opt_in','yes'),true);});
test('automatic only with configured mode, honors decline',()=>{assert.equal(permitsMeasurement('automatic',null),true);assert.equal(permitsMeasurement('automatic','no'),false);});
test('privacy signal wins over both modes',()=>{assert.equal(permitsMeasurement('automatic','yes',true),false);assert.equal(permitsMeasurement('opt_in','yes',true),false);});
