// Aula 06: safras e ciclos (layout novo, dock). Cria o ciclo "Soja 26/27 Boa Esperança" na Safra 2026/2027,
// Fazenda Boa Esperança, Talhões 01 e 02. Locução audio06/f1..f22 (Lucilene, HeyGen), uma fala por clique.
// SALVAR=1 salva de verdade; sem isso, cancela (ensaio). SESSAO = login salvo (fora do repo); SAIDA = pasta de saída.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [11.65, 2.85, 2.22, 1.96, 12.98, 6.16, 5.54, 10.29, 3.81, 7.11, 6.32, 5.64, 6.84, 5.62, 5.02, 4.94, 8.05, 1.62, 8.67, 1.54, 3.11, 16.48];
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
  const digita = async (loc, txt, antes = 500, delay = 110) => { await clicar(p, loc, antes); await loc.pressSequentially(txt, { delay }); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;
  const dock = t => p.getByText(t, { exact: true }).last();

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 5000); await moverPara(p, dock('Produção')); });
  await fala(2, async () => { await pausa(p, 800); await clicar(p, dock('Produção'), 600); });
  await fala(3, async () => { await clicar(p, dock('Planejamento'), 600); });
  await fala(4, async () => { await clicar(p, dock('Safras e Ciclos'), 1200); });
  await fala(5, async () => {
    await pausa(p, 600); await moverPara(p, p.getByText(/^Anos Safra/).first()); await pausa(p, 4500);
    await moverPara(p, p.getByText(/^Safra 2026\/2027$/).first()); await pausa(p, 3500);
    await moverPara(p, p.getByRole('button', { name: /Pré-carregar safras/ }));
  });
  await fala(6, async () => { await pausa(p, 2500); await clicar(p, p.getByText(/^Safra 2026\/2027$/).first(), 900); });
  await fala(7, async () => { await pausa(p, 2500); await clicar(p, p.getByRole('button', { name: /\+ Novo Ciclo/ }), 900); });
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select').nth(i);
  await fala(8, async () => { await pausa(p, 4500); await digita(I(1), 'Soja 26/27 Boa Esperança', 300, 70); });
  await fala(9, async () => { await pausa(p, 600); await escolher(p, I(2), { label: 'Soja' }, 600); });
  await fala(10, async () => { await pausa(p, 500); await moverPara(p, m().getByText(/Produto colhido neste ciclo/).first()); await pausa(p, 1500); await moverPara(p, m().getByText(/dará entrada de Soja/).first()); });
  await fala(11, async () => { await digita(I(3), '15092026', 2800, 160); });
  await fala(12, async () => { await digita(I(5), '28022027', 1800, 160); });
  await fala(13, async () => { await digita(I(7), '6200', 3500, 220); });
  await fala(14, async () => { await digita(I(8), '11800', 2600, 200); });
  await fala(15, async () => { await pausa(p, 400); await moverPara(p, I(7)); await pausa(p, 1500); await moverPara(p, I(8)); });
  await fala(16, async () => {
    const trig = m().locator('[data-arato-search-trigger="true"]').last();
    await clicar(p, trig, 900); await clicar(p, p.getByText('Fazenda Boa Esperança', { exact: true }).last(), 800);
  });
  const linha = t => m().locator('tr').filter({ hasText: t }).first();
  await fala(17, async () => { await pausa(p, 600); await moverPara(p, m().getByText(/Talhões Plantados neste Ciclo/).first()); await pausa(p, 2200); await clicar(p, linha('Talhão 01').locator('input[type=checkbox]').last(), 500); });
  await fala(18, async () => { await clicar(p, linha('Talhão 02').locator('input[type=checkbox]').last(), 400); });
  await fala(19, async () => { await pausa(p, 400); const a = linha('Talhão 01').locator('input:not([type=checkbox])').first(); if (await a.count()) await moverPara(p, a); else await moverPara(p, m().getByText(/Área plantada/).first()); await pausa(p, 2500); const a2 = linha('Talhão 02').locator('input:not([type=checkbox])').first(); if (await a2.count()) await moverPara(p, a2); });
  await p.screenshot({ path: `${SAIDA}/aula06-form.png` });
  await fala(20, async () => { const s = m().getByRole('button', { name: 'Salvar', exact: true }); if (SALVAR) await clicar(p, s, 600); else await moverPara(p, s); });
  await fala(21, async () => {
    await pausa(p, 400);
    if (SALVAR) { const c = p.getByRole('button', { name: 'Confirmar', exact: true }).last(); if (await c.isVisible().catch(() => false)) await clicar(p, c, 1200); else avisos.push('sem Confirmar'); }
    else await clicar(p, m().getByRole('button', { name: 'Cancelar', exact: true }), 800);
  });
  await fala(22, async () => {
    await pausa(p, 1200); const c = p.getByText(/Soja 26\/27 Boa Esperança/i).first();
    if (await c.isVisible().catch(() => false)) await moverPara(p, c); await pausa(p, 4000);
    const h = p.getByText(/ha plantados/).last(); if (await h.isVisible().catch(() => false)) await moverPara(p, h);
  });
  await p.screenshot({ path: `${SAIDA}/aula06-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula06-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
