// Aula 07: pessoas e entidades (layout novo, dock). Cadastra o Banco do Brasil (CNPJ público 00.000.000/0001-91)
// pela busca na Receita, como fornecedor, subcategoria Instituição Financeira. Locução audio07/f1..f20 (Lucilene).
// SALVAR=1 salva de verdade; sem isso, cancela (ensaio). SESSAO = login salvo (fora do repo); SAIDA = pasta de saída.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [16.79, 2.74, 2.05, 2.04, 8.23, 7.64, 2.99, 7.97, 6.23, 4.43, 7.29, 9.81, 4.65, 9.97, 4.52, 6.82, 6.57, 5.63, 1.76, 17.89];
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

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 9000); await moverPara(p, p.getByText('Cadastros', { exact: true }).last()); });
  await fala(2, async () => { await pausa(p, 700); await clicar(p, p.getByText('Cadastros', { exact: true }).last(), 600); });
  await fala(3, async () => { await clicar(p, p.getByText(/^Cadastros\s*—\s*Entidades$/).last(), 600); });
  await fala(4, async () => { await clicar(p, p.getByText('Pessoas e Entidades', { exact: true }).last(), 1200); });
  await fala(5, async () => {
    await pausa(p, 900); await moverPara(p, p.locator('select').filter({ hasText: 'Todas as subcategorias' }).first()); await pausa(p, 2600);
    await moverPara(p, p.locator('select').filter({ hasText: 'PJ' }).first()); await pausa(p, 1500);
    await moverPara(p, p.locator('select').filter({ hasText: 'Fornecedor' }).first());
  });
  await fala(6, async () => { await pausa(p, 600); await moverPara(p, p.getByRole('button', { name: /Movimentos/ }).first()); });
  await fala(7, async () => { await pausa(p, 900); await clicar(p, p.getByRole('button', { name: /Nova Pessoa/ }).first(), 1200); });
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select,textarea').nth(i);
  await fala(8, async () => { await pausa(p, 2500); await moverPara(p, I(1)); await pausa(p, 2800); await escolher(p, I(1), { label: 'Pessoa Jurídica (CNPJ)' }, 400); });
  await fala(9, async () => { await clicar(p, I(2), 300); await I(2).pressSequentially('00000000000191', { delay: 120 }); });
  await fala(10, async () => { await pausa(p, 700); await clicar(p, m().getByRole('button', { name: 'Buscar', exact: true }), 300); });
  await fala(11, async () => {
    await pausa(p, 600); await moverPara(p, I(0)); await pausa(p, 1600);
    await moverPara(p, I(9)); await pausa(p, 1300); await moverPara(p, I(13)); await pausa(p, 1300); await moverPara(p, I(17));
  });
  await fala(12, async () => { await pausa(p, 500); await moverPara(p, m().getByText('Cliente comprador', { exact: true }).first()); await pausa(p, 3500); await moverPara(p, m().getByText('Fornecedor', { exact: true }).first()); });
  await fala(13, async () => { await clicar(p, I(5), 700); await clicar(p, I(6), 400); });
  await fala(14, async () => { await pausa(p, 1200); await moverPara(p, m().getByText(/Criar depósito de armazém vinculado/).first()); });
  await fala(15, async () => { await moverPara(p, I(8)); await pausa(p, 1100); await moverPara(p, I(10)); await pausa(p, 1100); await moverPara(p, I(11)); });
  await fala(16, async () => { await pausa(p, 300); await moverPara(p, m().getByText(/^tributação$/i).last()); await pausa(p, 1500); await moverPara(p, I(20)); await pausa(p, 1500); await moverPara(p, I(21)); });
  await fala(17, async () => { await pausa(p, 600); await moverPara(p, m().getByText(/^subcategorias$/i).last()); await pausa(p, 2600); await clicar(p, m().getByText('Instituição Financeira', { exact: true }).last(), 400); });
  await fala(18, async () => { await pausa(p, 1500); await moverPara(p, m().getByPlaceholder(/Adicionar subcategoria/)); await pausa(p, 1200); await moverPara(p, m().getByRole('button', { name: /Adicionar/ }).last()); });
  await p.screenshot({ path: `${SAIDA}/aula07-form.png` });
  await fala(19, async () => { const s = m().getByRole('button', { name: 'Salvar', exact: true }); if (SALVAR) await clicar(p, s, 600); else await moverPara(p, s); });
  await fala(20, async () => {
    if (SALVAR) { const c = p.getByRole('button', { name: 'Confirmar', exact: true }).last(); if (await c.isVisible().catch(() => false)) await clicar(p, c, 1200); }
    else await clicar(p, m().getByRole('button', { name: 'Cancelar', exact: true }), 800);
    await pausa(p, 1500); const l = p.getByText(/BANCO DO BRASIL/).first();
    if (await l.isVisible().catch(() => false)) await moverPara(p, l); await pausa(p, 4000);
    const f = p.locator('tr').filter({ hasText: /BANCO DO BRASIL/ }).getByText('Instituição Financeira').first(); if (await f.isVisible().catch(() => false)) await moverPara(p, f);
  });
  await p.screenshot({ path: `${SAIDA}/aula07-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula07-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
