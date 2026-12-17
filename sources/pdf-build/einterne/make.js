// node make.js <mod> <pages> [corrOpts]  : tunes énoncé to <pages>, fill max; writes out/<name>.pdf + correction
const {render}=require('./build_ei');const rc=require('./build_ei_corr');const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const {execSync}=require('child_process');const fs=require('fs');
const [,,mod,pages,name]=process.argv;
const fill=f=>JSON.parse(execSync(`python3 -W ignore -c "
import pdfplumber,logging,json
logging.disable(50)
p=pdfplumber.open('${f}');f=[]
for pg in p.pages:
    w=[x['bottom'] for x in pg.extract_words() if x['bottom']<pg.height-48];f.append(round(max(w)/(pg.height-48),3) if w else 0)
print(json.dumps(f))" 2>/dev/null`).toString());
(async()=>{const b=await chromium.launch();const C=require(mod);const N=+pages;let best=null;
const fsl=[];for(let x=9;x<=11.8;x+=0.1)fsl.push(+x.toFixed(1));
for(const [fig,lh,gap,qg] of [[1.1,1.5,3.8,1.4],[1,1.45,3,1],[1.2,1.55,4.6,2],[0.9,1.4,2.2,0.8]])for(const fs_ of fsl){
 const o={fs:fs_,fig,lh,gap,pad:2.2,pg:1.2,qg,fg:1.5};
 await render(C,o,`tt_${name}.pdf`,b);const f=fill(`tt_${name}.pdf`);
 if(f.length!==N)continue; const mn=Math.min(...f),mx=Math.max(...f); if(mx>0.985)continue;
 const sc=mn*10+fs_*0.05; if(!best||sc>best.sc){best={sc,o,f};fs.copyFileSync(`tt_${name}.pdf`,`out/${name}.pdf`);}}
console.log(name,JSON.stringify(best));
// correction: natural page count with fs 11.5
let cb=null;for(const fs_ of [10.6,11.4,12.2,13])for(const lh of [1.7,1.9])for(const eg of [4,6,8])for(const qg of [2.4,4]){
 await rc.render(C,{fs:fs_,lh,eg,qg},`tc_${name}.pdf`,b);const f=fill(`tc_${name}.pdf`);const sc=Math.min(...f)*10-f.length*3-(Math.max(...f)>0.985?50:0)+fs_*0.1;
 if(!cb||sc>cb.sc){cb={sc,fs_,lh,eg,qg,f};fs.copyFileSync(`tc_${name}.pdf`,`out/${name}-correction.pdf`);}}
execSync(`python3 frame.py out/${name}-correction.pdf`);
console.log(name+'-corr',JSON.stringify(cb));await b.close()})()
