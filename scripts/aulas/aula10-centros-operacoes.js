// Aula 10: centros de custo, operações gerenciais e plano de contas (layout novo, dock).
// Cria o centro de custo "9 · Lavoura Boa Esperança" (despesa); operações gerenciais e plano de contas só apresentados.
// Locução audio10/f1..f24 (Lucilene). SALVAR=1 grava de verdade; sem isso, cancela (ensaio).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [13.98, 1.59, 1.92, 1.85, 12.86, 4.27, 4.35, 5.50, 3.68, 10.10, 9.20, 12.06, 2.25, 7.64, 2.13, 2.18, 14.36, 10.19, 8.23, 4.06, 9.51, 4.69, 11.47, 10.48];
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

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 10000); await moverPara(p, dock('Cadastros')); });
  await fala(2, async () => { await clicar(p, dock('Cadastros'), 500); });
  await fala(3, async () => { await clicar(p, dock(/^Cadastros\s*—\s*Financeiro$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Centros de Custo'), 1000); });
  await fala(5, async () => {
    await pausa(p, 1500); await tenta(p.getByText('Agricultura', { exact: true })); await pausa(p, 1800);
    await tenta(p.getByText('Manutenção de Máquinas e Implementos', { exact: true })); await pausa(p, 1500);
    await tenta(p.getByText('Administrativo', { exact: true })); await pausa(p, 1800);
    await clicar(p, V(p.getByRole('button', { name: /^\+ ?Novo$/ })), 1000);
  });
  await fala(6, async () => { await clicar(p, T(0), 1200); await clicar(p, V(p.getByText('Fazenda Boa Esperança', { exact: true })), 500); });
  await fala(7, async () => { await digita(I(0), '9', 2000, 200); });
  await fala(8, async () => { await moverPara(p, I(1)); await pausa(p, 2500); await escolher(p, I(1), { value: 'despesa' }, 400); });
  await fala(9, async () => { await digita(I(2), 'Lavoura Boa Esperança', 1000, 80); });
  await fala(10, async () => { await pausa(p, 500); await moverPara(p, T(1)); });
  await fala(11, async () => { await pausa(p, 400); await tenta(m().getByText(/^Centro de Custo destinado a Manutenção de Máquinas/)); });
  await fala(12, async () => { await pausa(p, 1500); await moverPara(p, I(2)); });
  await p.screenshot({ path: `${SAIDA}/aula10-cc.png` });
  await fala(13, async () => {
    const s = V(m().getByRole('button', { name: 'Salvar', exact: true }));
    if (SALVAR) { await clicar(p, s, 700); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1000); }
    else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); }
  });
  await fala(14, async () => { await pausa(p, 800); await tenta(p.getByText('Lavoura Boa Esperança', { exact: true })); await pausa(p, 2500); await clicar(p, dock('Configurações'), 400); });
  await fala(15, async () => { await clicar(p, dock(/Sistema$/), 500); });
  await fala(16, async () => { await clicar(p, dock('Operações Gerenciais'), 1200); });
  await fala(17, async () => {
    await pausa(p, 1000); await tenta(p.getByText(/VENDA DE SOJA$/)); await pausa(p, 2500);
    await p.mouse.wheel(0, 900); await pausa(p, 2500); await p.mouse.wheel(0, -900); await pausa(p, 1500);
    await tenta(p.getByText(/PRODUÇÃO AGRÍCOLA$/));
  });
  await fala(18, async () => { await pausa(p, 500); await tenta(p.getByText(/^D → C/)); await pausa(p, 2500); await tenta(p.getByText('4.1.1', { exact: true })); });
  await fala(19, async () => { await tenta(p.getByText(/^Telas habilitadas/)); await pausa(p, 2500); await tenta(p.getByText('Ped.Venda', { exact: true })); });
  await fala(20, async () => { await clicar(p, V(p.getByRole('button', { name: 'Despesas', exact: true })), 1500); });
  await fala(21, async () => {
    await clicar(p, V(p.getByRole('button', { name: /Nova Operação/ })), 1500);
    await tenta(m().locator('select').first()); await pausa(p, 1500); await tenta(m().getByPlaceholder(/Compra de Defensivos/)); await pausa(p, 1200);
    await tenta(m().getByPlaceholder(/1\.01\.001/)); await pausa(p, 1200); await tenta(m().locator('input[type=checkbox]').first());
  });
  await fala(22, async () => {
    const x = V(p.getByRole('button', { name: 'Cancelar', exact: true })); if (await x.count()) await clicar(p, x, 700); else { await p.keyboard.press('Escape'); await pausa(p, 700); }
    await clicar(p, V(p.getByText(/→\s*Plano de Contas/)), 1200);
  });
  await fala(23, async () => { await pausa(p, 800); await tenta(p.getByText(/^Ativo\s*\d+$/)); await pausa(p, 2000); await tenta(p.getByText(/^Despesa\s*\d+$/)); await pausa(p, 2500); await tenta(p.locator('th').filter({ hasText: /^LCDPR$/ })); });
  await fala(24, async () => { await pausa(p, 1500); await tenta(p.getByText(/com LCDPR/)); });
  await p.screenshot({ path: `${SAIDA}/aula10-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula10-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
