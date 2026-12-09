// Card de ANÚNCIO (feed 4:5, 1080x1350) — modo venda, para patrocinar (pedido do Gino, 09/12/2026).
// Uso: node scripts/render-anuncio.js anuncios/X.json [saida.jpg]
// JSON: { layout: "rosto" | "bloco", rosto?: "fotos/...", ia?: true, cor?: "azul"|"mostarda"|"verde",
//         frase: "linha<br>linha *grifo*", tamanho?: px, sub: "...", cta?: "...", botao?: "...", rodape?: "..." }
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const W = 1080, H = 1350;
const u = f => `data:image/${f.endsWith('.png') ? 'png' : 'jpeg'};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`;
const fnt = f => `data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, 'marca/fontes', f)).toString('base64')}`;
const LB = u('marca/cores/branco/solido/logo_sem_fundo.png');
const N = '#0B2D50', M = '#E3A72F', G = '#1F7A4D';
const CORES = { azul: [N, M], mostarda: [M, N], verde: [G, M] };

function html(a) {
  const [fundo, grifo] = a.layout === 'bloco' ? CORES[a.cor || 'azul'] : ['#061628', M];
  const frase = a.frase.replace(/\*(.+?)\*/g, `<span style="color:${grifo}">$1</span>`);
  const css = `@font-face{font-family:Anton;src:url(${fnt('anton.woff2')})}@font-face{font-family:Mont;font-weight:800;src:url(${fnt('montserrat-800.woff2')})}@font-face{font-family:Mont;font-weight:900;src:url(${fnt('montserrat-900.woff2')})}
*{margin:0;padding:0;box-sizing:border-box}body{width:${W}px;height:${H}px;overflow:hidden;font-family:Inter;color:${a.layout === 'bloco' && a.cor === 'mostarda' ? N : '#fff'}}`;
  const fundoCss = a.layout === 'rosto'
    ? `background:#061628 url(${u(a.rosto)}) 50% ${a.pos || '18%'}/cover`
    : `background:${fundo}`;
  const grad = a.layout === 'rosto'
    ? `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,22,40,.25) 0%,rgba(6,22,40,0) 20%,rgba(6,22,40,0) 42%,rgba(6,22,40,.9) 58%,#061628 68%)"></div>` : '';
  return `<style>${css}body{${fundoCss}}</style>${grad}
<img src="${LB}" style="position:absolute;top:60px;left:64px;height:56px">
<div style="position:absolute;left:56px;right:56px;bottom:230px;display:flex;flex-direction:column;gap:34px">
  <div style="font-family:Anton;font-size:${a.tamanho || 118}px;line-height:1.03;text-transform:uppercase;letter-spacing:1px">${frase}</div>
  <div style="padding:0 8px;font-family:Mont;font-weight:800;font-size:36px;line-height:1.28">${a.sub}</div>
</div>
<div style="position:absolute;left:64px;right:64px;bottom:90px;display:flex;align-items:center;justify-content:space-between;gap:24px">
  <div style="font-family:Mont;font-weight:800;font-size:28px;line-height:1.25;opacity:.92">${a.cta || 'Veja o Arato com os<br>números da sua fazenda.'}</div>
  <div style="background:${a.layout === 'bloco' && a.cor === 'mostarda' ? N : M};color:${a.layout === 'bloco' && a.cor === 'mostarda' ? '#fff' : N};font-family:Mont;font-weight:900;font-size:32px;padding:24px 34px;border-radius:999px;white-space:nowrap">${a.botao || 'Chame no WhatsApp'}</div>
</div>
${a.rodape || a.ia ? `<div style="position:absolute;left:64px;right:64px;bottom:40px;font-size:20px;font-weight:600;opacity:.6">${[a.ia ? 'Imagem: avatar de IA do Gino' : '', a.rodape || ''].filter(Boolean).join(' · ')}</div>` : ''}`;
}

(async () => {
  const arq = process.argv[2], a = JSON.parse(fs.readFileSync(arq, 'utf8'));
  require('./foto-unica').checar(a, arq); // regra 08/12: não repetir imagem
  const out = process.argv[3] || arq.replace(/\.json$/, '.jpg');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"></head><body>${html(a)}</body></html>`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: out, type: 'jpeg', quality: 92 }); await b.close(); console.log(out);
})();
