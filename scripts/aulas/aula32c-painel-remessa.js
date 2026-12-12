// Aula 32, parte C (fala final): Painel de Notas → aba Notas de Remessa, mostrando a remessa ao Armazém Geral Exemplo.
// A navegação acontece antes de inicioUtil e é cortada na montagem. Locução: audio32b/f11.
const { abrir, pausa, clicar, moverPara } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [9.01];
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const V = loc => loc.filter({ visible: true }).first();
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' }); await pausa(p, 2000);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  await V(p.getByText('Documentos Fiscais', { exact: true })).click(); await pausa(p, 700);
  await V(p.locator('dialog[open]').getByText('Painel de Notas', { exact: true })).click(); await pausa(p, 3000);
  await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await p.mouse.move(900, 600); await pausa(p, 800);
  const inicioUtil = (Date.now() - t0) / 1000;
  marcas.push({ i: 1, t: inicioUtil + 0.2 });
  await pausa(p, 600);
  await clicar(p, V(p.getByText(/^Notas de Remessa/)), 500); await pausa(p, 1800);
  const r = V(p.locator('tr').filter({ hasText: 'Armazém Geral Exemplo' }));
  await tenta(r.getByText(/Armazém Geral Exemplo/).first()); await pausa(p, 1500);
  await tenta(r.getByText(/5\.?905/).first()); await pausa(p, 1500);
  await tenta(r.getByText(/120\.000,00/).first()); await pausa(p, 2500);
  await p.screenshot({ path: `${SAIDA}/aula32c-final.png` });
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula32c-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos }));
})();
