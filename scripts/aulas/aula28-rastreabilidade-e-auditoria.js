// Aula 28: rastreabilidade e auditoria do estoque (layout novo, dock). Só consulta, nada é gravado.
// Rastreabilidade do Item: Adubo MAP Exemplo (NF 823 → Barracão; consumo da adubação sem depósito, -240.000 kg em vermelho).
// Auditor Fiscal × Físico: Fazenda Boa Esperança (Atenção / Explicado). Entradas Fiscais por Produto: analítico (NF 823 e 1234,
// R$ 12.500,00). Locução audio28/f1..f17 (f2 = Aula 22 f2; f3, f9, f14 = Aula 22 f3).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [10.06, 2.77, 1.77, 2.36, 5.16, 12.88, 9.51, 4.37, 1.77, 2.90, 9.55, 16.02, 5.37, 1.77, 2.64, 8.44, 15.00];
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
  const dlg = t => V(t instanceof RegExp ? p.locator('dialog[open]').getByText(t) : p.locator('dialog[open]').getByText(t, { exact: true }));
  const CL = () => V(p.getByText('Comercial & Logística', { exact: true }));

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 8000); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 500); });
  await fala(3, async () => { await clicar(p, dlg(/^Relatórios$/), 400); });
  await fala(4, async () => { await clicar(p, dlg('Rastreabilidade do Item'), 400); });
  await fala(5, async () => { await pausa(p, 800); await clicar(p, V(p.getByText('Escolha o insumo')), 800); await p.keyboard.type('MAP', { delay: 120 }); await pausa(p, 700); await clicar(p, p.getByText(/^Adubo MAP Exemplo/).filter({ visible: true }).last(), 500); });
  await fala(6, async () => { await pausa(p, 1500); await tenta(p.getByText(/^NF — Agro Insumos Exemplo Ltda$/)); await pausa(p, 2500); await tenta(p.getByText(/^Saldo — Barracão/)); await pausa(p, 2500); await tenta(p.getByText(/^Consumo — Soja 26\/27 Boa Esperança$/)); });
  await fala(7, async () => { await p.mouse.move(960, 500, { steps: 15 }); for (let k = 0; k < 6; k++) { await p.mouse.wheel(0, 90); await pausa(p, 120); } await pausa(p, 900); const r = V(p.locator('tr').filter({ hasText: /^Sem depósito/ })); await tenta(r); await pausa(p, 1500); await tenta(r.getByText('-240.000').last()); });
  await p.screenshot({ path: `${SAIDA}/aula28-rastro.png` });
  await fala(8, async () => { await pausa(p, 1800); await clicar(p, CL(), 500); });
  await fala(9, async () => { await clicar(p, dlg(/^Relatórios$/), 400); });
  await fala(10, async () => { await clicar(p, dlg(/^Auditor Fiscal/), 400); });
  await fala(11, async () => { await pausa(p, 1500); await tenta(p.getByText(/^Fiscal$/).first()); await pausa(p, 1200); await tenta(p.getByText(/^Físico$/).first()); await escolher(p, V(p.locator('select').filter({ hasText: 'Fazenda Boa Esperança' })), { label: 'Fazenda Boa Esperança' }, 1200); });
  await fala(12, async () => { await pausa(p, 1500); await tenta(p.locator('tr').filter({ hasText: 'Herbicida Exemplo 480' }).getByText('Explicado')); await pausa(p, 4000); await tenta(p.locator('tr').filter({ hasText: 'Diesel S10 Exemplo' }).getByText('Atenção')); await pausa(p, 4500); await tenta(p.getByText(/^Não fecha/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula28-audit.png` });
  await fala(13, async () => { await pausa(p, 2500); await clicar(p, CL(), 500); });
  await fala(14, async () => { await clicar(p, dlg(/^Relatórios$/), 400); });
  await fala(15, async () => { await clicar(p, dlg('Entradas Fiscais por Produto'), 400); });
  await fala(16, async () => { await pausa(p, 1000); await tenta(p.getByPlaceholder('dd/mm/aaaa').first()); await pausa(p, 900); await tenta(p.locator('select').filter({ hasText: 'Todas do cliente' })); await escolher(p, V(p.locator('select').filter({ hasText: 'Analítico' })), { label: 'Analítico (nota a nota)' }, 1200); await clicar(p, V(p.getByRole('button', { name: /Gerar relatório/ })), 900); });
  await fala(17, async () => { await pausa(p, 1500); await tenta(p.getByText('823/1')); await pausa(p, 2500); await tenta(p.getByText('1234/1')); await pausa(p, 2500); await tenta(p.getByText('R$ 12.500,00').last()); await pausa(p, 2000); await tenta(p.getByRole('button', { name: /Excel/ })); });
  await p.screenshot({ path: `${SAIDA}/aula28-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula28-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
