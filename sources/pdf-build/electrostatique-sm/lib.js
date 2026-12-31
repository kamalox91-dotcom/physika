// Constantes, formats numériques et rendu texte + KaTeX (chimie, 1ère Bac SE)
const katex = require('katex'); require('katex/contrib/mhchem');
const K = { ce: 4180, cg: 2100, Lf: 3.35e5, Lv: 2.26e6, cu: 390, al: 900, fe: 460, pb: 130, g: 10 };
const tidy = s => s.replace('.', ',');
// n(x,k) : k chiffres significatifs, puissance de dix si x>=1e5 ou x<1e-2
function n(x, k = 3) {
  if (x === 0) return '0';
  const s = x < 0 ? '-' : '', a = Math.abs(x), e = Math.floor(Math.log10(+a.toPrecision(k)));
  if (e >= Math.max(3, k) || e < -2) return s + tidy((a / 10 ** e).toFixed(k - 1)) + '\\times10^{' + e + '}';
  const d = k - 1 - e; let t = d > 0 ? a.toFixed(d) : String(Math.round(+a.toPrecision(k)));
  if (e >= 3) t = t.replace(/(\d)(\d{3})$/, '$1\\,$2');
  return s + tidy(t);
}
const UN = new Set(); const U = (a, b) => (UN.add(a), ['\\' + a, '\\,\\mathrm{' + b + '}']);
const macros = Object.fromEntries([U('J', 'J'), U('kJ', 'kJ'), U('MJ', 'MJ'), U('g', 'g'), U('kg', 'kg'), U('W', 'W'), U('kW', 'kW'), U('kWh', 'kWh'), U('s', 's'), U('mn', 'min'), U('h', 'h'), U('Kk', 'K'), U('L', 'L'), U('mL', 'mL'), U('m', 'm'), U('N', 'N'), U('V', 'V'), U('A', 'A'),
  U('ms', 'm\\cdot s^{-1}'), U('kmh', 'km\\cdot h^{-1}'), U('JkgK', 'J\\cdot kg^{-1}\\cdot K^{-1}'), U('JK', 'J\\cdot K^{-1}'), U('Jkg', 'J\\cdot kg^{-1}'), U('Nkg', 'N\\cdot kg^{-1}'), U('Wmm', 'W\\cdot m^{-2}'), U('kgm', 'kg\\cdot m^{-3}'), U('kgs', 'kg\\cdot s^{-1}'), U('rads', 'rad\\cdot s^{-1}'), U('rad', 'rad'), U('trm', 'tr\\cdot min^{-1}'), U('trs', 'tr\\cdot s^{-1}'), U('Hz', 'Hz'), U('cm', 'cm'), U('mm', 'mm'), U('km', 'km'), U('msec', 'ms'), U('Nm', 'N\\cdot m'), U('kN', 'kN'), U('MW', 'MW'), U('ton', 't'), U('mc', 'm^3'), U('Om', '\\Omega'), U('kOm', 'k\\Omega'), U('mOm', 'm\\Omega'), U('mA', 'mA'), U('mV', 'mV'), U('mN', 'mN'), U('Am', 'A\\cdot m'), U('mAh', 'mAh'), U('Ah', 'Ah'), U('Wh', 'Wh'), U('kV', 'kV'), U('kA', 'kA'), U('mW', 'mW'), U('GWh', 'GWh'), U('MWh', 'MWh'), U('DH', 'DH'), U('T', 'T'), U('mT', 'mT'), U('uT', '\\text{µ}T'), U('nT', 'nT'), U('mq', 'm^2'), U('mol', 'mol'), U('mmol', 'mmol'), U('umol', '\\text{µ}mol'), U('molL', 'mol\\cdot L^{-1}'), U('mmolL', 'mmol\\cdot L^{-1}'), U('umolL', '\\text{µ}mol\\cdot L^{-1}'), U('molmc', 'mol\\cdot m^{-3}'), U('gL', 'g\\cdot L^{-1}'), U('mgL', 'mg\\cdot L^{-1}'), U('ugL', '\\text{µ}g\\cdot L^{-1}'), U('ugm', '\\text{µ}g\\cdot m^{-3}'), U('mg', 'mg'), U('ug', '\\text{µ}g'), U('gmol', 'g\\cdot mol^{-1}'), U('Lmol', 'L\\cdot mol^{-1}'), U('gmL', 'g\\cdot mL^{-1}'), U('gcm', 'g\\cdot cm^{-3}'), U('kgL', 'kg\\cdot L^{-1}'), U('mgkg', 'mg\\cdot kg^{-1}'), U('mgm', 'mg\\cdot m^{-3}'), U('mgmL', 'mg\\cdot mL^{-1}'), U('Pa', 'Pa'), U('hPa', 'hPa'), U('kPa', 'kPa'), U('bar', 'bar'), U('atm', 'atm'), U('cmc', 'cm^3'), U('dmc', 'dm^3'), U('ha', 'ha'), U('uL', '\\text{µ}L'), U('cL', 'cL'), U('Rgp', 'Pa\\cdot m^3\\cdot K^{-1}\\cdot mol^{-1}'), U('Sie', 'S'), U('mS', 'mS'), U('uS', '\\text{µ}S'), U('Sm', 'S\\cdot m^{-1}'), U('mSm', 'mS\\cdot m^{-1}'), U('mScm', 'mS\\cdot cm^{-1}'), U('uScm', '\\text{µ}S\\cdot cm^{-1}'), U('Smm', 'S\\cdot m^2\\cdot mol^{-1}'), U('mSmm', 'mS\\cdot m^2\\cdot mol^{-1}'), U('mmq', 'mm^2'), U('cmq', 'cm^2')]);
macros['\\E'] = '\\vec{E}'; macros['\\F'] = '\\vec{F}'; for (const [a, b] of [['NC', 'N\\cdot C^{-1}'], ['Vm', 'V\\cdot m^{-1}'], ['kVm', 'kV\\cdot m^{-1}'], ['Cb', 'C'], ['nC', 'nC'], ['uC', '\\text{µ}C'], ['pC', 'pC'], ['mC', 'mC'], ['eV', 'eV'], ['keV', 'keV'], ['MeV', 'MeV'], ['uJ', '\\text{µ}J'], ['mJ', 'mJ'], ['nJ', 'nJ'], ['uN', '\\text{µ}N'], ['pc', 'pc'], ['Mms', 'm\\cdot s^{-1}'], ['nm', 'nm'], ['um', '\\text{µ}m'], ['uSI', 'SI']]) { const [x, y] = U(a, b); macros[x] = y; }
macros['\\Mo'] = '\\mathcal{M}'; macros['\\B'] = '\\vec{B}'; macros['\\dg'] = '^\\circ';
macros['\\dC'] = '\\,^\\circ\\mathrm{C}'; macros['\\P'] = '\\mathcal{P}';
const math = m => katex.renderToString(m.replace(/\((\\(?:JkgK|Jkg|JK|rads|trm|ms|kmh|Hz|Nm))\)/g, '(\\!$1)').replace(/^\\([a-zA-Z]+)/, (z, a) => UN.has(a) ? '\\!' + z : z).replace(/(?<![\^\d,_])\d[\d,]*\\times10\^(\{[^}]*\}|\d)/g, '{$&}').replace(/(\d),(\d)/g, '$1{,}$2'), { macros: { ...macros }, throwOnError: true, strict: false, output: 'html' });
function tx(s) {
  s = String(s).replace(/\[\[([\s\S]*?)\]\]/g, '\u0001$1\u0002').replace(/\*\*([\s\S]*?)\*\*/g, '\u0003$1\u0004');
  const p = s.split('$'); if (p.length % 2 === 0) throw new Error('$ impair : ' + s.slice(0, 120)); let out = '';
  for (let i = 0; i < p.length; i++) {
    if (i % 2) { let h = math(p[i]); const m = (p[i + 1] || '').match(/^(?:[.,)]+| [:;?!»])+/) || (/\($/.test(out) && ['']); if (/\($/.test(out)) { out = out.slice(0, -1); h = '(' + h; } if (m) { h = `<span class="nw">${h}${m[0].replace(/ /g, '&nbsp;')}</span>`; p[i + 1] = p[i + 1].slice(m[0].length); } out += h; }
    else out += p[i].replace(/-(t-)?(?=(?:ils?|elles?|on|t-|ce|je|vous)\b)/g, (z, u) => '-\u2060' + (u ? 't-\u2060' : '')).replace(/ ([?!:;»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;');
  }
  return out.replace(/⇒ \u0001([\s\S]*?)\u0002/g, '<span class="nw">⇒ \u0001$1\u0002</span>').replace(/\u0001/g, '<span class="bx">').replace(/\u0002/g, '</span>').replace(/\u0003/g, '<b>').replace(/\u0004/g, '</b>');
}
module.exports = { K, n, tx };
