// Aula 35, parte B: na Expedição de Grãos, carga ROM-0001 (CTR-2026/006, 30.000 kg) → "Emitir NF-e" → abas da nota já preenchida
// → "Salvar e enviar ao painel". NÃO clica em "Emitir agora" (nada vai à SEFAZ). A navegação até a lista de cargas
// acontece antes de inicioUtil e é cortada. Locução audio35b.
const { abrir, pausa, clicar, moverPara } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '4.62,8.75,4.62,11.23,4.96,7.31,9.17').split(',').map(Number);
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
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const aba = t => V(m().getByText(t, { exact: true }));
  const sv = s => V(m().locator('select').filter({ hasText: s }));

  await p.goto('https://web.arato.agr.br/expedicao', { waitUntil: 'networkidle' }); await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  await V(p.getByText(/^Cargas \(/)).click().catch(() => {}); await pausa(p, 1000); await p.mouse.move(900, 600); await pausa(p, 600);
  const inicioUtil = (Date.now() - t0) / 1000;
  const linha = () => V(p.locator('tr').filter({ hasText: 'ROM-0001' }));

  await fala(1, async () => { await tenta(linha().getByText('ROM-0001')); await pausa(p, 800); await clicar(p, linha().getByRole('button', { name: /Emitir NF-e/ }), 800); });
  await fala(2, async () => { await pausa(p, 2000); await clicar(p, aba('Emitente'), 300); await pausa(p, 600); await tenta(m().getByText('98.765.432/0001-98')); await pausa(p, 1200); await tenta(sv('13123456780')); await pausa(p, 1200); await tenta(sv('Safra 2026/2027')); });
  await fala(3, async () => { await clicar(p, aba('Destinatário'), 300); await pausa(p, 900); await tenta(m().getByPlaceholder('Nome ou razão social')); await pausa(p, 1000); await tenta(m().getByPlaceholder('00.000.000/0001-00')); });
  await fala(4, async () => { await clicar(p, aba('Itens e tributos'), 300); await pausa(p, 1200); await tenta(sv('Venda de Produção')); await pausa(p, 1800); await tenta(m().locator('input[value="5.101"]')); await pausa(p, 1800); await tenta(m().locator('input[value="30000"]')); await pausa(p, 1800); await tenta(m().getByText(/^Total: R\$/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula35b-itens.png` });
  await fala(5, async () => { await clicar(p, aba('Transporte'), 300); await pausa(p, 900); await tenta(m().getByPlaceholder('ABC1234')); await pausa(p, 1200); await tenta(m().locator('input[value="47.000,00"]')); });
  await fala(6, async () => { const s = V(m().getByRole('button', { name: /Salvar e enviar ao painel/ })); if (SALVAR) { await clicar(p, s, 1200); await pausa(p, 2500); } else await moverPara(p, s); });
  await fala(7, async () => { await pausa(p, 1500); await p.screenshot({ path: `${SAIDA}/aula35b-apos.png` }); });
  await p.screenshot({ path: `${SAIDA}/aula35b-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula35b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000, url: p.url() }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
