// Run from repository root: node --test tests/prototype.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('apps/web/prototype/index.html','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function setup(){
 const elements=new Map();
 function element(){return {value:'',textContent:'',children:[],setAttribute(){},append(...a){this.children.push(...a)},replaceChildren(...a){this.children=a;if(a[0]?.value!==undefined)this.value=a[0].value;else this.value=''},addEventListener(){},get selectedIndex(){return this.children.findIndex(x=>x.value===this.value)}}}
 const get=id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id)};
 get('source').value='flowchart TD\n  A["申請"]\n  B["承認"]\n  A --> B';
 const context=vm.createContext({document:{getElementById:get,createElementNS:element},Option:function(label,value){this.label=label;this.value=value},confirm:()=>true});
 new vm.Script(script).runInContext(context);
 return {get,run:s=>vm.runInContext(s,context)};
}
test('JavaScript syntax',()=>assert.doesNotThrow(()=>new vm.Script(script)));
test('initial graph',()=>{const t=setup();assert.equal(t.run('nodes.length'),2);assert.equal(t.run('edges.length'),1)});
test('add node and undo redo',()=>{const t=setup();t.get('add').onclick();assert.equal(t.run('nodes.length'),3);t.get('undo').onclick();assert.equal(t.run('nodes.length'),2);t.get('redo').onclick();assert.equal(t.run('nodes.length'),3)});
test('unsupported source is preserved',()=>{const t=setup();const s='flowchart TD\n%% comment';t.get('source').value=s;t.get('add').onclick();assert.equal(t.get('source').value,s);assert.equal(t.run('nodes.length'),2)});
test('duplicate and undefined IDs rejected',()=>{const t=setup();for(const s of ['flowchart TD\nA["a"]\nA["b"]','flowchart TD\nA["a"]\nA --> B']){t.get('source').value=s;assert.equal(t.run('parse()'),false);assert.equal(t.get('source').value,s)}});
test('shape roundtrip',()=>{const t=setup();t.get('source').value='flowchart TD\nA{"判断"}\nB("終了")\nA --> B';assert.equal(t.run('parse()'),true);t.run('save()');assert.match(t.get('source').value,/A\{"判断"\}/);assert.match(t.get('source').value,/B\("終了"\)/)});
test('unapplied source blocks undo',()=>{const t=setup();t.get('add').onclick();t.get('source').value='draft';t.get('undo').onclick();assert.equal(t.get('source').value,'draft')});

test('five directions roundtrip',()=>{const t=setup();for(const d of ['TD','TB','LR','RL','BT']){t.get('source').value='flowchart '+d+'\nA["a"]';assert.equal(t.run('parse()'),true);t.run('save()');assert.ok(t.get('source').value.startsWith('flowchart '+d+'\n'))}});
test('edge labels and styles roundtrip',()=>{const t=setup();for(const s of ['-->','---','-.->','-.-','==>','===']){t.get('source').value='flowchart TD\nA["a"]\nB["b"]\nA '+s+' |条件| B';assert.equal(t.run('parse()'),true);t.run('save()');assert.ok(t.get('source').value.includes('A '+s+' |条件| B'))}});
test('eight shapes roundtrip',()=>{const t=setup();for(const s of ['["a"]','{"a"}','("a")','(("a"))','[("a")]','[["a"]]','[/"a"/]','(["a"])']){t.get('source').value='flowchart TD\nA'+s;assert.equal(t.run('parse()'),true);t.run('save()');assert.ok(t.get('source').value.includes('A'+s))}});
test('node style roundtrip',()=>{const t=setup();const s='style A fill:#abcdef,stroke:#123456,color:#000000,stroke-width:3px';t.get('source').value='flowchart TD\nA["a"]\n'+s;assert.equal(t.run('parse()'),true);t.run('save()');assert.ok(t.get('source').value.includes(s))});
