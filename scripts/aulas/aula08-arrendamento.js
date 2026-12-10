// Aula 08: arrendamento (layout novo, dock). PARTE=A cadastra o arrendamento na Fazenda Boa Esperança
// (José Antônio Ribeiro, PF fictício com subcategoria Arrendante, 600 ha, 10 sc soja/ha/ano, 01/08/2026 a 31/07/2031).
// PARTE=B gera as parcelas por safra e mostra Pagamentos e Compromissos em Grãos. Locução audio08/f1..f28 (Lucilene).
// SALVAR=1 grava de verdade; sem isso, cancela (ensaio). SESSAO = login salvo (fora do repo); SAIDA = pasta de saída.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const PARTE = process.env.PARTE || 'A';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [14.06, 10.78, 1.48, 2.25, 1.87, 6.65, 2.31, 2.03, 8.23, 6.86, 9.68, 8.77, 5.76, 6.31, 4.91, 8.40, 2.14, 1.24,
  4.56, 2.30, 3.07, 7.21, 11.42, 1.78, 6.10, 5.55, 9.81, 12.40];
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
  const dock = t => (t instanceof RegExp ? p.getByText(t) : p.getByText(t, { exact: true })).last();
  const digita = async (loc, txt, antes = 500, delay = 130) => { await clicar(p, loc, antes); await loc.pressSequentially(txt, { delay }); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;
  const m = () => p.locator('[data-arato-overlay="true"]').last();

  if (PARTE === 'C') { // retomada das falas 25-26 (aba Pagamentos), começando na tela de contratos
    await p.goto('https://web.arato.agr.br/contratos/arrendamento', { waitUntil: 'networkidle' }); await pausa(p, 2000);
    marcas.length = 0;
  }
  if (PARTE === 'A') {
    const I = i => m().locator('input,select,textarea').nth(i);
    await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); });
    await fala(2, async () => { await pausa(p, 3000); await moverPara(p, dock('Cadastros')); });
    await fala(3, async () => { await clicar(p, dock('Cadastros'), 500); });
    await fala(4, async () => { await clicar(p, dock(/^Cadastros\s*—\s*Entidades$/), 500); });
    await fala(5, async () => { await clicar(p, dock('Fazendas e Talhões'), 1000); });
    await fala(6, async () => { await pausa(p, 1500); await moverPara(p, p.getByText('Fazenda Boa Esperança', { exact: true }).first()); await pausa(p, 2000); await clicar(p, p.getByRole('button', { name: 'Editar', exact: true }).first(), 1200); });
    await fala(7, async () => { await clicar(p, m().getByText(/^Arrendamentos/).first(), 800); });
    await fala(8, async () => { await clicar(p, m().getByRole('button', { name: /Novo Arrendamento/ }), 900); });
    await fala(9, async () => {
      await pausa(p, 600); const t = m().locator('[data-arato-search-trigger="true"]').first();
      await clicar(p, t, 3000); await clicar(p, p.getByText(/José Antônio Ribeiro/).last(), 500);
    });
    await fala(10, async () => { await digita(I(0), '60000', 2500, 220); });
    await fala(11, async () => { await moverPara(p, I(1)); await pausa(p, 5000); await escolher(p, I(1), { value: 'sc_soja' }, 400); });
    await fala(12, async () => { await digita(I(2), '10', 1800, 250); await pausa(p, 1500); await moverPara(p, m().getByText(/sc comprometidas/).first()); });
    await fala(13, async () => { await digita(I(3), '01082026', 1800, 150); });
    await fala(14, async () => { await digita(I(5), '31072031', 1200, 150); });
    await fala(15, async () => { await pausa(p, 600); await moverPara(p, m().getByText('Renovação automática').first()); });
    await fala(16, async () => { await pausa(p, 600); await moverPara(p, m().getByText(/^Agricultor Responsável \(LCDPR\)$/).last()); await pausa(p, 2500); await moverPara(p, m().locator('[data-arato-search-trigger="true"]').filter({ hasText: 'Agropecuária' }).first()); });
    await p.screenshot({ path: `${SAIDA}/aula08-form.png` });
    await fala(17, async () => { const s = m().getByRole('button', { name: 'Salvar Fazenda' }); if (SALVAR) await clicar(p, s, 600); else await moverPara(p, s); });
    await fala(18, async () => {
      if (SALVAR) { const c = p.getByRole('button', { name: 'Confirmar', exact: true }).last(); if (await c.isVisible().catch(() => false)) await clicar(p, c, 1500); else avisos.push('sem Confirmar'); }
      else await clicar(p, m().getByRole('button', { name: 'Cancelar', exact: true }).last(), 800);
    });
    await pausa(p, 1500);
  } else {
    const C = PARTE === 'C'; const so = async (i, f) => { if (C && (i < 25 || i > 26)) return; await fala(i, f); };
    await so(19, async () => { await p.mouse.move(800, 420, { steps: 20 }); await pausa(p, 2200); await clicar(p, dock(/^Comercial\s*&\s*Logística$/), 500); });
    await so(20, async () => { await clicar(p, dock(/Comercialização$/), 500); });
    await so(21, async () => { await clicar(p, dock('Contratos de Arrendamento'), 1000); });
    await so(22, async () => {
      await pausa(p, 800); await moverPara(p, p.getByText(/José Antônio Ribeiro/).first()); await pausa(p, 2500);
      await clicar(p, p.getByRole('button', { name: 'Gerar por Safra' }).first(), 1000);
    });
    await so(23, async () => {
      await pausa(p, 1500); await moverPara(p, m().getByText('2026/2027').first()); await pausa(p, 2500);
      await moverPara(p, m().getByText(/6\.000,0 sc/).first()); await pausa(p, 2500);
      await moverPara(p, m().getByPlaceholder('R$/sc').first());
    });
    await p.screenshot({ path: `${SAIDA}/aula08-gerar.png` });
    await so(24, async () => {
      const g = m().getByRole('button', { name: /^Gerar \d+ Safras?$/ });
      if (SALVAR) { await clicar(p, g, 800); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).last(); if (await c.isVisible().catch(() => false)) await clicar(p, c, 1200); }
      else { await moverPara(p, g); await pausa(p, 600); await clicar(p, m().getByRole('button', { name: 'Cancelar', exact: true }).last(), 600); }
    });
    const V = loc => loc.filter({ visible: true }).first();
    const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
    await so(25, async () => { await clicar(p, V(p.getByText(/^Pagamentos \(\d+\)$/)), 1500); await tenta(p.getByText(/José Antônio Ribeiro/)); await pausa(p, 1500); await tenta(p.getByText(/2027\/2028/)); });
    await so(26, async () => { await pausa(p, 600); await tenta(p.getByRole('button', { name: /Baixar/ })); });
    await so(27, async () => {
      await clicar(p, dock(/^Comercial\s*&\s*Logística$/), 400); await clicar(p, dock(/Comercialização$/), 400); await clicar(p, dock('Compromissos em Grãos'), 1500);
      await tenta(p.locator('td').filter({ hasText: /^Arrendamento$/ }));
    });
    await so(28, async () => { await pausa(p, 1000); await tenta(p.locator('td').filter({ hasText: /6\.000,000 sc/ })); });
    await p.screenshot({ path: `${SAIDA}/aula08-final.png` });
    await pausa(p, 800);
  }
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula08${PARTE}-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
