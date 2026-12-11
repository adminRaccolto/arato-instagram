// Aula 21: colheita e romaneio (layout novo, dock). PARTE=A cria a colheita do Talhão 01 (Soja 26/27 Boa Esperança,
// Cultivar Exemplo, 1.200 ha, 15/02/2027, Silo Boa Esperança). PARTE=B lança o romaneio de exemplo (ticket 0001, placa EXE1A23,
// 45.000 kg bruto, 15.000 kg tara = 500 sc) e mostra Finalizar (sem clicar) e a lista de romaneios. Locução audio21/f1..f16.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [15.42, 1.65, 1.86, 1.99, 1.75, 13.98, 15.30, 8.48, 1.98, 7.03, 10.69, 15.13, 12.52, 4.43, 8.65, 5.93, 11.85];
const PARTE = process.env.PARTE || 'A';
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
  if (PARTE === 'B' || PARTE === 'C') { await p.goto('https://web.arato.agr.br/lavoura/colheita', { waitUntil: 'networkidle' }); await pausa(p, 2500); }
  const inicioUtil = (Date.now() - t0) / 1000;

  const S = i => m().locator('select').nth(i);
  const porTexto = async (sel, re, antes) => { let v = null; for (let k = 0; k < 10 && !v; k++) { v = await sel.evaluate((e, r) => { const o = [...e.options].find(o => o.text.includes(r)); return o ? o.value : null; }, re.source.replace(/\\/g, '')); if (!v) await pausa(p, 500); } if (!v) avisos.push('opções: ' + await sel.evaluate(e => [...e.options].map(o => o.text).join('/'))); await escolher(p, sel, { value: v }, antes); };
  const P = t => V(m().getByPlaceholder(t));
  const conf = async () => { await pausa(p, 500); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1200); };
  const gravar = async (nome) => { const s = V(m().getByRole('button', { name: nome })); if (SALVAR) { await clicar(p, s, 700); await conf(); } else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); } };
  const card = () => V(p.locator('div').filter({ hasText: /Soja 26\/27 Boa Esperança.*Talhão 01/ }).filter({ has: p.getByRole('button', { name: /\+ (1º )?Romaneio/ }) }).last());
  if (PARTE === 'A') {
    await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 12500); await moverPara(p, dock('Produção')); });
    await fala(2, async () => { await clicar(p, dock('Produção'), 500); });
    await fala(3, async () => { await clicar(p, dock(/^Colheita$/), 500); });
    await fala(4, async () => { await clicar(p, V(p.getByText('Colheita', { exact: true }).last()), 1200); });
    await fala(5, async () => { await clicar(p, V(p.getByRole('button', { name: /Nova Colheita/ })), 900); });
    await fala(6, async () => { await escolher(p, S(0), { label: 'Fazenda Boa Esperança' }, 2500); await escolher(p, S(1), { label: 'Safra 2026/2027' }, 1000); await porTexto(S(2), /Boa Esperança/, 1800); await escolher(p, S(3), { label: 'Talhão 01' }, 500); });
    await fala(7, async () => { await moverPara(p, S(4)); await pausa(p, 2500); const v = await S(4).evaluate(e => { const g = [...e.querySelectorAll('optgroup')].find(g => /Produtos cadastrados/.test(g.label)); const o = g && [...g.children].find(o => o.text === 'Soja'); return o ? o.value : null; }); await escolher(p, S(4), { value: v }, 1200); await digita(P('Ex: TMG 7063'), 'Cultivar Exemplo', 1200, 80); await digita(m().getByPlaceholder('0,00').first(), '120000', 2500, 200); });
    await fala(8, async () => { const d = m().getByPlaceholder('dd/mm/aaaa').first(); await clicar(p, d, 1000); await p.keyboard.press('Control+A'); await p.keyboard.press('Backspace'); await d.pressSequentially('15022027', { delay: 150 }); const ar = V(m().locator('select').filter({ hasText: 'Selecione o armazém' })); await moverPara(p, ar); await porTexto(ar, /Silo Boa Esperança/, 600); });
    await p.screenshot({ path: `${SAIDA}/aula21-colh.png` });
    await fala(9, async () => { await gravar(/^Criar Colheita$/); });
    await pausa(p, 2500);
  } else if (PARTE === 'C') {
    await fala(17, async () => { await pausa(p, 1500); await clicar(p, V(p.getByText(/Romaneio de Entrada$/)), 2500); await tenta(p.getByText('EXE1A23')); await pausa(p, 2500); await tenta(p.getByText(/Confirmado/)); });
    await p.screenshot({ path: `${SAIDA}/aula21-finalC.png` }); await pausa(p, 1500);
  } else {
    await fala(10, async () => { await pausa(p, 1000); await tenta(p.getByText(/Aguardando pesagem/)); await pausa(p, 2500); await clicar(p, card().getByRole('button', { name: /\+ (1º )?Romaneio/ }).first(), 1000); });
    await fala(11, async () => { await digita(P('001'), '0001', 2500, 150); await digita(P('ABC1D234'), 'EXE1A23', 500, 120); await digita(P('Nome do motorista'), 'Motorista Exemplo', 500, 70); const d = m().getByPlaceholder('dd/mm/aaaa').first(); await clicar(p, d, 300); await p.keyboard.press('Control+A'); await p.keyboard.press('Backspace'); await d.pressSequentially('15022027', { delay: 120 }); });
    await fala(12, async () => { await digita(P('Ex: 45000'), '45000', 2000, 180); await digita(P('Ex: 14000'), '15000', 1200, 180); await pausa(p, 2500); await tenta(m().getByText(/500(,0+)? sc/)); });
    await fala(13, async () => { await pausa(p, 800); await tenta(m().getByText('Classificação do Grão', { exact: true })); await pausa(p, 2500); await tenta(m().getByText(/^Umidade/)); await pausa(p, 2500); await tenta(m().getByText(/^Avariados/)); await pausa(p, 2500); await tenta(m().getByText(/^Apuração/)); });
    await p.screenshot({ path: `${SAIDA}/aula21-rom.png` });
    await fala(14, async () => { const dp = V(m().locator('select').filter({ hasText: 'Silo Boa Esperança' })); await moverPara(p, dp); await porTexto(dp, /Silo Boa Esperança/, 1500); await gravar(/Confirmar Entrada no Estoque/); });
    await fala(15, async () => { await pausa(p, 1500); await tenta(card().getByText(/sc/)); await pausa(p, 2500); await tenta(card().getByRole('button', { name: /\+ Romaneio/ })); });
    await fala(16, async () => { await pausa(p, 800); await tenta(card().getByRole('button', { name: 'Finalizar' })); });
    await fala(17, async () => { await pausa(p, 600); await clicar(p, V(p.locator('button', { hasText: 'Romaneio de Entrada' })), 2000); await tenta(p.getByText('EXE1A23')); });
    await p.screenshot({ path: `${SAIDA}/aula21-final.png` });
    await pausa(p, 2000);
  }
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula21${PARTE}-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
