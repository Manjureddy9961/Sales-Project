const fs=require('fs'),path=require('path');
const m={'#1F7A8C':'#7C3AED','#F2A93B':'#FBBF24','#6D4C7D':'#EC4899','#C8553D':'#F43F5E','#5B8E55':'#10B981','#3E5C76':'#06B6D4','#10242B':'#1E1B4B','#F4F5F0':'#F5F3FF'};
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
for(const f of [...walk('app'),...walk('components'),...walk('config'),'tailwind.config.js'].filter(f=>/\.(js|jsx|css)$/.test(f))){
 let t=fs.readFileSync(f,'utf8');for(const k in m)t=t.split(k).join(m[k]);fs.writeFileSync(f,t)}
console.log('Recolored');