// Card de ANÚNCIO "2027. Incerteza? Nos seus números, não." (feed 4:5, 1080x1350), aprovado pelo Gino em 10/12/2026.
// Layout: bloco verde com foto ao fundo (à direita, fundida no verde), "2027" gigante em amarelo,
// notebook (tela real) à esquerda + celular (tela real) à direita, base branca com assinatura e botão.
// Uso: node scripts/render-anuncio-incerteza.js anuncios/2026-12-incerteza-2027.json [saida.jpg]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const u = f => `data:image/${f.endsWith('.png') ? 'png' : 'jpeg'};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`;
const fnt = f => `data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, 'marca/fontes', f)).toString('base64')}`;
const N = '#0B2D50', Y = '#F2B51F', G = '#1F7A4D';

function rec(src, x, y, w, h, outW, larg) {
  const k = outW / w;
  return `width:${outW}px;height:${Math.round(h * k)}px;background:#fff url(${src}) -${Math.round(x * k)}px -${Math.round(y * k)}px/${Math.round(larg * k)}px auto no-repeat`;
}

function html(a) {
  const n = a.notebook, c = a.celular, s = 0.86;
  const LB = u('marca/cores/branco/solido/logo_sem_fundo.png');
  return `<style>@font-face{font-family:Anton;src:url(${fnt('anton.woff2')})}@font-face{font-family:Mont;font-weight:800;src:url(${fnt('montserrat-800.woff2')})}@font-face{font-family:Mont;font-weight:900;src:url(${fnt('montserrat-900.woff2')})}
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:Inter;background:#fff}</style>
<div style="position:absolute;left:0;right:0;top:0;height:830px;background:${G};overflow:hidden">
  <div style="position:absolute;right:-40px;top:0;width:680px;height:907px;background:url(${u(a.foto)}) center top/cover"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(90deg,${G} 0%,${G} 38%,rgba(31,122,77,.75) 52%,rgba(31,122,77,.15) 70%,rgba(31,122,77,0) 80%)"></div></div>
<div style="position:absolute;top:52px;left:64px;right:64px;display:flex;justify-content:space-between;align-items:center"><img src="${LB}" style="height:50px"><div style="border:2px solid rgba(255,255,255,.7);color:#fff;border-radius:999px;padding:9px 22px;font-family:Mont;font-weight:800;font-size:22px">${a.tag}</div></div>
<div style="position:absolute;top:118px;left:54px;font-family:Anton;font-size:240px;line-height:1;color:${Y};letter-spacing:-2px">2027</div>
<div style="position:absolute;top:372px;left:64px;right:64px;font-family:Anton;text-transform:uppercase;line-height:1.04">
  <div style="font-size:100px;color:#fff">Incerteza?</div>
  <div style="font-size:84px;margin-top:22px"><span style="background:${N};color:#fff;padding:0 16px">Nos seus números,</span></div>
  <div style="font-size:84px;margin-top:10px"><span style="background:${Y};color:${N};padding:0 16px">não.</span></div></div>
<div style="position:absolute;left:0;top:720px;width:1080px;height:560px">
  <div style="position:absolute;left:40px;top:0;transform:scale(${s});transform-origin:top left">
    <div style="background:#1b1f24;border-radius:22px 22px 0 0;padding:16px 16px 20px;box-shadow:0 30px 60px rgba(11,45,80,.35)"><div style="${rec(u(n.img), n.x, n.y, n.w, n.w * 0.625, 760, n.larg)};border-radius:4px"></div></div>
    <div style="width:870px;margin-left:-38px;height:24px;background:linear-gradient(#dfe4ea,#9aa3ad);border-radius:0 0 26px 26px"></div></div>
  <div style="position:absolute;right:70px;top:10px;background:#111;border-radius:40px;padding:12px;box-shadow:0 30px 60px rgba(11,45,80,.5);transform:rotate(3deg) scale(${s});transform-origin:top right">
    <div style="${rec(u(c.img), c.x, c.y, c.w, c.h, 250, c.larg)};border-radius:30px"></div></div></div>
<div style="position:absolute;left:64px;bottom:22px;font-size:18px;font-weight:600;color:#7a8696">${a.rodape}</div>
<div style="position:absolute;left:64px;right:64px;bottom:66px;display:flex;align-items:center;justify-content:space-between">
  <div style="color:${N};font-family:Mont;font-weight:900;font-size:38px;line-height:1.15">Arato.<br><span style="color:${G}">Clareza para decidir.</span></div>
  <div style="background:${Y};color:${N};font-family:Mont;font-weight:900;font-size:32px;padding:22px 36px;border-radius:999px;white-space:nowrap">${a.botao}</div></div>`;
}

(async () => {
  const arq = process.argv[2], a = JSON.parse(fs.readFileSync(arq, 'utf8'));
  require('./foto-unica').checar(a, arq); // regra 08/12: não repetir imagem
  const out = process.argv[3] || arq.replace(/\.json$/, '.jpg');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"></head><body>${html(a)}</body></html>`);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
  await p.screenshot({ path: out, type: 'jpeg', quality: 92 }); await b.close(); console.log(out);
})();
