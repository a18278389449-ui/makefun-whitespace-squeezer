
const fs=require('fs');
const d=fs.readFileSync(0,'utf8');
const lines=d.split('\n');
for(let i=0;i<lines.length;i++) lines[i]=lines[i].trim().replace(/\s+/g,' ');
process.stdout.write(lines.join('\n'));
