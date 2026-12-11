// Aula 18: pulverização terrestre e aplicação aérea (layout novo, dock). Talhão 01 da Fazenda Boa Esperança:
// terrestre (herbicida pós-emergência V3, 100 ha, 05/11/2026, Herbicida Exemplo 480 a 2 L/ha) e aérea por drone
// (fungicida, Aviação Exemplo, Fungicida Exemplo em nome livre 0,5 L/ha, calda 20 L/ha, R$ 55/ha). Locução audio18/f1..f25.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [15.25, 1.65, 2.77, 2.37, 2.27, 13.21, 4.01, 10.27, 7.46, 12.11, 12.65, 2.82, 7.16, 2.77, 2.27, 4.65, 6.03, 11.42, 7.35, 4.01, 10.10, 9.03, 7.51, 2.48, 7.61];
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

  const S = i => m().locator('select').nth(i);
  const porTexto = async (sel, re, antes) => { let v = null; for (let k = 0; k < 10 && !v; k++) { v = await sel.evaluate((e, r) => { const o = [...e.options].find(o => o.text.includes(r)); return o ? o.value : null; }, re.source.replace(/\\/g, '')); if (!v) await pausa(p, 500); } if (!v) avisos.push('opções: ' + await sel.evaluate(e => [...e.options].map(o => o.text).join('/'))); await escolher(p, sel, { value: v }, antes); };
  const P = t => V(m().getByPlaceholder(t));
  const conf = async () => { await pausa(p, 500); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1200); };
  const gravar = async (nome) => { const s = V(m().getByRole('button', { name: nome })); if (SALVAR) { await clicar(p, s, 700); await conf(); } else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); } };
  const talhao = async () => { const t = V(m().locator('label').filter({ hasText: /Talhão 01/ })); await clicar(p, t, 500); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 12500); await moverPara(p, dock('Produção')); });
  await fala(2, async () => { await clicar(p, dock('Produção'), 500); });
  await fala(3, async () => { await clicar(p, dock(/Operações de Campo$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Pulverização Terrestre'), 1000); });
  await fala(5, async () => { await clicar(p, V(p.getByRole('button', { name: /Registrar Aplicação/ })), 900); });
  await fala(6, async () => { await escolher(p, S(0), { label: 'Fazenda Boa Esperança' }, 2500); await escolher(p, S(1), { label: 'Safra 2026/2027' }, 1500); await porTexto(S(2), /Boa Esperança/, 1500); });
  await fala(7, async () => { await pausa(p, 1200); await talhao(); });
  await fala(8, async () => { await escolher(p, S(3), { value: 'herbicida' }, 2500); await porTexto(S(4), /Pós-emergência/, 1200); await escolher(p, S(5), { label: 'V3' }, 500); });
  await fala(9, async () => { await digita(P('Ex: 500'), '100', 2000, 200); await digita(m().getByPlaceholder('dd/mm/aaaa').first(), '05112026', 800, 150); });
  await fala(10, async () => { await digita(P('Ex: 2000'), '2000', 5000, 180); await digita(P('Ex: 100'), '100', 800, 180); await digita(P('Ex: 25'), '5', 800, 180); });
  await fala(11, async () => { await moverPara(p, S(6)); await pausa(p, 2500); await porTexto(S(6), /Herbicida Exemplo 480/, 1500); await digita(P('0,000'), '2', 1500, 250); await pausa(p, 1500); });
  await p.screenshot({ path: `${SAIDA}/aula18-terr.png` });
  await fala(12, async () => { await gravar(/Registrar e baixar estoque/); });
  await fala(13, async () => { await pausa(p, 900); await tenta(p.getByText('Talhão 01')); await pausa(p, 2000); await clicar(p, dock('Produção'), 400); });
  await fala(14, async () => { await clicar(p, dock(/Operações de Campo$/), 500); });
  await fala(15, async () => { await clicar(p, dock('Aplicação Aérea'), 1000); });
  await fala(16, async () => { const fz = V(p.locator('select').filter({ has: p.locator('option', { hasText: 'Fazenda Boa Esperança' }) })); await escolher(p, fz, { label: 'Fazenda Boa Esperança' }, 1200); await clicar(p, V(p.getByRole('button', { name: /Nova Aplicação/ })), 900); });
  await fala(17, async () => { await tenta(m().getByText('Avião Agrícola')); await pausa(p, 2000); await clicar(p, V(m().getByText(/Drone \/ RPAS/)), 600); });
  await fala(18, async () => { await porTexto(S(0), /Boa Esperança/, 2500); const d = m().getByPlaceholder('dd/mm/aaaa').first(); await clicar(p, d, 800); await p.keyboard.press('Control+A'); await p.keyboard.press('Backspace'); await d.pressSequentially('10122026', { delay: 150 }); await escolher(p, S(1), { value: 'fungicida' }, 2500); });
  await fala(19, async () => { await digita(P(/AgroAves/), 'Aviação Exemplo', 2500, 80); await pausa(p, 600); await tenta(P(/DJI/)); await pausa(p, 800); await tenta(P(/piloto/)); });
  await fala(20, async () => { await pausa(p, 800); await clicar(p, V(m().getByText(/^Talhão 01 ·/)), 500); });
  await fala(21, async () => { await digita(P('Nome livre'), 'Fungicida Exemplo', 4500, 80); await digita(m().getByPlaceholder('0,00').first(), '0,5', 1500, 250); await pausa(p, 300); });
  await fala(22, async () => { await digita(P(/^\d+–\d+$/), '20', 3000, 200); await digita(P('Ex: 55,00'), '55', 1800, 200); });
  await fala(23, async () => { await tenta(m().getByText(/CONDIÇÕES METEOROLÓGICAS/i)); await pausa(p, 2500); await tenta(P('Número da ART')); await pausa(p, 1500); await tenta(P('Certificado da empresa')); });
  await p.screenshot({ path: `${SAIDA}/aula18-aerea.png` });
  await fala(24, async () => { await gravar(/^Registrar Aplicação$/); await pausa(p, 500); const df = await m().locator('input').evaluateAll(es => es.map(e => e.value).join('|')).catch(() => ''); if (!SALVAR) avisos.push('valores aérea: ' + df.slice(0, 200)); });
  await fala(25, async () => { await pausa(p, 1200); await tenta(p.getByText('Aviação Exemplo')); await pausa(p, 3000); await moverPara(p, dock('Produção')); });
  await p.screenshot({ path: `${SAIDA}/aula18-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula18-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
