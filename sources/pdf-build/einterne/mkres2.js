const {resume1,resume2,renderTo}=require('./build_resume');const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');const {execSync}=require('child_process');
const fill=f=>JSON.parse(execSync(`python3 -W ignore -c "
import pdfplumber,logging,json
logging.disable(50)
p=pdfplumber.open('${f}');f=[]
for pg in p.pages:
    w=[x['bottom'] for x in pg.extract_words() if x['bottom']<pg.height-45];f.append(round(max(w)/(pg.height-45),3) if w else 0)
print(json.dumps(f))" 2>/dev/null`).toString());
(async()=>{const b=await chromium.launch();
let best=null;

for(let fs_=8.5;fs_<=12.5;fs_+=0.25)for(const lh of [1.4,1.5,1.6])for(const gap of [3,4.5,6])for(const fig of [0.8,1,1.2]){const o={fs:fs_,lh,gap,fig,out:'tr2.pdf'};await renderTo(resume2(o),'r2','Résumé — imprimé',o,b);const f=fill('tr2.pdf');if(f.length!==2||Math.max(...f)>0.985)continue;const sc=Math.min(...f)*10+fs_*0.01;if(!best||sc>best.sc){best={sc,o,f};fs.copyFileSync('tr2.pdf','out/resume-2.pdf')}}
console.log('r2',JSON.stringify(best));await b.close()})()
