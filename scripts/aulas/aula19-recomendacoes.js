// Aula 19: recomendações agronômicas (layout novo, dock). Recomendação de pulverização para o Talhão 01 (Soja 26/27 Boa Esperança,
// 20 a 25/11/2026, Agrônomo Exemplo, Herbicida Exemplo 480 a 2 L/ha, bico leque, vento máx 10 km/h, umidade mín 55%).
// Locução audio19/f1..f17 (Lucilene; falas 2 e 7 reaproveitadas da Aula 16).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [15.34, 1.65, 2.21, 2.39, 6.60, 4.32, 10.48, 7.51, 6.14, 1.47, 6.99, 1.47, 14.74, 1.47, 19.01, 2.44, 13.42];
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
  const prox = async () => { await clicar(p, V(m().getByRole('button', { name: /Próximo/ })), 1000); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 12500); await moverPara(p, dock('Produção')); });
  await fala(2, async () => { await clicar(p, dock('Produção'), 500); });
  await fala(3, async () => { await clicar(p, dock(/Monitoramento$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Recomendações Agronômicas'), 1000); });
  await fala(5, async () => { await pausa(p, 800); await tenta(p.getByText('Pendentes', { exact: true })); await pausa(p, 1500); await tenta(p.getByText('Concluídas', { exact: true })); await pausa(p, 1000); await clicar(p, V(p.getByRole('button', { name: /Nova Recomendação/ })), 900); });
  await fala(6, async () => { await pausa(p, 1500); await clicar(p, V(m().getByRole('button', { name: 'Pulverização', exact: true })), 500); });
  await fala(7, async () => { await escolher(p, S(0), { label: 'Safra 2026/2027' }, 2500); await porTexto(S(1), /Boa Esperança/, 600); });
  await fala(8, async () => { const d = m().getByPlaceholder('dd/mm/aaaa'); await digita(d.nth(1), '20112026', 2000, 150); await digita(d.nth(2), '25112026', 500, 150); });
  await fala(9, async () => { await digita(P('Nome do agrônomo'), 'Agrônomo Exemplo', 2500, 80); await pausa(p, 500); await tenta(P('Número do CREA')); });
  await fala(10, prox);
  await fala(11, async () => { await moverPara(p, S(0)); await pausa(p, 1500); await escolher(p, S(0), { label: 'Talhão 01 (1.200,0 ha)' }, 1200); await tenta(P('ha')); });
  await fala(12, prox);
  await fala(13, async () => { const ps = V(m().locator('select').filter({ has: p.locator('option', { hasText: 'Herbicida Exemplo 480' }) })); await moverPara(p, ps); await pausa(p, 2000); await escolher(p, ps, { label: 'Herbicida Exemplo 480' }, 1500); await digita(P('0,0'), '2', 1500, 250); await pausa(p, 1500); await tenta(P('Cap. tanque (L)')); await pausa(p, 1200); await tenta(P('Vazão (L/ha)')); });
  await fala(14, prox);
  await fala(15, async () => { await pausa(p, 2500); await escolher(p, S(0), { label: 'Leque' }, 3500); await digita(I(8), '10', 2500, 250); await digita(I(9), '55', 1500, 250); });
  await p.screenshot({ path: `${SAIDA}/aula19-cond.png` });
  await fala(16, async () => { await gravar(/Salvar Recomendação/); });
  await fala(17, async () => { await pausa(p, 1200); await tenta(p.getByText('Agrônomo: Agrônomo Exemplo')); await pausa(p, 3000); await tenta(p.getByRole('button', { name: /Modo Campo/ })); });
  await p.screenshot({ path: `${SAIDA}/aula19-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula19-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
