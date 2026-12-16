const assert=require('node:assert/strict');
const s=require('node:fs').readFileSync(require('node:path').join(__dirname,'../apps/web/prototype/index.html'),'utf8');
const h=s.slice(s.indexOf('function snapshot()'),s.indexOf('function save()'));
const u=s.slice(s.indexOf("$('undo').onclick"),s.indexOf("$('export').onclick"));
const handlers=s.slice(s.indexOf("$('routing').onchange"),s.indexOf('function draw()'));
const run=new Function('assert',`let src={value:'flowchart TD'},parsedSource=src.value,positions=new Map(),direction='TD',history=[],cursor=-1,status={};let fields={routing:{value:'straight'},bendPenalty:{value:'24'},crossPenalty:{value:'40'},undo:{},redo:{},lineJump:{}};let $=id=>fields[id];function parse(){if(!src.value.startsWith('flowchart'))return false;parsedSource=src.value;return true}function draw(){} `+h+u+handlers+`
record();fields.bendPenalty.value='80';fields.bendPenalty.onchange();fields.crossPenalty.value='120';fields.crossPenalty.onchange();
fields.undo.onclick();assert.equal(fields.crossPenalty.value,'40');
fields.undo.onclick();assert.equal(fields.bendPenalty.value,'24');
fields.redo.onclick();assert.equal(fields.bendPenalty.value,'80');
fields.crossPenalty.value='0';fields.crossPenalty.onchange();assert.equal(history.length,3);
fields.redo.onclick();assert.equal(fields.crossPenalty.value,'0');
src.value='unapplied';fields.undo.onclick();assert.equal(src.value,'unapplied');src.value=parsedSource;
for(let i=0;i<110;i++){positions.set('A',{x:i,y:0});record()}assert.equal(history.length,100);assert.equal(cursor,99);
const before=snapshot();assert.equal(restore('{'),false);assert.equal(snapshot(),before);
assert.equal(restore(JSON.stringify({version:1,source:'invalid',positions:[],bendPenalty:'0'})),false);assert.equal(snapshot(),before);
`);
run(assert);console.log('12 history and restoration assertions passed');
