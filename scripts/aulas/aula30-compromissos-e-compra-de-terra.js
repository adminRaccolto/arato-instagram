// Aula 30: compromissos em grãos e compra de terra (layout novo, dock). Compromissos em Grãos (40.000 sc: CTR-2026/006 + arrendamento);
// Compra de Terra: Fazenda Boa Esperança, "Gleba Sul Exemplo", Nova Mutum/MT, 100 ha, Assinado; vendedor José Antônio Ribeiro (fictício),
// comprador Agropecuária Boa Esperança; R$ 3.540.000,00, entrada R$ 540.000,00, parcelado ao vendedor: 3 anuais em sacas de soja a partir
// de 30/04/2027, R$ 118,00/sc, Safra 2026/2027, Soja 26/27 Boa Esperança. Locução audio30/f1..f15 (f2 da Aula 22; f3 e f7 da Aula 29).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [12.45, 2.77, 2.03, 2.07, 15.90, 4.40, 2.03, 1.63, 1.95, 14.41, 8.36, 13.55, 13.55, 14.79, 5.63];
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
  const CL = () => V(p.getByText('Comercial & Logística', { exact: true }));
  const dlg = t => V(t instanceof RegExp ? p.locator('dialog[open]').getByText(t) : p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select,textarea').filter({ visible: true }).nth(i);
  const sel = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 500, delay = 130) => { await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 10000); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 500); });
  await fala(3, async () => { await clicar(p, dlg('Comercialização'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Compromissos em Grãos'), 300); });
  await fala(5, async () => { await pausa(p, 1500); await tenta(p.locator('select').filter({ hasText: 'Compra de Terra' })); await pausa(p, 3500); await tenta(p.getByText('CTR-2026/006').first()); await pausa(p, 2500); await tenta(p.getByText('ARR-SOJ-2027-E0F8').first()); await pausa(p, 2500); await tenta(p.getByText(/^Total/).last()); });
  await fala(6, async () => { await pausa(p, 1800); await clicar(p, CL(), 500); });
  await fala(7, async () => { await clicar(p, dlg('Comercialização'), 400); });
  await fala(8, async () => { await clicar(p, dlg('Compra de Terra'), 300); });
  await fala(9, async () => { await pausa(p, 700); await clicar(p, V(p.getByRole('button', { name: /Novo Contrato/ })), 300); });
  await fala(10, async () => {
    await escolher(p, I(0), { label: 'Fazenda Boa Esperança' }, 1200);
    await digita(I(1), 'Gleba Sul Exemplo', 1000, 70); await digita(I(3), 'Nova Mutum', 800, 70); await digita(I(5), '100', 1000, 200);
    await escolher(p, sel('Negociação'), { label: 'Assinado' }, 2500);
  });
  await fala(11, async () => { await clicar(p, V(m().getByText('Partes', { exact: true })), 400); await escolher(p, I(0), { label: 'José Antônio Ribeiro' }, 1500); await escolher(p, I(1), { label: 'Agropecuária Boa Esperança' }, 1500); });
  await fala(12, async () => {
    await clicar(p, V(m().getByText('Valor & Pagamento', { exact: true })), 400); await digita(I(0), '354000000', 1200, 120);
    await clicar(p, V(m().locator('input[value=parcelado_vendedor]')), 2500); await pausa(p, 600); await digita(I(9), '54000000', 1500, 120);
  });
  await fala(13, async () => {
    await clicar(p, I(12), 1000); await I(12).fill('3'); const d1 = I(13); await digita(d1, '30042027', 1500, 130);
    await escolher(p, sel('Sacas de Soja'), { label: 'Sacas de Soja' }, 1500); await pausa(p, 800); await tenta(m().getByPlaceholder('Ex: 120.00'));
    await escolher(p, sel('Soja 26/27 Boa Esperança'), { label: 'Soja 26/27 Boa Esperança' }, 1500);
  });
  await fala(14, async () => { await pausa(p, 800); await tenta(m().getByText(/≈ [\d.,]+ sc de Soja/)); await pausa(p, 2500); await tenta(m().getByText(/^1$/).last()); await pausa(p, 2500); await tenta(m().getByText(/As parcelas serão lançadas em Contas a Pagar/)); await pausa(p, 2500); await clicar(p, V(m().getByRole('button', { name: 'Criar Contrato' })), 800); await conf(); });
  await p.screenshot({ path: `${SAIDA}/aula30-pos.png` });
  await fala(15, async () => { await pausa(p, 1500); await tenta(p.getByText('Gleba Sul Exemplo').first()); await pausa(p, 2000); await tenta(p.getByText(/^Parcelas/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula30-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula30-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
