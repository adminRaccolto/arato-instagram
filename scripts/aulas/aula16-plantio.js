// Aula 16: plantio (layout novo, dock). Plantio do Talhão 01 (Fazenda Boa Esperança, Soja 26/27 Boa Esperança,
// Semente de Soja Exemplo, Cultivar Exemplo, 60 kg/ha, 1.200 ha, 01/10/2026). O tratamento de sementes ficou para a Aula 16b
// (a gravação da ordem falha com erro de permissão do banco, 11/12/2026). Locução audio16p/f1..f13 (Lucilene).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [17.08, 1.65, 2.77, 1.20, 2.19, 13.98, 9.94, 7.03, 8.77, 12.36, 9.08, 2.82, 8.31];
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
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 14500); await moverPara(p, dock('Produção')); });
  await fala(2, async () => { await clicar(p, dock('Produção'), 500); });
  await fala(3, async () => { await clicar(p, dock(/Operações de Campo$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Plantio'), 800); });
  await fala(5, async () => { await clicar(p, V(p.getByRole('button', { name: /Registrar Plantio/ })), 900); });
  await fala(6, async () => {
    await escolher(p, S(0), { label: 'Fazenda Boa Esperança' }, 2500); await escolher(p, S(1), { label: 'Safra 2026/2027' }, 1000);
    await porTexto(S(2), /Boa Esperança/, 1800); await escolher(p, S(3), { label: 'Talhão 01' }, 500);
  });
  await fala(7, async () => { await moverPara(p, S(4)); await pausa(p, 3000); await escolher(p, S(4), { index: 1 }, 500); });
  await fala(8, async () => { await digita(P(/M 5947/), 'Cultivar Exemplo', 1500, 80); await digita(P('Ex: 55'), '6000', 1200, 200); });
  await fala(9, async () => { await digita(P('Ex: 150'), '1200', 1500, 200); await digita(m().getByPlaceholder('dd/mm/aaaa').first(), '01102026', 1200, 150); });
  await fala(10, async () => { await digita(m().getByPlaceholder('dd/mm/aaaa').nth(1), '15022027', 2500, 120); await digita(P(/65,0/), '62', 1200, 200); await digita(P(/130,00/), '11800', 1200, 150); });
  await fala(11, async () => { await pausa(p, 400); await tenta(m().getByText(/Ao salvar: baixa/)); });
  await p.screenshot({ path: `${SAIDA}/aula16-plantio.png` });
  await fala(12, async () => { await gravar(/Registrar e baixar estoque/); });
  await fala(13, async () => { await pausa(p, 1200); await tenta(p.getByText('Talhão 01')); await pausa(p, 3000); await moverPara(p, dock('Produção')); });
  await p.screenshot({ path: `${SAIDA}/aula16-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula16p-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
