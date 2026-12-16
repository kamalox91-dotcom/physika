const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const {render}=require('./build_sm');const {execSync}=require('child_process');
(async()=>{const n=process.argv[2];const C=require('./sm'+n+'.js');const b=await chromium.launch();
const res=[];
for(const fs of [10.4,10.5,10.6,10.7])for(const fig of [1.15,1.2,1.25])for(const gap of [3.2,3.8]){
 const o={fs,fig,lh:1.45,gap,pad:2.2,pg:1.2,qg:0.8,fg:1.5};
 await render(C,o,'srch.pdf',b);
 const out=execSync('python3 -c "import pdfplumber;pdf=pdfplumber.open(\'srch.pdf\');print([round((max(w[\'bottom\'] for w in p.extract_words() if w[\'bottom\']<p.height-36)-28)/(p.height-70.5),3) for p in pdf.pages])" 2>/dev/null').toString().trim();
 console.log(fs,fig,gap,out);}
await b.close();})();
