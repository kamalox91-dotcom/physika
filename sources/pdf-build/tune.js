const { render } = require('./build');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const { execSync } = require('child_process');
const n = process.argv[2], fig = +process.argv[3] || 1.2, C = require('./content' + n + '.js');
function measure(f) {
  const out = execSync(`python3 -c "
import pdfplumber,sys
with pdfplumber.open('${f}') as pdf:
    n=len(pdf.pages); pg=pdf.pages[-1]
    ws=[w for w in pg.extract_words() if w['bottom']<pg.height-36]
    print(n, round((max(w['bottom'] for w in ws)-28)/(pg.height-42.5-28),3))
" 2>/dev/null`).toString().trim().split(' ');
  return { pages: +out[0], fill: +out[1] };
}
(async () => {
  const b = await chromium.launch();
  let lo = 8.4, hi = 11.5, best = null;
  for (let i = 0; i < 9; i++) {
    const fs = (lo + hi) / 2;
    const o = { fs: +fs.toFixed(3), fig, lh: 1.42, gap: 2.2, pad: 2.2, pg: 1.2, qg: 0.7 };
    await render(C, o, `tune_s${n}.pdf`, b);
    const m = measure(`tune_s${n}.pdf`);
    console.log(o.fs, m);
    const total = m.pages - 1 + m.fill;
    if (m.pages <= 6 && (m.pages < 6 || m.fill < 0.985)) { best = { ...o, ...m }; lo = fs; } else hi = fs;
  }
  console.log('BEST', JSON.stringify(best));
  await b.close();
})();
