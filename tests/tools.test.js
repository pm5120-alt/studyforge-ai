import test from 'node:test';
import assert from 'node:assert/strict';
import {summarize,buildPlan} from '../src/lib/tools.js';
import handler from '../api/study.js';
test('summaries use only actual document sentences and page numbers',()=>{const pages=[{page:2,text:'Mitochondria generate ATP through cellular respiration. Chloroplasts convert sunlight into stored chemical energy.'}];const s=summarize(pages);assert.ok(s.length);for(const x of s){assert.ok(pages[0].text.includes(x.text));assert.equal(x.page,2);}});
test('schedule covers requested topics and dates with exact time budget',()=>{const p=buildPlan({topics:'Networks, Databases',start:'2026-12-31',days:4,minutes:61});assert.equal(p.length,4);assert.equal(p[3].date,'2027-01-03');assert.deepEqual([...new Set(p.map(x=>x.topic))],['Networks','Databases']);assert.equal(p[0].tasks.reduce((n,t)=>n+Number(t.match(/\((\d+) min\)/)[1]),0),61);});
test('rejects impossible topic allocation',()=>assert.throws(()=>buildPlan({topics:'A,B,C',start:'2026-12-01',days:2,minutes:30})));
test('missing service configuration never produces canned content',async()=>{const previous=process.env.GEMINI_API_KEY;delete process.env.GEMINI_API_KEY;let code,body;const res={setHeader(){},status(c){code=c;return this;},json(b){body=b;}};await handler({method:'POST',headers:{},body:{messages:[{role:'user',text:'Explain gravity'}]}},res);assert.equal(code,503);assert.ok(body.error);assert.equal(body.text,undefined);if(previous)process.env.GEMINI_API_KEY=previous;});
