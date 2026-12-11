// Aula 16: tratamento de sementes e plantio (layout novo, dock). Cria uma ordem de tratamento (Soja 26/27 Boa Esperança,
// Semente de Soja Exemplo, 1.800 sc, inoculante de exemplo 200 mL/100 kg) e o plantio do Talhão 01 (1.200 ha, 60 kg/ha, 01/10/2026).
// Locução audio16/f1..f24 (Lucilene). SALVAR=1 grava de verdade; sem isso, cancela (ensaio).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [11.98, 1.65, 2.77, 2.15, 8.44, 10.48, 6.44, 11.34, 5.63, 10.78, 3.38, 1.83, 6.19, 2.52, 1.20, 2.19, 13.98, 9.94, 7.03, 8.77, 12.36, 9.08, 2.82, 8.31];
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
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 9000); await moverPara(p, dock('Produção')); });
  await fala(2, async () => { await clicar(p, dock('Produção'), 500); });
  await fala(3, async () => { await clicar(p, dock(/Operações de Campo$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Tratamento de Sementes'), 1500); });
  await fala(5, async () => { await pausa(p, 500); const fz = V(p.locator('select').filter({ has: p.locator('option', { hasText: 'Fazenda Boa Esperança' }) })); if (await fz.count()) await escolher(p, fz, { label: 'Fazenda Boa Esperança' }, 800); else avisos.push('sem seletor de fazenda'); await tenta(p.getByRole('button', { name: 'Planejadas' })); await pausa(p, 1500); await tenta(p.getByRole('button', { name: 'Concluídas' })); await pausa(p, 1500); await clicar(p, V(p.getByRole('button', { name: /Nova Ordem/ })), 1000); });
  await fala(6, async () => { await escolher(p, S(0), { label: 'Safra 2026/2027' }, 2500); await porTexto(S(1), /Boa Esperança/, 600); });
  await fala(7, async () => { await pausa(p, 800); await moverPara(p, m().locator('input').first()); await pausa(p, 1500); await digita(P(/TMG7062/), 'Cultivar Exemplo', 600, 90); });
  await fala(8, async () => { await escolher(p, S(3), { label: 'Semente de Soja Exemplo' }, 2500); await escolher(p, S(4), { label: 'Barracão de Insumos' }, 600); });
  await fala(9, async () => { await digita(P('sacas'), '1800', 1500, 200); });
  await fala(10, async () => { await pausa(p, 1000); await escolher(p, S(6), { value: 'inoculante' }, 1500); await clicar(p, P('Nome do produto'), 600); await P('Nome do produto').fill('Inoculante Exemplo'); await pausa(p, 500); await clicar(p, P('ex: 200'), 600); await P('ex: 200').fill('200'); await pausa(p, 300); await escolher(p, S(8), { value: 'mL' }, 300); });
  await fala(11, async () => { await tenta(P('Nome do operador')); await pausa(p, 1200); await tenta(P(/Tratadora/)); });
  await p.screenshot({ path: `${SAIDA}/aula16-ts.png` });
  await fala(12, async () => { await gravar('Criar Ordem'); });
  await fala(13, async () => { await pausa(p, 1000); await tenta(p.getByText('Cultivar Exemplo')); await pausa(p, 2000); await clicar(p, dock('Produção'), 400); });
  await fala(14, async () => { await clicar(p, dock(/Operações de Campo$/), 500); });
  await fala(15, async () => { await clicar(p, dock('Plantio'), 800); });
  await fala(16, async () => { await clicar(p, V(p.getByRole('button', { name: /Registrar Plantio/ })), 900); });
  await fala(17, async () => {
    await escolher(p, S(0), { label: 'Fazenda Boa Esperança' }, 2500); await escolher(p, S(1), { label: 'Safra 2026/2027' }, 1000);
    await porTexto(S(2), /Boa Esperança/, 1800); await escolher(p, S(3), { label: 'Talhão 01' }, 500);
  });
  await fala(18, async () => { await moverPara(p, S(4)); await pausa(p, 3000); await escolher(p, S(4), { index: 1 }, 500); });
  await fala(19, async () => { await digita(P(/M 5947/), 'Cultivar Exemplo', 1500, 80); await digita(P('Ex: 55'), '6000', 1200, 200); });
  await fala(20, async () => { await digita(P('Ex: 150'), '1200', 1500, 200); await digita(m().getByPlaceholder('dd/mm/aaaa').first(), '01102026', 1200, 150); });
  await fala(21, async () => { await digita(m().getByPlaceholder('dd/mm/aaaa').nth(1), '15022027', 2500, 120); await digita(P(/65,0/), '62', 1200, 200); await digita(P(/130,00/), '11800', 1200, 150); });
  await fala(22, async () => { await pausa(p, 400); await tenta(m().getByText(/Ao salvar: baixa/)); });
  await p.screenshot({ path: `${SAIDA}/aula16-plantio.png` });
  await fala(23, async () => { await gravar(/Registrar e baixar estoque/); });
  await fala(24, async () => { await pausa(p, 1200); await tenta(p.getByText('Talhão 01')); await pausa(p, 3000); await moverPara(p, dock('Produção')); });
  await p.screenshot({ path: `${SAIDA}/aula16-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula16-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
