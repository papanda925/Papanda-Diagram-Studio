const assert=require('node:assert/strict');
const fs=require('node:fs');
const script=fs.readFileSync(require('node:path').join(__dirname,'../apps/web/prototype/index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const parse=script.slice(script.indexOf('function parse()'),script.indexOf('function el('));
const save=script.slice(script.indexOf('function save()'),script.indexOf('function syncProperties()'));
const run=new Function('input', 'let nodes=[],edges=[],groups=[],direction="TD",parsedSource="",positions=new Map(),src={value:input},status={};function draw(){} function record(){} '+parse+save+';if(!parse())throw Error(status.textContent);let before=JSON.stringify({nodes,edges,groups,direction});save();if(!parse())throw Error(status.textContent);return {before,after:JSON.stringify({nodes,edges,groups,direction})}');
const base='flowchart LR\n A["Start"]\n B{"Decision"}\n A --> |yes| B';
const cases=[base,base+'\n %% papanda-route 0 orthogonal\n %% papanda-ports 0 right top\n %% papanda-bend 0 100 200\n %% papanda-bend 0 300 200\n %% papanda-lock 0',base+'\n linkStyle 0 stroke:#123456,stroke-width:3px,color:#abcdef','flowchart TD\n subgraph G["Group"]\n A(("Circle"))\n end\n B["End"]\n A -.-> B'];
for(const input of cases){const r=run(input);assert.equal(r.before,r.after)}
const invalid=['%% papanda-lock 9','%% papanda-bend 0 100001 2','%% papanda-ports 9 right top','%% papanda-order A A','%% papanda-order A C','%% papanda-order A'];
for(const suffix of invalid)assert.throws(()=>run(base+'\n '+suffix));
console.log('4 roundtrip and 6 rejection cases passed');
