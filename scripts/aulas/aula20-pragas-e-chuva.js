// Aula 20: pragas, doenças e chuva (layout novo, dock). Monitoramento: Talhão 01, Soja Safra 2026/2027 (Boa Esperança),
// praga, percevejo-marrom, nível médio, 15% de plantas, R3, ação "Reavaliar em 3 dias". Pluviometria: leitura manual de hoje,
// 07:00, Talhão 01, 25 mm, pluviômetro. A busca de clima (open-meteo) fica "carregando": a rede da gravação não alcança o serviço.
// Locução audio20/f1..f21 (f2 da Aula 16; f3 e f14 da Aula 19).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [15.64, 1.65, 2.27, 1.86, 8.05, 7.76, 8.58, 9.89, 8.77, 5.85, 10.48, 2.00, 5.98, 2.27, 1.72, 9.94, 2.08, 8.48, 7.51, 2.12, 8.02];
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  await p.route(/open-meteo/, () => new Promise(() => {}));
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
  const S = i => m().locator('select').nth(i);
  const P = t => V(m().getByPlaceholder(t));
  const conf = async () => { await pausa(p, 500); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1200); };
  const gravar = async (nome) => { const s = V(m().getByRole('button', { name: nome })); if (SALVAR) { await clicar(p, s, 700); await conf(); } else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 12500); await moverPara(p, dock('Produção')); });
  await fala(2, async () => { await clicar(p, dock('Produção'), 500); });
  await fala(3, async () => { await clicar(p, dock(/^Monitoramento$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Pragas & Doenças'), 500); await pausa(p, 1200); const e2 = p.getByRole('button', { name: 'Entendi' }); if (await e2.isVisible().catch(() => false)) await e2.dispatchEvent('click'); });
  await fala(5, async () => { await pausa(p, 800); await tenta(p.getByRole('button', { name: /Lista/ })); await pausa(p, 1000); await tenta(p.getByRole('button', { name: /Mapa/ })); await pausa(p, 1000); await tenta(p.getByRole('button', { name: /Relatório de Incidência/ })); await pausa(p, 1000); await clicar(p, V(p.getByRole('button', { name: /Novo Registro/ })), 800); });
  await fala(6, async () => { await escolher(p, S(0), { label: 'Talhão 01 (1200 ha)' }, 2500); const v = await S(1).evaluate(e => [...e.options].find(o => o.value.startsWith('51a53303')).value); await escolher(p, S(1), { value: v }, 2000); });
  await fala(7, async () => { await tenta(m().getByPlaceholder('dd/mm/aaaa')); await pausa(p, 2500); await clicar(p, V(m().getByRole('button', { name: /Praga/ })), 2500); });
  await fala(8, async () => { const v = await S(2).evaluate(e => [...e.options].find(o => o.text.startsWith('Percevejo-marrom')).value); await escolher(p, S(2), { value: v }, 2500); await clicar(p, V(m().getByRole('button', { name: /Médio/ })), 2500); });
  await fala(9, async () => { await digita(P('Ex: 15'), '15', 2500, 200); const ve = await S(3).evaluate(e => { const o = [...e.options].find(o => /^R3\b/.test(o.text.trim())); return o ? o.value : null; }); if (ve) await escolher(p, S(3), { value: ve }, 1500); else avisos.push('estágio: ' + await S(3).evaluate(e => [...e.options].map(o => o.text).join('/'))); });
  await fala(10, async () => { await tenta(m().getByRole('button', { name: /Capturar GPS/ })); await pausa(p, 1500); await tenta(m().getByText(/Clique para tirar foto/)); });
  await fala(11, async () => { await tenta(S(4)); await pausa(p, 3500); await digita(P(/Ex: Aplicar inseticida/), 'Reavaliar em 3 dias', 1500, 80); });
  await p.screenshot({ path: `${SAIDA}/aula20-pragas.png` });
  await fala(12, async () => { await gravar(/Salvar Registro/); });
  await fala(13, async () => { await pausa(p, 1500); await tenta(p.getByText(/Percevejo-marrom/)); await pausa(p, 1500); await clicar(p, dock('Produção'), 300); });
  await fala(14, async () => { await clicar(p, dock(/^Monitoramento$/), 500); });
  await fala(15, async () => { await clicar(p, dock('Pluviometria'), 300); });
  await fala(16, async () => { await pausa(p, 1500); await tenta(p.getByText(/Dados Climáticos/)); await pausa(p, 3500); await clicar(p, V(p.getByText(/Leituras Manuais/)), 1500); });
  await fala(17, async () => { await clicar(p, V(p.getByRole('button', { name: /Lançar Leitura/ })), 300); });
  await fala(18, async () => { await tenta(m().getByPlaceholder('dd/mm/aaaa')); await pausa(p, 1500); const h = V(m().locator('input[type=time]')); await clicar(p, h, 800); await h.fill('07:00'); await escolher(p, S(0), { label: 'Talhão 01' }, 1500); });
  await fala(19, async () => { await digita(P('Ex: 25.5'), '25', 1500, 220); await escolher(p, S(1), { value: 'pluviometro' }, 2000); });
  await p.screenshot({ path: `${SAIDA}/aula20-chuva.png` });
  await fala(20, async () => { await gravar(/Registrar Leitura/); });
  await fala(21, async () => { await pausa(p, 1500); await tenta(p.getByText(/25(,0)? ?mm/)); });
  await p.screenshot({ path: `${SAIDA}/aula20-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula20-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
