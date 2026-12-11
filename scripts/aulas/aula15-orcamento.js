// Aula 15: planejamento de safra e orçamento (layout novo, dock). Cria o "Orçamento Soja 26/27" do ciclo Soja 26/27
// Boa Esperança (2.400 ha, 62 sc/ha, R$ 118/sc) com 3 itens de exemplo (semente, herbicidas, arrendamento).
// Locução audio15/f1..f24 (Lucilene). SALVAR=1 grava de verdade; sem isso, cancela no cabeçalho (ensaio, sem itens).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [16.70, 1.63, 2.27, 2.08, 6.31, 7.46, 4.22, 6.14, 7.64, 13.98, 2.07, 5.16, 3.84, 4.40, 8.74, 2.18, 8.74, 7.08, 7.42, 2.72, 5.63, 10.14, 8.82, 8.18];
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

  const S = i => p.locator('select').filter({ visible: true }).nth(i);
  const limpa = async (loc, txt, antes = 500, delay = 120) => { await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await p.keyboard.press('Backspace'); await loc.pressSequentially(txt, { delay }); };
  const conf = async () => { const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); await pausa(p, 500); if (await c.count()) await clicar(p, c, 1200); };
  const add = async () => { await clicar(p, V(m().getByRole('button', { name: 'Adicionar Item' })), 600); await conf(); };
  const novoItem = async () => { await clicar(p, V(p.getByRole('button', { name: '+ Item' })), 1000); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 13000); await moverPara(p, dock('Produção')); });
  await fala(2, async () => { await clicar(p, dock('Produção'), 500); });
  await fala(3, async () => { await clicar(p, dock(/Planejamento$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Planejamento de Safra'), 1500); });
  await fala(5, async () => { await escolher(p, S(0), { label: 'Safra 2026/2027' }, 800); });
  await fala(6, async () => { await pausa(p, 600); await escolher(p, S(1), { label: 'Soja 26/27 Boa Esperança' }, 1200); });
  await fala(7, async () => { await pausa(p, 800); await tenta(p.getByText('Nenhum orçamento para este ciclo')); await pausa(p, 1200); await clicar(p, V(p.getByRole('button', { name: 'Criar Orçamento' })), 900); });
  await fala(8, async () => { await limpa(I(0), 'Orçamento Soja 26/27', 1200, 80); });
  await fala(9, async () => { await digita(I(1), '240000', 3500, 200); });
  await fala(10, async () => { await digita(I(2), '62', 1500, 200); await digita(I(3), '11800', 1500, 200); await pausa(p, 2500); await tenta(m().getByText(/Receita esperada/)); });
  await p.screenshot({ path: `${SAIDA}/aula15-cab.png` });
  await fala(11, async () => { const c = V(m().getByRole('button', { name: 'Criar Orçamento' })); if (SALVAR) { await clicar(p, c, 600); await conf(); } else { await moverPara(p, c); await clicar(p, V(m().getByRole('button', { name: 'Cancelar' })), 500); } });
  if (SALVAR) {
    await fala(12, async () => { await pausa(p, 2500); await novoItem(); });
    await fala(13, async () => { await escolher(p, I(0), { value: 'sementes' }, 400); });
    await fala(14, async () => { await digita(I(2), 'Semente de soja tratada', 800, 70); });
    await fala(15, async () => { await digita(I(3), '144000', 2000, 150); await escolher(p, I(4), { value: 'kg' }, 300); await digita(I(5), '600', 1000, 200); });
    await fala(16, add);
    await fala(17, async () => { await pausa(p, 800); await novoItem(); await escolher(p, I(0), { value: 'defensivos' }, 600); await digita(I(2), 'Programa de herbicidas', 600, 70); });
    await fala(18, async () => { await digita(I(3), '2400', 300, 150); await escolher(p, I(4), { value: 'ha' }, 300); await digita(I(5), '40000', 600, 150); await add(); });
    await fala(19, async () => { await pausa(p, 500); await novoItem(); await escolher(p, I(0), { value: 'arrendamento' }, 400); await digita(I(2), 'Arrendamento José Antônio Ribeiro', 300, 50); await digita(I(3), '6000', 200, 120); await escolher(p, I(4), { value: 'sc' }, 200); await digita(I(5), '11800', 300, 120); });
    await p.screenshot({ path: `${SAIDA}/aula15-item.png` });
    await fala(20, add);
    await fala(21, async () => { await pausa(p, 800); await tenta(p.getByText('TOTAL GERAL', { exact: true })); await pausa(p, 2000); await tenta(p.getByText(/^Custo por hectare/)); });
    await fala(22, async () => { await tenta(p.getByText('Margem Líquida', { exact: true })); await pausa(p, 2500); await tenta(p.getByText('Deduções Fiscais', { exact: true })); await pausa(p, 2500); await tenta(p.getByText('Ponto de Equilíbrio', { exact: true })); });
    await p.screenshot({ path: `${SAIDA}/aula15-orc.png` });
    await fala(23, async () => { await clicar(p, V(p.getByRole('button', { name: 'Planejado × Realizado' })), 1500); });
    await fala(24, async () => { await pausa(p, 2500); await moverPara(p, dock('Produção')); });
  }
  await p.screenshot({ path: `${SAIDA}/aula15-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula15-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
