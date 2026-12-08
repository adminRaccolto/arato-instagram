// Capa "que para o dedo" (aprovada pelo Gino em 08/12/2026: "melhorou"). Uma ideia por tela, pouco texto.
// Três linhas, alternadas: bloco (fundo de cor + número em etiqueta), foto (foto viva em tela cheia + adesivo + grifo), rosto (Gino + balão).
// Uso: node scripts/render-capa.js stories/AAAA-MM-DD-slug.json [saida.jpg]  → por padrão gera o .jpg do Story ao lado do .json
// JSON (campo "visual"):
//   layout: "bloco" | "foto" | "rosto"
//   frase: frase principal, curta (até ~12 palavras); *trecho* vira grifo/destaque
//   sub: 1 linha de apoio (até ~15 palavras)
//   bloco:  cor ("mostarda" | "verde" | "azul"), etiqueta: {topo, valor, base} (ex.: {topo:"PRAZO", valor:"120", base:"DIAS"})
//   foto:   usa "foto"/"pos" do Story; adesivo: texto curto ("LEI NOVA 🚨")
//   rosto:  rosto: caminho da imagem (padrão: fotos/gino/escritorio-1.jpg), balao: frase do balão (*trecho* em vermelho), ia: true (rótulo "Avatar de IA do Gino")
//   selo (do Story) aparece como carimbo; fonte/data no rodapé.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const u = (f, t) => `data:image/${t || (f.endsWith('.png') ? 'png' : 'jpeg')};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`;
const LA = u('marca/cores/azul/solido/logo_sem_fundo.png'), LB = u('marca/cores/branco/solido/logo_sem_fundo.png');
const N = '#0B2D50', M = '#E3A72F', G = '#1F7A4D', V = '#C0392B';
const CORES = { mostarda: [M, N, LA, G], verde: [G, '#fff', LB, M], azul: [N, '#fff', LB, M] };
const fotoDe = f => 'fotos/' + (f.includes('/') ? f : 'unsplash/' + f) + '.jpg';
const base = `*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:Inter}.d{font-family:'Inter Display','Inter';font-weight:900}`;

function html(s) {
  const v = s.visual, fonte = `${(s.fonte || '').replace(/^Fonte:\s*/, '')}${s.data ? ' · ' + s.data : ''}`;
  if (v.layout === 'bloco') {
    const [fundo, tx, logo, cEt] = CORES[v.cor || 'mostarda'];
    const em = (v.cor || 'mostarda') === 'mostarda' ? `background:${N};color:${M}` : `background:${M};color:${N}`;
    const frase = v.frase.replace(/\*(.+?)\*/g, `<span style="${em};padding:0 14px;border-radius:14px;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`);
    const e = v.etiqueta;
    return `<style>${base}body{background:${fundo};color:${tx}}</style>
<img src="${logo}" style="position:absolute;top:130px;left:80px;height:60px">
${s.selo ? `<div style="position:absolute;top:120px;right:80px;transform:rotate(6deg);border:6px solid ${tx};border-radius:16px;padding:10px 22px;font-weight:900;font-size:34px;letter-spacing:2px;text-transform:uppercase">${s.selo}</div>` : ''}
${e ? `<div style="position:absolute;top:360px;left:80px;min-width:420px;background:#fff;border-radius:36px;box-shadow:0 24px 0 ${N};overflow:hidden;transform:rotate(-4deg)">
 <div style="background:${cEt};color:#fff;font-weight:900;font-size:44px;text-align:center;padding:26px 30px;letter-spacing:3px">${e.topo || ''}</div>
 <div class="d" style="text-align:center;font-size:${String(e.valor).length > 4 ? 170 : 230}px;line-height:1.25;letter-spacing:-10px;color:${N};padding:0 30px">${e.valor}</div>
 <div style="text-align:center;font-weight:800;font-size:44px;margin:-20px 0 30px;color:${N}">${e.base || ''}</div></div>` : ''}
<div class="d" style="position:absolute;top:${e ? 900 : 520}px;left:80px;right:80px;font-size:118px;line-height:1.12;letter-spacing:-5px">${frase}</div>
${v.sub ? `<div style="position:absolute;top:1500px;left:80px;right:80px;font-size:46px;font-weight:700;line-height:1.25">${v.sub}</div>` : ''}
<div style="position:absolute;bottom:120px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:flex-end;gap:30px;font-size:26px;font-weight:600;opacity:.85"><span>${fonte}</span><span style="white-space:nowrap;font-weight:800">Clareza para decidir.</span></div>`;
  }
  if (v.layout === 'foto') {
    const frase = v.frase.replace(/\*(.+?)\*/g, '<mark>$1</mark>');
    return `<style>${base}body{background:url(${u(fotoDe(s.foto))}) ${s.pos || 'center'}/cover;color:#fff}
.g{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.2) 0%,rgba(0,0,0,0) 28%,rgba(6,22,40,.55) 50%,rgba(6,22,40,.93) 100%)}
mark{line-height:1.18;background:${M};color:${N};padding:0 12px;border-radius:10px;box-decoration-break:clone;-webkit-box-decoration-break:clone}</style><div class="g"></div>
<img src="${LB}" style="position:absolute;top:130px;left:80px;height:60px">
${v.adesivo ? `<div style="position:absolute;top:300px;right:70px;transform:rotate(-8deg);background:${G};color:#fff;font-weight:900;font-size:46px;padding:20px 34px;border-radius:999px;box-shadow:0 12px 40px rgba(0,0,0,.35);text-transform:uppercase">${v.adesivo}</div>` : ''}
<div class="d" style="position:absolute;bottom:${v.sub ? 470 : 330}px;left:80px;right:80px;font-size:112px;line-height:1.12;letter-spacing:-4px;text-shadow:0 6px 40px rgba(0,0,0,.4)">${frase}</div>
${v.sub ? `<div style="position:absolute;bottom:250px;left:80px;right:80px;font-size:44px;font-weight:700;line-height:1.25">${v.sub}</div>` : ''}
<div style="position:absolute;bottom:130px;left:80px;right:80px;font-size:26px;font-weight:600;color:#C7D6E6">${fonte}</div>`;
  }
  // rosto
  const balao = (v.balao || '').replace(/\*(.+?)\*/g, `<span style="color:${V}">$1</span>`);
  const frase = v.frase.replace(/\*(.+?)\*/g, `<span style="color:${M}">$1</span>`);
  return `<style>${base}body{background:${N};color:#fff}</style>
<div style="position:absolute;top:0;left:0;right:0;height:1250px;background:url(${u(v.rosto || 'fotos/gino/escritorio-1.jpg')}) 50% 30%/cover"></div>
<div style="position:absolute;top:0;left:0;right:0;height:1250px;background:linear-gradient(180deg,rgba(11,45,80,0) 60%,${N} 100%)"></div>
${balao ? `<div style="position:absolute;top:120px;left:60px;right:200px;background:#fff;color:${N};border-radius:40px;padding:36px 40px;font-weight:900;font-size:58px;line-height:1.08;letter-spacing:-1.5px;box-shadow:0 16px 50px rgba(0,0,0,.3)">${balao}
<div style="position:absolute;bottom:-40px;left:120px;width:0;height:0;border-left:30px solid transparent;border-right:30px solid transparent;border-top:44px solid #fff"></div></div>` : ''}
<div class="d" style="position:absolute;top:1230px;left:80px;right:80px;font-size:96px;line-height:1.02;letter-spacing:-3.5px">${frase}</div>
${v.sub ? `<div style="position:absolute;top:1500px;left:80px;right:80px;font-size:42px;font-weight:600;line-height:1.3;color:#DCE6F0">${v.sub}</div>` : ''}
<img src="${LB}" style="position:absolute;bottom:120px;left:80px;height:56px">
<div style="position:absolute;bottom:126px;right:80px;font-size:24px;color:#9FB3C8;text-align:right">${v.ia !== false ? 'Avatar de IA do Gino<br>' : ''}${fonte}</div>`;
}

(async () => {
  const arq = process.argv[2], s = JSON.parse(fs.readFileSync(arq, 'utf8'));
  if (!s.visual) throw new Error('JSON sem campo "visual"');
  const out = process.argv[3] || arq.replace(/\.json$/, '.jpg');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent('<!doctype html><meta charset="utf-8">' + html(s)); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: out, type: 'jpeg', quality: 90 });
  await b.close(); console.log(out);
})();
