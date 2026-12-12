// Aula 32, parte B: NF-e de remessa de soja para o armazém geral fictício. Documentos Fiscais → Saídas → Remessas → Grãos →
// + Nova Remessa / Retorno → Remessa: Agropecuária Boa Esperança, Safra 2026/2027; destinatário Armazém Geral Exemplo Ltda
// (depósito/armazém de terceiros); operação Remessa para Armazém / Depósito, natureza CFOP 5.905 (o padrão vinha 6.905);
// Soja 60.000 kg a R$ 2,0000 = R$ 120.000,00 → "Salvar e enviar ao painel". NÃO clica em "Emitir agora". SALVAR=0 faz ensaio.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '4.39,2.12,1.44,9.14,4.13,3.58,7.65,14.13,10.63,7.47,9.01').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => d.dismiss());
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const fecha = () => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const DF = () => V(p.getByText('Documentos Fiscais', { exact: true }));
  const dlg = t => V(t instanceof RegExp ? p.locator('dialog[open]').getByText(t) : p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const aba = t => V(m().getByText(t, { exact: true }));
  const linha = () => m().locator('tr').filter({ has: p.locator('input') }).last();

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 1500); await clicar(p, DF(), 600); });
  await fala(2, async () => { await clicar(p, dlg(/^Saídas$/), 400); });
  await fala(3, async () => { await clicar(p, dlg('Remessas'), 400); });
  await fala(4, async () => { await pausa(p, 1000); await fecha(); await tenta(p.getByText('Mercadorias (armazém / depósito)')); await pausa(p, 1200); await tenta(p.getByText('Máquinas e equipamentos')); await pausa(p, 1500); await clicar(p, V(p.getByText(/^Grãos \(armazém geral/)), 1500); });
  await fala(5, async () => { await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: /Nova Remessa/ })), 500); await pausa(p, 1200); await clicar(p, V(m().getByText('Remessa', { exact: true })), 600); });
  await fala(6, async () => { await pausa(p, 600); await clicar(p, V(m().getByText('— selecione —', { exact: true })), 300); await p.keyboard.type('Agropec', { delay: 60 }); await pausa(p, 500); await clicar(p, p.getByText('Agropecuária Boa Esperança', { exact: true }).filter({ visible: true }).last(), 300); await escolher(p, V(m().locator('select').filter({ hasText: 'Safra 2026/2027' })), { label: 'Safra 2026/2027' }, 500); });
  await fala(7, async () => {
    await clicar(p, aba('Destinatário'), 300); await pausa(p, 600);
    const sel = V(m().locator('select').filter({ hasText: 'selecione para preencher' }));
    const opt = await sel.evaluate(e => [...e.options].find(o => o.text.startsWith('Armazém Geral Exemplo'))?.value);
    await escolher(p, sel, opt, 1500);
    await clicar(p, V(m().getByText('Destinatário é depósito / armazém de terceiros')), 600);
  });
  await fala(8, async () => {
    await clicar(p, aba('Itens e tributos'), 300); await pausa(p, 800);
    await escolher(p, V(m().locator('select').filter({ hasText: 'Remessa para Armazém / Depósito' })), { label: 'Remessa para Armazém / Depósito' }, 2500);
    await escolher(p, V(m().locator('select').filter({ hasText: '(CFOP 5.905)' })), { label: 'Remessa para Armazém Geral — Interna (mesma UF) (CFOP 5.905)' }, 2000);
    await tenta(m().locator('input').filter({ hasText: '' }).and(m().locator('input[value="5.905"]')));
  });
  await fala(9, async () => {
    await clicar(p, V(m().getByRole('button', { name: '+ Item' })), 300); await pausa(p, 500);
    await clicar(p, V(m().getByText('— Produto agrícola —')), 300); await p.keyboard.type('Soja', { delay: 60 }); await pausa(p, 400);
    await clicar(p, p.getByText(/^Soja — NCM/).filter({ visible: true }).last(), 300);
    const q = linha().getByPlaceholder('0', { exact: true }); await clicar(p, q, 400); await q.pressSequentially('60000', { delay: 120 });
    await escolher(p, linha().locator('select').nth(1), { label: 'kg' }, 500);
    const vu = linha().getByPlaceholder('0,0000'); await clicar(p, vu, 400); await p.keyboard.press('Control+A'); await vu.pressSequentially('20000', { delay: 120 });
    await m().getByText('Itens da nota', { exact: true }).first().click({ force: true }); await pausa(p, 800);
    await tenta(m().getByText(/^Total: R\$/).first());
  });
  await p.screenshot({ path: `${SAIDA}/aula32b-itens.png` });
  await fala(10, async () => { const s = V(m().getByRole('button', { name: /Salvar e enviar ao painel/ })); if (SALVAR) { await clicar(p, s, 800); await pausa(p, 2500); } else await moverPara(p, s); });
  await fala(11, async () => { await pausa(p, 1500); await tenta(p.locator('tr').filter({ hasText: 'Armazém Geral Exemplo' }).getByText(/Armazém Geral Exemplo/).first()); await pausa(p, 1500); await tenta(p.getByText(/120\.000,00/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula32b-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula32b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
