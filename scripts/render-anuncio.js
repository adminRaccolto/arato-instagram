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

// layout "tela": título no topo + cartão que imita uma tela do Arato (a.tela = {titulo, total, linhas:[[rótulo, valor, detalhe, cor?]], alerta})
// sempre com o selo "Tela ilustrativa · valores de exemplo" (Cartilha: número ilustrativo é rotulado).
function tela(t) {
  const linhas = t.linhas.map(([r, v, d, c]) => `<div style="display:flex;align-items:center;gap:22px;padding:22px 0;border-top:2px solid #E6ECF3">
    <div style="width:14px;height:58px;border-radius:7px;background:${c || '#1A4870'}"></div>
    <div style="flex:1"><div style="font-size:30px;font-weight:800;color:#0B2D50">${r}</div><div style="font-size:23px;font-weight:600;color:#5B6B7F;margin-top:4px">${d || ''}</div></div>
    <div style="font-size:32px;font-weight:900;color:#0B2D50;white-space:nowrap">${v}</div></div>`).join('');
  return `<div style="position:absolute;left:70px;right:70px;top:${t.top || 400}px;background:#fff;border-radius:34px;box-shadow:0 40px 90px rgba(0,0,0,.45);transform:rotate(-1.5deg);overflow:hidden;font-family:Inter">
  <div style="background:#1A4870;color:#fff;padding:26px 36px;display:flex;justify-content:space-between;align-items:center"><span style="font-size:28px;font-weight:800">${t.titulo}</span><img src="${LB}" style="height:34px"></div>
  <div style="padding:26px 36px 18px"><div style="font-size:24px;font-weight:700;color:#5B6B7F">${t.rotuloTotal || 'Total'}</div><div style="font-family:Anton;font-size:84px;color:#0B2D50;line-height:1.1">${t.total}</div>${linhas}
  ${t.alerta ? `<div style="margin-top:8px;background:#FBF3E0;border-radius:18px;padding:18px 22px;font-size:25px;font-weight:800;color:#8A5A00">🔔 ${t.alerta}</div>` : ''}</div>
  <div style="position:absolute;top:96px;right:24px;background:#C0392B;color:#fff;font-size:18px;font-weight:800;padding:6px 14px;border-radius:8px;transform:rotate(3deg)">EXEMPLO</div></div>`;
}


// layout "aparelho": telas REAIS do Arato (conta demo) num notebook + celular desenhados em CSS.
// a.notebook = {img, x, y, w} (recorte em px da captura 2880x1800); a.celular = {img, y} (captura 1170x2532); a.fundo? foto opcional
function recorte(img, x, y, w, h, outW, larg) { // recorte via background (escala = outW/w)
  const k = outW / w;
  return `width:${outW}px;height:${Math.round(h * k)}px;background:#fff url(${u(img)}) -${Math.round(x * k)}px -${Math.round(y * k)}px/${Math.round((larg || (img.includes('celular') ? 1170 : 2880)) * k)}px auto no-repeat`;
}
function aparelho(a) {
  const n = a.notebook, c = a.celular;
  const frase = a.frase.replace(/\*(.+?)\*/g, `<span style="color:${M}">$1</span>`);
  return `<style>@font-face{font-family:Anton;src:url(${fnt('anton.woff2')})}@font-face{font-family:Mont;font-weight:800;src:url(${fnt('montserrat-800.woff2')})}@font-face{font-family:Mont;font-weight:900;src:url(${fnt('montserrat-900.woff2')})}
*{margin:0;padding:0;box-sizing:border-box}body{width:${W}px;height:${H}px;overflow:hidden;font-family:Inter;color:#fff;background:${a.fundo ? `#061628 url(${u(a.fundo)}) center/cover` : 'radial-gradient(110% 70% at 70% 45%,#1E5A8A 0%,#0B2D50 50%,#061628 100%)'}}</style>
<div style="position:absolute;top:56px;left:64px;right:64px;display:flex;justify-content:space-between;align-items:center">
  <img src="${LB}" style="height:50px"><div style="border:2px solid rgba(255,255,255,.5);border-radius:999px;padding:10px 22px;font-family:Mont;font-weight:800;font-size:22px">${a.tag || 'Sistema de gestão para fazendas de grãos'}</div></div>
<div style="position:absolute;top:150px;left:60px;right:60px;font-family:Anton;font-size:${a.tamanho || 100}px;line-height:1.02;text-transform:uppercase">${frase}</div>
<!-- notebook -->
<div style="position:absolute;left:40px;top:${a.topo || 470}px">
  <div style="background:#1b1f24;border-radius:22px 22px 0 0;padding:18px 18px 22px;box-shadow:0 30px 80px rgba(0,0,0,.55)"><div style="${recorte(n.img, n.x, n.y, n.w, n.w * 0.625, 760, n.larg)};border-radius:4px"></div></div>
  <div style="width:880px;margin-left:-42px;height:26px;background:linear-gradient(#cfd5dc,#8d96a0);border-radius:0 0 28px 28px"></div></div>
<!-- celular -->
<div style="position:absolute;right:46px;top:${(a.topo || 470) + 70}px;background:#111;border-radius:46px;padding:14px;box-shadow:0 30px 70px rgba(0,0,0,.6);transform:rotate(3deg)">
  <div style="${recorte(c.img, c.x || 0, c.y, c.w || 1170, (c.w || 1170) * (c.ratio || 2.05), c.tela || 250, c.larg)};border-radius:34px"></div></div>
<div style="position:absolute;left:64px;right:64px;bottom:150px;font-family:Mont;font-weight:800;font-size:34px;line-height:1.28">${a.sub}</div>
<div style="position:absolute;left:64px;right:64px;bottom:62px;display:flex;align-items:center;justify-content:space-between;gap:24px">
  <div style="font-family:Mont;font-weight:800;font-size:26px;line-height:1.25;opacity:.92">${a.cta || 'Veja o Arato com os<br>números da sua fazenda.'}</div>
  <div style="background:${M};color:${N};font-family:Mont;font-weight:900;font-size:32px;padding:22px 34px;border-radius:999px;white-space:nowrap">${a.botao || 'Veja a demonstração'}</div></div>
<div style="position:absolute;left:64px;bottom:22px;font-size:18px;font-weight:600;opacity:.55">${a.rodape || 'Telas reais do Arato · conta de demonstração, dados fictícios'}</div>`;
}

function html(a) {
  if (a.layout === 'aparelho') return aparelho(a);
  if (a.layout === 'tela') {
    const frase = a.frase.replace(/\*(.+?)\*/g, `<span style="color:${M}">$1</span>`);
    return `<style>@font-face{font-family:Anton;src:url(${fnt('anton.woff2')})}@font-face{font-family:Mont;font-weight:800;src:url(${fnt('montserrat-800.woff2')})}@font-face{font-family:Mont;font-weight:900;src:url(${fnt('montserrat-900.woff2')})}
*{margin:0;padding:0;box-sizing:border-box}body{width:${W}px;height:${H}px;overflow:hidden;font-family:Inter;color:#fff;background:radial-gradient(120% 80% at 80% 10%,#1A4870 0%,#0B2D50 55%,#061628 100%)}</style>
<img src="${LB}" style="position:absolute;top:56px;left:64px;height:52px">
<div style="position:absolute;top:140px;left:60px;right:60px;font-family:Anton;font-size:${a.tamanho || 104}px;line-height:1.02;text-transform:uppercase">${frase}</div>
${tela(a.tela)}
<div style="position:absolute;left:64px;right:64px;bottom:80px;display:flex;align-items:center;justify-content:space-between;gap:24px">
  <div style="font-family:Mont;font-weight:800;font-size:28px;line-height:1.25">${a.cta || 'Veja o Arato com os<br>números da sua fazenda.'}</div>
  <div style="background:${M};color:${N};font-family:Mont;font-weight:900;font-size:32px;padding:24px 34px;border-radius:999px;white-space:nowrap">${a.botao || 'Chame no WhatsApp'}</div></div>
<div style="position:absolute;left:64px;bottom:34px;font-size:20px;font-weight:600;opacity:.6">Tela ilustrativa · valores de exemplo</div>`;
  }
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
