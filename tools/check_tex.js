const katex=require(require('path').join(__dirname,'..','assets','vendor','katex','katex.min.js'));const fs=require('fs');
const arr=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));let bad=0;
for(const t of arr){try{katex.renderToString(t,{throwOnError:true,strict:'error'})}catch(e){bad++;console.log('BAD',JSON.stringify(t),e.message.slice(0,90))}}
console.log('checked',arr.length,'bad',bad);process.exit(bad?1:0);