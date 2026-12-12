// Aula 33: expedição de grãos. Comercial & Logística → Expedição → Expedição de Grãos → CTR-2026/006 (Trading Exemplo, fictícia)
// → + Nova Carga: rota Direto Comprador, motorista "Motorista Exemplo", peso bruto 47.000 kg, tara 17.000 kg (líquido 30.000 kg)
// → Registrar Carga. Transportadora e veículo ficam para a Aula 34. Locução audio33 (f2 da Aula 22). SALVAR=0 faz ensaio.
const { abrir, pausa, clicar, moverPara } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '7.99,2.85,1.83,1.96,8.96,1.62,7.24,8.07,13.53,2.12,10.74').split(',').map(Number);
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
  const CL = () => V(p.getByText('Comercial & Logística', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select,textarea').filter({ visible: true }).nth(i);
  const digita = async (loc, txt, antes = 400, delay = 110) => { await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Expedição'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Expedição de Grãos'), 400); });
  await fala(5, async () => { await pausa(p, 1000); await fecha(); await tenta(p.getByText('CCT-345CA5D8').first()); await pausa(p, 1200); await tenta(p.getByText(/^Saldo: 8\.475 sc a embarcar/).first()); await pausa(p, 1500); await clicar(p, V(p.getByText('CTR-2026/006')), 1500); });
  await fala(6, async () => { await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: '+ Nova Carga' })), 400); });
  await fala(7, async () => { await pausa(p, 800); await tenta(m().getByText('Transbordo s/ Documento')); await pausa(p, 1200); await tenta(m().getByText('Transbordo CFOP 5905')); await pausa(p, 1200); await clicar(p, V(m().getByText('Direto Comprador CFOP 6101')), 800); });
  await fala(8, async () => { await tenta(m().getByPlaceholder('dd/mm/aaaa')); await pausa(p, 1500); await tenta(m().getByPlaceholder('Armazém, CD...')); await pausa(p, 1500); await tenta(I(4)); await pausa(p, 1200); await tenta(I(5)); });
  await fala(9, async () => { await digita(V(m().getByPlaceholder('Nome do motorista')), 'Motorista Exemplo', 500, 70); await digita(I(7), '47000', 800, 150); await digita(I(8), '17000', 800, 150); await pausa(p, 800); await tenta(I(9)); });
  await p.screenshot({ path: `${SAIDA}/aula33-form.png` });
  await fala(10, async () => { const s = V(m().getByRole('button', { name: 'Registrar Carga' })); if (SALVAR) { await clicar(p, s, 500); await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); } await pausa(p, 1500); } else await moverPara(p, s); });
  await fala(11, async () => { await pausa(p, 1000); await tenta(p.getByText(/30\.000/).first()); await pausa(p, 2000); await tenta(p.getByText(/sc/).filter({ hasText: /10\.000/ }).first()); });
  await p.screenshot({ path: `${SAIDA}/aula33-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula33-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
