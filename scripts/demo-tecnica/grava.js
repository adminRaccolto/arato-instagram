// Grava um bloco da demonstração no layout novo, sincronizado com a locução (cues.json).
// Uso: node grava.js <n> [teste]   → video em demo15/rec/bNN/, tempos em bNN.json
const { abrir, pausa, clicar, moverPara } = require('/home/user/arato-instagram/scripts/aulas/aula');
const fs = require('fs');
const N = +process.argv[2]; const TESTE = process.argv[3] === 'teste';
const D = __dirname; const SAIDA = `${D}/rec/b${String(N).padStart(2, '0')}`;
const cues = JSON.parse(fs.readFileSync(`${D}/cues.json`))[N];
const SELO = fs.readFileSync(`${D}/selo.js`, 'utf8');
const BASE = 'https://web.arato.agr.br';
const blocos = require('./blocos-acoes');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(TESTE ? null : SAIDA, `${D}/../demo/sessao.json`);
  const tCtx = Date.now();
  await ctx.addInitScript(SELO);
  await ctx.addInitScript(() => { try { localStorage.setItem('arato-layout-choice-v2:brunopalmares@arato.agr.br', 'operational'); } catch (e) {} });
  p.on('dialog', d => d.accept()); p.setDefaultTimeout(5000);
  const avisos = [];
  const h = {
    p,
    async fechar() { for (let k = 0; k < 3; k++) { const m = p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Olívia · suporte' }).last(); if (!(await m.isVisible().catch(() => false))) return; const a = m.getByRole('button', { name: /Entendi|Ok|Fechar|Ciente/i }).last(); if (await a.count()) await a.click(); else await p.keyboard.press('Escape'); await pausa(p, 600); } },
    async ir(u) { await p.goto(BASE + u, { waitUntil: 'networkidle' }).catch(() => {}); await pausa(p, 1500); await h.fechar(); },
    loc(x) { return typeof x === 'string' ? p.getByText(x, { exact: true }).first() : x; },
    async hover(x, depois = 400) { try { await moverPara(p, h.loc(x)); await pausa(p, depois); } catch (e) { avisos.push('hover ' + String(x).slice(0, 40)); } },
    async click(x, depois = 700) { try { await clicar(p, h.loc(x), depois); } catch (e) { avisos.push('click ' + String(x).slice(0, 40) + ' ' + e.message.split('\n')[0].slice(0, 80)); } },
    async menu(...path) { for (const x of path) { await h.click(p.getByText(x, { exact: true }).last(), 650); } await pausa(p, 900); await h.fechar(); },
    async rolar(dy, passos = 12) { for (let k = 0; k < passos; k++) { await p.mouse.wheel(0, dy / passos); await pausa(p, 40); } await pausa(p, 300); },
    async sel(loc, label) { try { await moverPara(p, loc); await loc.selectOption(typeof label === 'string' ? { label } : label); await pausa(p, 600); } catch (e) { avisos.push('sel ' + e.message.split('\n')[0].slice(0, 80)); } },
    async mover(x, y) { await p.mouse.move(x, y, { steps: 25 }); await pausa(p, 300); },
    pausa: ms => pausa(p, ms),
  };
  const B = blocos[N];
  await h.ir('/');
  if (B.setup) await B.setup(h);
  await pausa(p, 1200);
  const tIni = Date.now(); const t0 = (tIni - (p.__t0 || tIni)) ; // marca
  const marcas = [];
  for (const [k, acao] of B.passos) {
    const src = acao.toString(); const ant = /^async h => \{ (await h\.p\.keyboard\.press\('Escape'\); .{0,160})?await h\.menu\(/.test(src) ? 2.5 : 0;
    const alvo = tIni + Math.max(0, (cues.t[k] || 0) - ant) * 1000;
    const falta = alvo - Date.now(); if (falta > 0) await pausa(p, falta); else if (falta < -800) avisos.push(`frase ${k} atrasou ${(-falta / 1000).toFixed(1)} s`);
    marcas.push({ k, t: (Date.now() - tIni) / 1000 });
    try { await acao(h); } catch (e) { avisos.push(`frase ${k}: ${e.message.split('\n')[0].slice(0, 100)}`); }
    if (TESTE) await p.screenshot({ path: `${SAIDA}/teste-${String(k).padStart(2, '0')}.png` });
  }
  const fim = tIni + (cues.dur + (N === 14 ? 9 : 0.8)) * 1000; const r = fim - Date.now(); if (r > 0) await pausa(p, r);
  const video = p.video(); const tFim = Date.now();
  await ctx.close(); await b.close();
  const caminho = video ? await video.path() : null;
  fs.writeFileSync(`${SAIDA}.json`, JSON.stringify({ video: caminho, tCtx, tIni, tFim, marcas, avisos }, null, 1));
  console.log(JSON.stringify({ bloco: N, video: caminho, avisos }));
})();
