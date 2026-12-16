const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const {render}=require('./build_sm');const {execSync}=require('child_process');
(async()=>{const n=process.argv[2];const C=require('./sm'+n+'.js');const b=await chromium.launch();
for(const a of process.argv.slice(3)){const [fs,fig,lh,gap,qg,fg]=a.split(',').map(Number);
 const o={fs,fig,lh,gap,pad:2.2,pg:1.2,qg,fg};
 await render(C,o,'out_sm'+n+'.pdf',b);
 const out=execSync('python3 -c "import pdfplumber;pdf=pdfplumber.open(\'out_sm'+n+'.pdf\');print([round((max(w[\'bottom\'] for w in p.extract_words() if w[\'bottom\']<p.height-36)-28)/(p.height-70.5),3) for p in pdf.pages])" 2>/dev/null').toString().trim();
 console.log(a,out);}
await b.close();})();
