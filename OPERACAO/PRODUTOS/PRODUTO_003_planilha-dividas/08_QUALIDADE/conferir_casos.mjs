// Confere os casos CT-01 a CT-08, CT-10 a CT-12 do PRODUCT_BRIEF. Uso: node conferir_casos.mjs
// Valores em centavos. Não lê a planilha: refaz as regras do brief à parte.
import assert from 'node:assert/strict';

const comparar = (saldo, disp, guardado, props) => {
  const r = props.map(([ato, taxas, n, q]) => {
    const custo = ato + taxas + n * q;
    const falta = Math.max(0, ato + taxas - guardado - Math.max(0, disp));
    const passa = Math.max(0, q - Math.max(0, disp));
    return { custo, dif: custo - saldo, falta, passa, cabe: disp >= 0 && !falta && !passa };
  });
  const min = Math.min(...r.map(x => x.custo));
  const minCabe = Math.min(...r.filter(x => x.cabe).map(x => x.custo));
  return r.map(x => [x.custo, x.dif, x.falta, x.passa, x.cabe,
    r.length < 2 ? 'outra' : x.custo === min ? (x.cabe ? 'menor-cabe' : 'menor-nao-cabe')
      : x.cabe && x.custo === minCabe ? 'menor-das-que-cabem' : '']);
};

const taxa = (n, parcela, saldo) => {
  let a = 1e-9, b = 1;
  for (let i = 0; i < 200; i++) {
    const m = (a + b) / 2;
    if (parcela * (1 - (1 + m) ** -n) / m > saldo) a = m; else b = m;
  }
  return 100 * (a + b) / 2;
};

// d = [nº, saldo, essencial, taxa ou null]
const ordenar = (ds, criterio) => [...ds].sort((x, y) => {
  const chave = ([n, s, e, t]) => criterio === 'juro'
    ? [e ? 1 : t === null ? 3 : 2, -(t ?? 0), s, n]
    : [e ? 1 : 2, s, -(t ?? 0), n];
  const a = chave(x), b = chave(y);
  const i = a.findIndex((v, k) => v !== b[k]);
  return i < 0 ? 0 : a[i] - b[i];
}).map(d => d[0]);

const testes = {
  'CT-01': () => {
    const ess = 90000 + 25000 + 85000 + 22000 + 13000 + 10000;
    assert.equal(ess, 245000);
    assert.equal(300000 + 20000 - ess - 15000 - 10000, 50000);
  },
  'CT-02': () => {
    const t = taxa(2, 26010, 50500);
    assert.ok(Math.abs(t - 2) < 1e-6);
    assert.equal(Math.round(50500 * t / 100), 1010);
    assert.equal(240000 * 12 / 100, 28800);
    assert.equal(50000 - 26010, 23990);
    const ds = [[1, 240000, false, 12], [2, 50500, false, 2], [3, 30000, true, null], [4, 80000, false, null], [5, 60000, false, 0]];
    assert.equal(ds.reduce((s, d) => s + d[1], 0), 460500);
    assert.deepEqual(ordenar(ds, 'juro'), [3, 1, 2, 5, 4]);
    assert.deepEqual(ordenar(ds, 'saldo'), [3, 2, 5, 4, 1]);
  },
  'CT-03': () => assert.deepEqual(
    comparar(240000, 23990, 80000, [[120000, 0, 0, 0], [20000, 0, 8, 17500], [0, 1500, 12, 15000]]),
    [[120000, -120000, 16010, 0, false, 'menor-nao-cabe'], [160000, -80000, 0, 0, true, 'menor-das-que-cabem'], [181500, -58500, 0, 0, true, '']]),
  'CT-04': () => {
    assert.equal(23990 + 26010, 50000);
    assert.equal(2 * 26010, 52020);
    assert.deepEqual(comparar(50500, 50000, 0, [[48000, 0, 0, 0], [0, 0, 3, 18000], [0, 0, 1, 51000]]),
      [[48000, -2500, 0, 0, true, 'menor-cabe'], [54000, 3500, 0, 0, true, ''], [51000, 500, 0, 1000, false, '']]);
  },
  'CT-05': () => {
    assert.equal(180000 - 195000 - 12000, -27000);
    assert.deepEqual(comparar(90000, -15000, 60000, [[40000, 0, 0, 0], [0, 0, 10, 5000]]),
      [[40000, -50000, 0, 0, false, 'menor-nao-cabe'], [50000, -40000, 0, 5000, false, '']]);
  },
  'CT-06': () => assert.deepEqual(comparar(50000, 0, 30000, [[30000, 0, 0, 0], [0, 0, 10, 3500]]),
    [[30000, -20000, 0, 0, true, 'menor-cabe'], [35000, -15000, 0, 3500, false, '']]),
  'CT-07': () => {
    assert.equal(50000 - 32000 - 30000, -12000);
    assert.equal(12 * 32000, 384000);
    assert.deepEqual([300000 * 4 / 100, 150000 * 5 / 100], [12000, 7500]);
    assert.deepEqual(comparar(300000, 20000, 0, [[0, 0, 12, 19000]]), [[228000, -72000, 0, 0, true, 'outra']]);
  },
  'CT-08': () => assert.deepEqual(comparar(240000, 23990, 50000, [[71970, 0, 0, 0], [0, 0, 3, 23990], [0, 0, 3, 23991]]),
    [[71970, -168030, 0, 0, true, 'menor-cabe'], [71970, -168030, 0, 0, true, 'menor-cabe'], [71973, -168027, 0, 1, false, '']]),
  'CT-10': () => {
    assert.ok(20000 < 240000 * 12 / 100);
    assert.ok(10000 * 10 <= 120000);
  },
  'CT-11': () => {
    assert.equal(26010 - 16010, 10000);
    assert.equal(16010 + 10000, 26010);
    assert.equal(16010 + 10000 + 26010, 52020);
  },
  'CT-12': () => {
    const ds = [[2, 50000, false, null], [1, 50000, false, null]];
    assert.deepEqual(ordenar(ds, 'juro'), [1, 2]);
    assert.deepEqual(ordenar(ds, 'saldo'), [1, 2]);
  },
};

let falhas = 0;
for (const [nome, f] of Object.entries(testes)) {
  try { f(); console.log('OK   ', nome); } catch (e) { falhas++; console.log('FALHA', nome, e.message); }
}
process.exitCode = falhas ? 1 : 0;
