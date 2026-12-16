const {spawnSync}=require('node:child_process');
const path=require('node:path');
const tests=["routing.test.cjs","roundtrip.test.cjs","history.test.cjs","line-jump.test.cjs"];
let failed=0;
for(const file of tests){const r=spawnSync(process.execPath,[path.join(__dirname,file)],{stdio:'inherit'});if(r.error||r.status!==0){failed++;console.error('FAIL',file,r.error||r.status)}}
console.log((tests.length-failed)+'/'+tests.length+' suites passed');
process.exitCode=failed?1:0;
