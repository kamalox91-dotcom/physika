const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const {render}=require('./build_sm');const {execSync}=require('child_process');
function perms(a){if(a.length<2)return[a];return a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));}
(async()=>{const n=process.argv[2],k0=+process.argv[3],k1=+process.argv[4];const base=require('./sm'+n+'.js');const b=await chromium.launch();
const cfgs=process.argv.slice(5).map(a=>a.split(',').map(Number));
const mid=base.ex.slice(k0,k1);const res=[];
for(const p of perms(mid.map((_,i)=>i))){
 for(const [fs,fig,lh,gap,qg,fg] of cfgs){
 const C={...base,ex:[...base.ex.slice(0,k0),...p.map(i=>mid[i]),...base.ex.slice(k1)]};
 await render(C,{fs,fig,lh,gap,pad:2.2,pg:1.2,qg,fg},'perm.pdf',b);
 const o=JSON.parse(execSync('python3 -c "import pdfplumber,json;pdf=pdfplumber.open(\'perm.pdf\');print(json.dumps([round((max(w[\'bottom\'] for w in p.extract_words() if w[\'bottom\']<p.height-36)-28)/(p.height-70.5),3) for p in pdf.pages]))" 2>/dev/null').toString());
 if(o.length===6)res.push({p,cfg:[fs,fig,lh,gap,qg,fg],min:Math.min(...o),o});}}
res.sort((a,b)=>b.min-a.min);console.log(JSON.stringify(res.slice(0,5)));await b.close();})();
