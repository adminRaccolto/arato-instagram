// Aula 12: máquinas e combustível (layout novo, dock). Cria a máquina fictícia "Trator 01" (marca Exemplo, TX 200, 2022,
// FAZ-0001, 1.250 h) e a bomba "Tanque da Sede" (diesel S-10, 15.000 L, insumo Diesel S10), na Fazenda Boa Esperança.
// Locução audio12/f1..f26 (Lucilene). SALVAR=1 grava de verdade; sem isso, cancela (ensaio).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [10.35, 1.55, 2.30, 1.87, 8.44, 4.94, 5.85, 3.29, 9.42, 9.03, 10.14, 7.42, 7.72, 2.26, 6.48, 1.84, 1.98, 7.46, 4.35, 5.08, 4.10, 5.59, 6.23, 9.08, 2.32, 7.59];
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
  const C = r => V(m().getByText(r)).locator('xpath=following::input[1]');
  const salvar = async () => {
    const s = V(m().getByRole('button', { name: 'Salvar', exact: true }));
    if (SALVAR) { await clicar(p, s, 700); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1000); }
    else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); }
  };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 7000); await moverPara(p, dock('Cadastros')); });
  await fala(2, async () => { await clicar(p, dock('Cadastros'), 500); });
  await fala(3, async () => { await clicar(p, dock(/^Cadastros\s*—\s*Patrimônio$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Máquinas e Veículos'), 1000); });
  await fala(5, async () => { await pausa(p, 1000); await tenta(p.getByText('TR01', { exact: true })); await pausa(p, 2500); await clicar(p, V(p.getByRole('button', { name: /Nova Máquina/ })), 900); });
  await fala(6, async () => { await clicar(p, T(0), 1200); await clicar(p, V(p.getByText('Fazenda Boa Esperança', { exact: true })), 500); });
  await fala(7, async () => { await digita(I(0), 'Trator 01', 2800, 120); });
  await fala(8, async () => { await moverPara(p, I(1)); await pausa(p, 1200); await escolher(p, I(1), { value: 'trator' }, 400); });
  await fala(9, async () => { await digita(I(2), 'Exemplo', 2500, 90); await digita(I(3), 'TX 200', 300, 110); await digita(I(4), '2022', 300, 150); });
  await fala(10, async () => { await digita(I(5), 'FAZ-0001', 2800, 140); await pausa(p, 1200); await moverPara(p, I(6)); });
  await fala(11, async () => { await digita(I(7), '1250', 2500, 200); });
  await fala(12, async () => { await pausa(p, 500); await tenta(m().getByText(/Consome combustível/)); });
  await p.screenshot({ path: `${SAIDA}/aula12-maq.png` });
  await fala(13, async () => { await clicar(p, V(m().getByText('Aquisição / Financiamento')), 1500); await tenta(m().getByText(/^Proprietário \(para o IR\)/)); await pausa(p, 1200); await tenta(m().getByText(/^Valor de Aquisição/)); await pausa(p, 1200); await tenta(m().getByText(/^Status$/)); });
  await fala(14, salvar);
  await fala(15, async () => { await pausa(p, 900); await tenta(p.getByText('Trator 01', { exact: true })); await pausa(p, 2500); await clicar(p, dock('Cadastros'), 400); });
  await fala(16, async () => { await clicar(p, dock(/^Cadastros\s*—\s*Agrícola$/), 500); });
  await fala(17, async () => { await clicar(p, dock('Combustíveis & Bombas'), 1000); });
  await fala(18, async () => { await pausa(p, 1000); await tenta(p.getByText(/^Catálogo Combustíveis/)); await pausa(p, 2500); await clicar(p, V(p.getByRole('button', { name: /Nova Bomba/ })), 900); });
  await fala(19, async () => { await clicar(p, T(0), 1200); await clicar(p, V(p.getByText('Fazenda Boa Esperança', { exact: true })), 500); });
  await fala(20, async () => { await digita(I(0), 'Tanque da Sede', 1800, 100); });
  await fala(21, async () => { await moverPara(p, I(1)); await pausa(p, 1500); await escolher(p, I(1), { value: 'diesel_s10' }, 400); });
  await fala(22, async () => { await digita(I(2), '15000', 2500, 200); });
  await fala(23, async () => { await pausa(p, 400); await tenta(m().getByText(/^Controla estoque interno/)); });
  await fala(24, async () => { await clicar(p, T(1), 2500); await clicar(p, V(p.getByText('Diesel S10', { exact: true }).last()), 500); });
  await p.screenshot({ path: `${SAIDA}/aula12-bomba.png` });
  await fala(25, salvar);
  await fala(26, async () => { await pausa(p, 1000); await tenta(p.getByText('Tanque da Sede', { exact: true })); });
  await p.screenshot({ path: `${SAIDA}/aula12-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula12-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
