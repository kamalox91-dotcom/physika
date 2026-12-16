const { render } = require('./build');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const { execSync } = require('child_process');
const n = process.argv[2], C = require('./content' + n + '.js');
const figs = process.argv[3].split(',').map(Number), lo = +process.argv[4], hi = +process.argv[5], st = +process.argv[6];
function meas(f) {
  return JSON.parse(execSync(`python3 -c "
import pdfplumber,json
with pdfplumber.open('${f}') as pdf:
    r=[]
    for pg in pdf.pages:
        ws=[w for w in pg.extract_words() if w['bottom']<pg.height-36]
        r.append(round((max(w['bottom'] for w in ws)-28)/(pg.height-42.5-28),3))
    print(json.dumps(r))
" 2>/dev/null`).toString());
}
(async () => {
  const b = await chromium.launch(); const res = [];
  for (const fig of figs) for (let fs = lo; fs <= hi + 1e-9; fs += st) {
    const o = { fs: +fs.toFixed(3), fig, lh: 1.42, gap: 2.2, pad: 2.2, pg: 1.2, qg: 0.7 };
    await render(C, o, `s_s${n}.pdf`, b);
    const r = meas(`s_s${n}.pdf`);
    if (r.length === 6) res.push({ o, r, min: Math.min(...r) });
  }
  res.sort((a, b) => b.min - a.min);
  res.slice(0, 6).forEach(x => console.log(x.o.fs, x.o.fig, x.min, JSON.stringify(x.r)));
  await b.close();
})();
