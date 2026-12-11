// Aula 22. PARTE=B: Produção → Máquinas → Abastecimento, Comboio Boa Esperança → Trator 01, Safra 2026/2027, Soja 26/27 Boa Esperança,
// 300 L a R$ 6,20, horímetro 1.310. Parte A: saldo inicial de combustível por Ajuste de Estoque. Comercial & Logística → Relatórios → Posição de Insumos,
// Fazenda Boa Esperança, ± Movimentar, Diesel S10 Exemplo, Ajuste de saldo / Inventário físico, novo saldo 4.000 L,
// justificativa "Saldo inicial do comboio, medido na implantação". Locução audio22/f1..f12.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [18.62, 2.77, 1.77, 1.95, 6.01, 1.73, 6.31, 5.63, 11.47, 10.27, 3.07, 13.09, 3.50, 1.80, 2.31, 10.82, 12.27, 6.70, 12.74, 7.54, 9.38, 3.55, 10.74];
const PARTE = process.env.PARTE || 'A';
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
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const S = i => m().locator('select').nth(i);
  const porTexto = async (sel, re, antes) => { let v = null; for (let k = 0; k < 10 && !v; k++) { v = await sel.evaluate((e, r) => { const o = [...e.options].find(o => new RegExp(r).test(o.text)); return o ? o.value : null; }, re.source); if (!v) await pausa(p, 500); } if (!v) avisos.push('opções: ' + await sel.evaluate(e => [...e.options].map(o => o.text).join('/'))); await escolher(p, sel, { value: v }, antes); };
  const digita = async (loc, txt, antes = 500, delay = 130) => { await clicar(p, loc, antes); await loc.pressSequentially(txt, { delay }); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  if (PARTE === 'A') {
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 15000); await moverPara(p, dock('Comercial & Logística')); });
  await fala(2, async () => { await clicar(p, dock('Comercial & Logística'), 500); });
  await fala(3, async () => { await clicar(p, dock(/^Relatórios$/), 500); });
  await fala(4, async () => { await clicar(p, dock(/^Posição de Insumos$/), 500); await pausa(p, 1500); const e2 = p.getByRole('button', { name: 'Entendi' }); if (await e2.isVisible().catch(() => false)) await e2.dispatchEvent('click'); });
  await fala(5, async () => { const fz = V(p.locator('select').filter({ has: p.locator('option', { hasText: 'Fazenda Boa Esperança' }) })); await moverPara(p, fz); await escolher(p, fz, { label: 'Fazenda Boa Esperança' }, 2500); });
  await fala(6, async () => { await clicar(p, V(p.getByRole('button', { name: /Movimentar/ })), 500); });
  await fala(7, async () => { await pausa(p, 800); await porTexto(S(0), /^Diesel S10 Exemplo/, 2500); });
  await fala(8, async () => { await escolher(p, S(1), { label: 'Ajuste de saldo' }, 1200); await porTexto(S(2), /Inventário/, 1500); });
  await fala(9, async () => { const q = V(m().getByPlaceholder('0,000')); await digita(q, '4000', 2000, 200); await pausa(p, 1800); await tenta(m().getByText(/delta/)); });
  await fala(10, async () => { const j = V(m().getByPlaceholder(/Inventário físico realizado/)); await digita(j, 'Saldo inicial do comboio, medido na implantação', 2500, 55); });
  await p.screenshot({ path: `${SAIDA}/aula22-ajuste.png` });
  await fala(11, async () => { const s = V(m().getByRole('button', { name: /Registrar Ajuste/ })); if (SALVAR) { await clicar(p, s, 900); await pausa(p, 500); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1000); } else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); } });
  await fala(12, async () => { await pausa(p, 1500); await tenta(p.getByText(/Diesel S10 Exemplo/)); });
  } else {
  await fala(13, async () => { await p.mouse.move(800, 420, { steps: 20 }); await pausa(p, 800); await clicar(p, dock('Produção'), 800); });
  await fala(14, async () => { await clicar(p, dock(/^Máquinas$/), 400); });
  await fala(15, async () => { await clicar(p, dock(/^Abastecimento de Máquinas$/), 400); await pausa(p, 1200); const e2 = p.getByRole('button', { name: 'Entendi' }); if (await e2.isVisible().catch(() => false)) await e2.dispatchEvent('click'); });
  await fala(16, async () => { await pausa(p, 1500); await tenta(p.getByText(/Comboio Boa Esperança/)); await pausa(p, 4500); await clicar(p, V(p.getByRole('button', { name: /Registrar Abastecimento/ })), 1500); });
  await fala(17, async () => { await pausa(p, 800); await porTexto(S(0), /^Comboio Boa Esperança/, 3500); await pausa(p, 2000); await tenta(m().getByText(/Bomba interna/)); });
  await fala(18, async () => { await moverPara(p, V(m().getByRole('button', { name: 'Máquina', exact: true }))); await pausa(p, 1500); await clicar(p, V(m().getByText('Selecione a máquina...')), 800); await pausa(p, 600); await clicar(p, V(p.getByText(/^Trator 01/)), 900); });
  await fala(19, async () => { await escolher(p, S(1), { label: 'Safra 2026/2027' }, 2500); await porTexto(S(2), /Soja 26\/27 Boa Esperança/, 2000); });
  await fala(20, async () => { await moverPara(p, V(m().getByPlaceholder('dd/mm/aaaa'))); await pausa(p, 1200); await digita(V(m().getByPlaceholder('0,00')), '300', 1200, 200); await digita(V(m().getByPlaceholder('6,0000')), '6,20', 1500, 220); });
  await fala(21, async () => { await digita(V(m().getByPlaceholder('Ex: 4.320 h')), '1310', 3000, 200); await pausa(p, 1800); await tenta(m().getByText('Valor Total')); });
  await p.screenshot({ path: `${SAIDA}/aula22-abast.png` });
  await fala(22, async () => { const s = V(m().getByRole('button', { name: /Confirmar Abastecimento/ })); if (SALVAR) { await clicar(p, s, 900); await pausa(p, 500); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1000); } else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); } });
  await fala(23, async () => { await pausa(p, 1500); await tenta(p.getByText(/Trator 01/)); await pausa(p, 3000); await tenta(p.getByText(/3\.700 L/)); });
  }
  await p.screenshot({ path: `${SAIDA}/aula22-final.png` });
  await pausa(p, 2000);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula22${PARTE}-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
