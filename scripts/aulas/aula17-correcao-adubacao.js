// Aula 17: correção de solo e adubação de base (layout novo, dock). Talhão 01 da Fazenda Boa Esperança:
// calcário (Calcário Dolomítico Exemplo, 2 t/ha, 1.200 ha, 15/08/2026) e adubação no sulco (Adubo MAP Exemplo, 200 kg/ha, 01/10/2026).
// Insumos de exemplo cadastrados antes da gravação. Locução audio17/f1..f20 (Lucilene; falas 2, 3, 6, 10, 12, 15 e 19 reaproveitadas da Aula 16).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [16.06, 1.65, 2.77, 1.74, 6.86, 13.98, 8.40, 8.87, 12.83, 2.82, 5.80, 2.77, 1.92, 2.27, 13.98, 8.44, 8.82, 12.74, 2.82, 8.52];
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

  const S = i => m().locator('select').nth(i);
  const porTexto = async (sel, re, antes) => { let v = null; for (let k = 0; k < 10 && !v; k++) { v = await sel.evaluate((e, r) => { const o = [...e.options].find(o => o.text.includes(r)); return o ? o.value : null; }, re.source.replace(/\\/g, '')); if (!v) await pausa(p, 500); } if (!v) avisos.push('opções: ' + await sel.evaluate(e => [...e.options].map(o => o.text).join('/'))); await escolher(p, sel, { value: v }, antes); };
  const P = t => V(m().getByPlaceholder(t));
  const conf = async () => { await pausa(p, 500); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1200); };
  const gravar = async (nome) => { const s = V(m().getByRole('button', { name: nome })); if (SALVAR) { await clicar(p, s, 700); await conf(); } else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); } };
  const lanc = async () => {
    await escolher(p, S(0), { label: 'Fazenda Boa Esperança' }, 2500); await escolher(p, S(1), { label: 'Safra 2026/2027' }, 1000);
    await porTexto(S(2), /Boa Esperança/, 1800); await escolher(p, S(3), { label: 'Talhão 01' }, 500);
  };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 13500); await moverPara(p, dock('Produção')); });
  await fala(2, async () => { await clicar(p, dock('Produção'), 500); });
  await fala(3, async () => { await clicar(p, dock(/Operações de Campo$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Correção de Solo'), 1000); });
  await fala(5, async () => { await pausa(p, 2500); await clicar(p, V(p.getByRole('button', { name: /Registrar Aplicação/ })), 900); });
  await fala(6, lanc);
  await fala(7, async () => { await moverPara(p, S(4)); await pausa(p, 5000); await escolher(p, S(4), { value: 'calcario' }, 400); });
  await fala(8, async () => { await digita(P('Ex: 440'), '1200', 2500, 200); await digita(m().getByPlaceholder('dd/mm/aaaa').first(), '15082026', 1000, 150); });
  await fala(9, async () => { await moverPara(p, S(5)); await pausa(p, 2500); await porTexto(S(5), /Calcário Dolomítico Exemplo/, 800); await digita(P('Ex: 2,5'), '2', 1500, 250); await pausa(p, 1200); await tenta(m().getByText(/^Total \(t\)/)); });
  await p.screenshot({ path: `${SAIDA}/aula17-corr.png` });
  await fala(10, async () => { await gravar(/Registrar e baixar estoque/); });
  await fala(11, async () => { await pausa(p, 900); await tenta(p.getByText('Calcário Dolomítico Exemplo')); await pausa(p, 1500); await clicar(p, dock('Produção'), 400); });
  await fala(12, async () => { await clicar(p, dock(/Operações de Campo$/), 500); });
  await fala(13, async () => { await clicar(p, dock('Adubação de Base'), 800); });
  await fala(14, async () => { await clicar(p, V(p.getByRole('button', { name: /Registrar Aplicação/ })), 900); });
  await fala(15, lanc);
  await fala(16, async () => { await moverPara(p, S(4)); await pausa(p, 4500); await escolher(p, S(4), { value: 'sulco' }, 400); });
  await fala(17, async () => { await digita(P('Ex: 440'), '1200', 2000, 200); await digita(m().getByPlaceholder('dd/mm/aaaa').first(), '01102026', 1000, 150); });
  await fala(18, async () => { await moverPara(p, S(5)); await pausa(p, 2000); await porTexto(S(5), /Adubo MAP Exemplo/, 800); await digita(P('Ex: 350,125'), '200', 1200, 250); await pausa(p, 1500); await tenta(m().getByRole('button', { name: /Adicionar fertilizante/ })); });
  await p.screenshot({ path: `${SAIDA}/aula17-adub.png` });
  await fala(19, async () => { await gravar(/Registrar e baixar estoque/); });
  await fala(20, async () => { await pausa(p, 1200); await tenta(p.getByText('Adubo MAP Exemplo')); await pausa(p, 3000); await moverPara(p, dock('Produção')); });
  await p.screenshot({ path: `${SAIDA}/aula17-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula17-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
