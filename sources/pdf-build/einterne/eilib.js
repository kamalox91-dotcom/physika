// Aides de formatage numérique (virgule décimale) et constantes
const g = 10, R = 8.31, Patm = 1.0e5;
function sig(x, n = 3) {
  if (x === 0) return '0';
  const d = Math.floor(Math.log10(Math.abs(x))), p = n - 1 - d;
  let v = +(+x).toPrecision(n); let s = p > 0 ? v.toFixed(p) : String(Math.round(v));
  if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
  return s.replace('.', ',');
}
function dec(x, k = 1) { return (+x).toFixed(k).replace('.', ','); }
function sci(x, n = 2) {            // 1,6\times10^{5}
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  let s = sig(m, n);
  if (Math.abs(+s.replace(',', '.') - 10) < 1e-9) return sig(1, 1) + '\\times10^{' + (e + 1) + '}';
  return s + '\\times10^{' + e + '}';
}
const K = th => th + 273;
module.exports = { g, R, Patm, sig, dec, sci, K };
