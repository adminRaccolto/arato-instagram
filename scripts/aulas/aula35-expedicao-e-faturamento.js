// Aula 35: expedição e faturamento pela Expedição de Grãos (dinâmica nova, substitui as Aulas 31 e 33 antigas).
// Parte A: Comercial & Logística → Expedição → Expedição de Grãos → Contratos a entregar → CTR-2026/006 (Trading Exemplo, fictícia)
// → + Nova carga: rota Direto ao comprador, Transportes Exemplo, EXE1A23, Motorista Exemplo; sem balança conectada,
// bruto 47.000 kg e tara 17.000 kg digitados (líquido 30.000 kg) → Salvar carga. SALVAR=0 faz ensaio.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '10.48,2.85,1.83,1.96,8.41,7.92,9.53,5.75,12.46,13.22,6.58,6.64').split(',').map(Number);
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
  const centro = async loc => { await loc.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' })).catch(() => {}); await pausa(p, 300); };
  const tenta = async loc => { if (await V(loc).count()) { await centro(V(loc)); await moverPara(p, V(loc)); } else avisos.push('não achei ' + loc); };
  const CL = () => V(p.getByText('Comercial & Logística', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 120) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 700) => { await centro(loc); await escolher(p, loc, v, d); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Expedição'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Expedição de Grãos'), 400); });
  await fala(5, async () => { await pausa(p, 1000); await fecha(); await tenta(p.getByText('Aguardando NF', { exact: true })); await pausa(p, 1000); await tenta(p.getByText('Em trânsito', { exact: true }).first()); await pausa(p, 1000); await clicar(p, V(p.getByText(/^Contratos a entregar/)), 1000); });
  const linha = () => V(p.locator('tr').filter({ hasText: 'CTR-2026/006' }));
  await fala(6, async () => { await pausa(p, 800); await tenta(p.getByText(/^Contratado/).first()); await pausa(p, 900); await tenta(p.getByText(/^Saldo \(sc\)/).first()); await pausa(p, 900); await tenta(linha().getByText('Trading Exemplo S.A.')); await pausa(p, 800); await clicar(p, linha().getByRole('button', { name: /Nova carga/ }), 600); });
  await fala(7, async () => { await pausa(p, 800); await tenta(m().getByText(/^Preço:/).first()); await pausa(p, 1200); await tenta(m().getByText(/^Saldo a entregar/).first()); await pausa(p, 1200); await sel(S('Direto ao comprador'), { label: 'Direto ao comprador (NF de venda)' }, 1200); });
  await fala(8, async () => { await sel(S('própria / não informada'), { label: 'Transportes Exemplo Ltda' }, 700); await sel(S('digitar a placa'), { label: 'EXE1A23' }, 700); await sel(S('não informado'), { label: 'Motorista Exemplo' }, 700); });
  await fala(9, async () => { await tenta(m().getByText('Conectar', { exact: true })); await pausa(p, 1000); await tenta(m().getByText('↓ Capturar Peso Bruto')); await pausa(p, 1000); await tenta(m().getByText('↓ Capturar Tara')); await pausa(p, 800);
    const pl = V(m().getByPlaceholder('ABC-1D23')); if (!(await pl.inputValue())) await digita(pl, 'EXE1A23', 300, 90);
    await digita(V(m().getByPlaceholder('43800')), '47000', 500, 140); await digita(V(m().getByPlaceholder('17200')), '17000', 500, 140); });
  await fala(10, async () => { await tenta(m().getByText('Classificação do Grão')); await pausa(p, 1500); await tenta(m().getByText('Umidade (%)')); await pausa(p, 1200); await tenta(m().getByText(/^Avariados/)); await pausa(p, 1500); await tenta(m().getByText('Peso Classificado').first()); await pausa(p, 1500); await tenta(m().getByText('500 sc').first()); });
  await p.screenshot({ path: `${SAIDA}/aula35a-form.png` });
  await fala(11, async () => { await tenta(m().getByText('Peso no destino', { exact: true })); await pausa(p, 2500); const s = V(m().getByRole('button', { name: 'Salvar carga' })); await centro(s); if (SALVAR) { await clicar(p, s, 400); await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); } await pausa(p, 1500); } else await moverPara(p, s); });
  await fala(12, async () => { await pausa(p, 1000); await V(p.getByText(/^Cargas \(/)).click().catch(() => {}); await pausa(p, 800); await tenta(p.getByText('Carregada', { exact: true }).last()); await pausa(p, 1500); await tenta(V(p.locator('tbody').getByRole('button', { name: /Emitir NF-e/ }))); });
  await p.screenshot({ path: `${SAIDA}/aula35a-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula35a-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
