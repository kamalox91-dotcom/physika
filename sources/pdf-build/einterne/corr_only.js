const rc=require('./build_ei_corr');const {chromium}=require('/opt/node22/lib/node_modules/playwright');const {execSync}=require('child_process');const fs=require('fs');
const [,,mod,pages,name]=process.argv;const N=+pages;
const fill=f=>JSON.parse(execSync(`python3 -W ignore -c "
import pdfplumber,logging,json
logging.disable(50)
p=pdfplumber.open('${f}');f=[]
for pg in p.pages:
    w=[x['bottom'] for x in pg.extract_words() if x['bottom']<pg.height-48];f.append(round(max(w)/(pg.height-48),3) if w else 0)
print(json.dumps(f))" 2>/dev/null`).toString());
(async()=>{const b=await chromium.launch();const C=require(mod);let best=null;
for(const fs_ of [10,10.3,10.6,10.9,11.2,11.6,12.2])for(const lh of [1.7,1.85,2])for(const eg of [4,7,10])for(const qg of [2.4,4,5.5]){
 await rc.render(C,{fs:fs_,lh,eg,qg},`tc2_${name}.pdf`,b);const f=fill(`tc2_${name}.pdf`);if(f.length!==N||Math.max(...f)>0.985)continue;
 const sc=Math.min(...f)*10+fs_*0.03;if(!best||sc>best.sc){best={sc,fs_,lh,eg,qg,f};fs.copyFileSync(`tc2_${name}.pdf`,`out/${name}-correction.pdf`);}}
if(best)execSync(`python3 frame.py out/${name}-correction.pdf`);
console.log(name,JSON.stringify(best));await b.close()})()
