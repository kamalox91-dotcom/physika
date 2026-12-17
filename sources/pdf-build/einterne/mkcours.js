const {render}=require('./build_cours');const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');const {execSync}=require('child_process');
const [,,mod,pages,name]=process.argv;
const fill=f=>JSON.parse(execSync(`python3 -W ignore -c "
import pdfplumber,logging,json
logging.disable(50)
p=pdfplumber.open('${f}');f=[]
for pg in p.pages:
    w=[x['bottom'] for x in pg.extract_words() if x['bottom']<pg.height-45];f.append(round(max(w)/(pg.height-45),3) if w else 0)
print(json.dumps(f))" 2>/dev/null`).toString());
(async()=>{const b=await chromium.launch();const S=require(mod);const N=+pages;let best=null;
for(const fig of [1,1.15,1.3])for(const lh of [1.5,1.6])for(const gap of [4,5])for(let fs_=9.6;fs_<=11.6;fs_+=0.2){
 const o={fs:+fs_.toFixed(1),fig,lh,gap};await render(S,o,`tc_${name}.pdf`,b);const f=fill(`tc_${name}.pdf`);
 if(f.length!==N)continue;const mn=Math.min(...f);if(Math.max(...f)>0.985)continue;const sc=mn*10+o.fs*0.05;if(!best||sc>best.sc){best={sc,o,f};fs.copyFileSync(`tc_${name}.pdf`,`out/${name}.pdf`)}}
console.log(name,JSON.stringify(best));await b.close()})()
