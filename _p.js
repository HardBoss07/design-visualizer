const fs=require('fs');
function edit(file, replacements){
  let s=fs.readFileSync(file,'utf8');
  for(const [a,b] of replacements){
    if(!s.includes(a)) throw new Error('missing in '+file+': '+a.slice(0,80));
    s=s.replace(a,b);
  }
  fs.writeFileSync(file,s);
}
module.exports={edit};
