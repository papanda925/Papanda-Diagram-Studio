const assert=require('node:assert/strict');
const fs=require('node:fs');
const source=fs.readFileSync(require('node:path').join(__dirname,'../apps/web/prototype/index.html'),'utf8');
const script=source.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(script);
const start=script.indexOf('function findRoute(e)'),end=script.indexOf("$('autoRoute').onclick",start);
const fn=script.slice(start,end).split("$('toggleRouteLock').onclick")[0];
const run=new Function('nodes','edges','positions','$','portPoint','boundary','defaultPosition',fn+';return findRoute(edges[0])');
function verify(obstacles){const nodes=[{id:'A'},{id:'B'},...obstacles.map((p,i)=>({id:'O'+i}))],edges=[['A','B']],positions=new Map([['A',{x:100,y:100}],['B',{x:900,y:100}],...obstacles.map((p,i)=>['O'+i,p])]);const route=run(nodes,edges,positions,id=>({value:id==='bendPenalty'?24:40}),(p,id,side,f)=>f,(p,q)=>({x:p.x+(q.x>p.x?100:-100),y:p.y}),id=>positions.get(id));assert.ok(Array.isArray(route));const pts=[{x:200,y:100},...route,{x:800,y:100}];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];assert.ok(a.x===b.x||a.y===b.y);for(const o of obstacles){const hit=a.x===b.x?Math.abs(a.x-o.x)<112&&Math.max(a.y,b.y)>o.y-34&&Math.min(a.y,b.y)<o.y+34:Math.abs(a.y-o.y)<34&&Math.max(a.x,b.x)>o.x-112&&Math.min(a.x,b.x)<o.x+112;assert.ok(!hit,'obstacle intersection')}}return route}
assert.equal(verify([]).length,0);
assert.ok(verify([{x:500,y:100}]).length>=2);
assert.ok(verify([{x:380,y:100},{x:650,y:130}]).length>=2);
console.log('3 routing cases passed; syntax OK');
