// Aula 11: insumos e depósitos (layout novo, dock). Cria o depósito "Barracão de Insumos" (Fazenda Boa Esperança) e o insumo
// fictício "Herbicida Exemplo 480" (Fabricante Exemplo, Glifosato 480 g/L, L, NCM 38089311, 200 L a R$ 32,50, mínimo 50 L).
// Locução audio11/f1..f26 (Lucilene). SALVAR=1 grava de verdade; sem isso, cancela (ensaio).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [13.60, 1.58, 2.11, 2.34, 5.85, 4.27, 4.53, 13.34, 5.29, 2.23, 6.19, 1.87, 2.09, 7.76, 8.27, 4.06, 8.65, 6.48, 3.97, 8.27, 7.29, 11.25, 7.16, 7.76, 1.93, 13.43];
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const dock = t => V(t instanceof RegExp ? p.getByText(t) : p.getByText(t, { exact: true }));
  const digita = async (loc, txt, antes = 500, delay = 130) => { await clicar(p, loc, antes); await loc.pressSequentially(txt, { delay }); };
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select').nth(i);
  const T = i => m().locator('[data-arato-search-trigger="true"]').nth(i);
  const C = r => V(m().getByText(r)).locator('xpath=following::input[1]');
  const salvar = async () => {
    const s = V(m().getByRole('button', { name: 'Salvar', exact: true }));
    if (SALVAR) { await clicar(p, s, 700); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1000); }
    else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); }
  };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 10000); await moverPara(p, dock('Cadastros')); });
  await fala(2, async () => { await clicar(p, dock('Cadastros'), 500); });
  await fala(3, async () => { await clicar(p, dock(/^Cadastros\s*—\s*Agrícola$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Depósitos & Armazéns'), 1000); });
  await fala(5, async () => { await pausa(p, 1000); await tenta(p.getByText('DEPOSITO RACCOLTO', { exact: true })); await pausa(p, 1500); await clicar(p, V(p.getByRole('button', { name: /Novo Depósito/ })), 900); });
  await fala(6, async () => { await clicar(p, T(0), 1200); await clicar(p, V(p.getByText('Fazenda Boa Esperança', { exact: true })), 500); });
  await fala(7, async () => { await digita(I(0), 'Barracão de Insumos', 1500, 80); });
  await fala(8, async () => { await moverPara(p, I(1)); await pausa(p, 9000); await escolher(p, I(1), { value: 'insumo_fazenda' }, 400); });
  await fala(9, async () => { await pausa(p, 500); await moverPara(p, I(2)); });
  await p.screenshot({ path: `${SAIDA}/aula11-dep.png` });
  await fala(10, salvar);
  await fala(11, async () => { await pausa(p, 900); await tenta(p.getByText('Barracão de Insumos', { exact: true })); await pausa(p, 2500); await clicar(p, dock('Cadastros'), 400); });
  await fala(12, async () => { await clicar(p, dock(/^Cadastros\s*—\s*Agrícola$/), 500); });
  await fala(13, async () => { await clicar(p, dock('Catálogo de Insumos'), 1000); });
  await fala(14, async () => { await pausa(p, 1000); await tenta(p.getByText('Categoria', { exact: true })); await pausa(p, 2500); await tenta(p.getByText('Estoque', { exact: true })); await pausa(p, 1500); await clicar(p, V(p.getByRole('button', { name: /Novo Insumo/ })), 900); });
  await fala(15, async () => { await moverPara(p, I(0)); await pausa(p, 5000); await escolher(p, I(0), { value: 'defensivo' }, 400); });
  await fala(16, async () => { await digita(I(1), 'Herbicida', 1800, 100); });
  await fala(17, async () => { await digita(I(2), 'Herbicida Exemplo 480', 2500, 70); await digita(I(3), 'Fabricante Exemplo', 300, 70); });
  await fala(18, async () => { await moverPara(p, I(4)); await pausa(p, 2500); await escolher(p, I(4), { label: 'Glifosato 480 g/L' }, 400); });
  await fala(19, async () => { await moverPara(p, I(5)); await pausa(p, 1800); await escolher(p, I(5), { value: 'L' }, 400); });
  await fala(20, async () => { await digita(I(6), '38089311', 800, 120); });
  await fala(21, async () => { await clicar(p, T(0), 2500); await clicar(p, V(p.getByText(SALVAR ? /Barracão de Insumos/ : /DEPOSITO RACCOLTO/).last()), 500); await p.keyboard.press('Escape').catch(() => {}); });
  await fala(22, async () => { await digita(C(/^Estoque atual/), '20000', 5500, 200); await digita(C(/^Valor unitário/), '3250', 800, 200); });
  await fala(23, async () => { await digita(C(/^Estoque mínimo/), '5000', 4000, 200); });
  await fala(24, async () => { await moverPara(p, C(/^Lote$/)); await pausa(p, 1500); await digita(C(/^Validade$/), '30062027', 1500, 150); });
  await p.screenshot({ path: `${SAIDA}/aula11-ins.png` });
  await fala(25, salvar);
  await fala(26, async () => { await pausa(p, 1000); await tenta(p.getByText('Herbicida Exemplo 480', { exact: true })); await pausa(p, 4000); await moverPara(p, dock('Cadastros')); });
  await p.screenshot({ path: `${SAIDA}/aula11-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula11-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
