const {render}=require('./build_ei');const {chromium}=require('/opt/node22/lib/node_modules/playwright');const {execSync}=require('child_process');const fs=require('fs');
const [,,mod,pages,name]=process.argv;const N=+pages;
const fill=f=>JSON.parse(execSync(`python3 -W ignore -c "
import pdfplumber,logging,json
logging.disable(50)
p=pdfplumber.open('${f}');f=[]
for pg in p.pages:
    w=[x['bottom'] for x in pg.extract_words() if x['bottom']<pg.height-48];f.append(round(max(w)/(pg.height-48),3) if w else 0)
print(json.dumps(f))" 2>/dev/null`).toString());
(async()=>{const b=await chromium.launch();const C=require(mod);let best=null;
for(const fig of [0.7,0.85,1,1.15,1.3])for(const [gap,qg] of [[2.2,0.8],[3.8,1.4],[3,1],[5,2]])for(let fs_=10.4;fs_<=11.9;fs_+=0.1){
 const o={fs:+fs_.toFixed(1),fig,lh:1.5,gap,pad:2.2,pg:1.2,qg,fg:1.5};await render(C,o,`t2_${name}.pdf`,b);const f=fill(`t2_${name}.pdf`);
 if(f.length!==N||Math.max(...f)>0.985)continue;const sc=Math.min(...f)*10+o.fs*0.02;if(!best||sc>best.sc){best={sc,o,f};fs.copyFileSync(`t2_${name}.pdf`,`out/${name}.pdf`)}}
console.log(name,JSON.stringify(best));await b.close()})()
