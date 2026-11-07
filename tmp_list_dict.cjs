const fs=require('fs');
const files=['src/content/guide/dictionary.ts'];
for(const f of fs.readdirSync('src/content/packs')) if(f.endsWith('.ts')) files.push('src/content/packs/'+f);
for(const f of files){
  const s=fs.readFileSync(f,'utf8');
  const re=/\[\s*"([^"]{1,60})"\s*,\s*"/g;
  let m; const out=[];
  while((m=re.exec(s))){out.push(m[1]);}
  console.log('==',f,out.length);
  console.log(out.join(' | '));
}
