// Aula 26: devolução de compra (só registrar, sem SEFAZ), retornos e notas próprias (layout novo, dock).
// NF 1234 (Agro Insumos Exemplo) → Abrir → Ver Itens → Devolver → "Já emitida em outro sistema — só registrar", NF de devolução 51,
// CFOP 5201, 20 L de Herbicida Exemplo 480 → Registrar Devolução. Depois, tour por Retornos Recebidos e Notas Próprias (nada é criado).
// Locução audio26/f1..f15 (f2-f4 da Aula 24).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [12.87, 2.21, 2.03, 2.30, 11.37, 2.02, 1.33, 10.45, 9.38, 17.16, 2.64, 11.55, 10.32, 2.02, 15.39];
const PARTE = process.env.PARTE || 'A';
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => d.accept());
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const DF = () => V(p.getByText('Documentos Fiscais', { exact: true }));
  const dlg = t => V(t instanceof RegExp ? p.locator('dialog[open]').getByText(t) : p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  if (PARTE === 'B') { await p.goto('https://web.arato.agr.br/fiscal?aba=devolucao', { waitUntil: 'networkidle' }); await pausa(p, 2500); }
  const inicioUtil = (Date.now() - t0) / 1000;
  if (PARTE === 'A') {

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 10500); await moverPara(p, DF()); });
  await fala(2, async () => { await clicar(p, DF(), 500); });
  await fala(3, async () => { await clicar(p, dlg(/^Entradas$/), 500); });
  await fala(4, async () => { await clicar(p, dlg('Notas de Fornecedores'), 500); });
  await fala(5, async () => { await pausa(p, 2000); const r = V(p.locator('tbody tr').filter({ hasText: '1234' })); await tenta(r.getByText('1234').first()); await pausa(p, 3000); await clicar(p, r.getByRole('button', { name: 'Abrir' }), 800); for (let k = 0; k < 20 && /Carregando NF/.test(await m().innerText().catch(() => '')); k++) await pausa(p, 500); });
  await fala(6, async () => { await clicar(p, V(m().getByRole('button', { name: /Ver Itens/ })), 500); await pausa(p, 1500); });
  await fala(7, async () => { await clicar(p, V(m().getByRole('button', { name: /Devolver/ })), 300); });
  await fala(8, async () => { await pausa(p, 1200); await tenta(m().getByText(/Emitir a NF-e pelo Arato/)); await pausa(p, 3000); await clicar(p, V(m().getByText(/só registrar/)), 1000); });
  await fala(9, async () => { const inp = V(m().getByText(/^Nº da NF de devolução/)).locator('xpath=following::input[1]'); await clicar(p, inp, 1200); await inp.pressSequentially('51', { delay: 200 }); await tenta(m().getByPlaceholder('dd/mm/aaaa').first()); await pausa(p, 1500); await tenta(m().getByText(/^Vencimento da CR/)); });
  await fala(10, async () => { await tenta(m().locator('select').first()); await pausa(p, 5000); const q = V(m().getByPlaceholder('0,000')); await clicar(p, q, 2000); await q.pressSequentially('20', { delay: 250 }); await m().getByText(/^Itens selecionados/).first().click({ force: true }).catch(() => {}); await pausa(p, 1500); await tenta(m().getByText(/Total da devolução/)); });
  await p.screenshot({ path: `${SAIDA}/aula26-dev.png` });
  await fala(11, async () => { await clicar(p, V(m().getByRole('button', { name: /Registrar Devolução/ })), 500); await conf(); });
  await pausa(p, 3000);
  await p.screenshot({ path: `${SAIDA}/aula26-pos.png` });
  } else {
  await fala(12, async () => { await pausa(p, 800); const r = V(p.locator('tr').filter({ hasText: 'NF-e 51' })); await tenta(r.getByText('NF-e 51').first()); await pausa(p, 2000); await tenta(r.getByText(/R\$ 650,00/)); await pausa(p, 1500); await clicar(p, DF(), 400); await clicar(p, dlg(/^Entradas$/), 700); await clicar(p, dlg('Retornos Recebidos'), 700); });
  await fala(13, async () => { await pausa(p, 1500); await tenta(p.getByText(/NF de retorno recebidas/)); await pausa(p, 3000); await tenta(p.getByText(/Remessas aguardando retorno/)); await pausa(p, 2500); await tenta(p.getByText(/Máquinas e equipamentos/)); });
  await fala(14, async () => { await clicar(p, DF(), 300); await clicar(p, dlg(/^Entradas$/), 400); await clicar(p, dlg('Notas Próprias'), 400); });
  await fala(15, async () => { await pausa(p, 1500); await clicar(p, V(p.getByRole('button', { name: /Nova Nota Própria/ })), 800); await pausa(p, 1500); for (const t of [/Manual/, /XML/, /Chave de Acesso/]) { await tenta(m().getByRole('button', { name: t })); await pausa(p, 900); } await tenta(m().getByText(/movimenta estoque/)); await pausa(p, 3500); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 800); });
  }
  await p.screenshot({ path: `${SAIDA}/aula26${PARTE}-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula26${PARTE}-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
