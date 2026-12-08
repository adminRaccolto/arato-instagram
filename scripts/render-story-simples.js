// Story simples (1080x1920) para gancho / interação / CTA da grade semanal (sem fonte de notícia).
// Uso: node scripts/render-story-simples.js planejamento/2026-12-07/arquivo.json → gera o .jpg ao lado
// JSON: { foto, pos?, tag?, titulo (*mostarda*), texto?, opcoes?: [..], cta? }
// Sem figurinha (a API não publica enquete): a pergunta vai na arte e o CTA leva ao Direct.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const uri = (f, t = 'png') => `data:image/${t};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`;
const LOGO = uri('marca/cores/branco/solido/logo_sem_fundo.png');
const M = '#C9921B';
const md = s => s.replace(/\*(.+?)\*/g, '<em>$1</em>');
(async () => {
  const arq = process.argv[2], s = JSON.parse(fs.readFileSync(arq, 'utf8'));
  require('./foto-unica').checar(s, arq); // regra 08/12: não repetir imagem
  const foto = s.foto ? uri('fotos/' + (s.foto.includes('/') ? s.foto : 'unsplash/' + s.foto) + '.jpg', 'jpeg') : null;
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;font-family:'Inter';color:#fff;background:#0B2D50}
em{font-style:normal;color:${M}}
.foto{position:absolute;inset:0;${foto ? `background:url(${foto}) ${s.pos || 'center'}/cover;` : ''}filter:saturate(1.15) contrast(1.05)}
.sombra{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,22,40,.7) 0%,rgba(6,22,40,.15) 16%,rgba(6,22,40,.55) 34%,rgba(6,22,40,.92) 50%,rgba(6,22,40,.97) 100%)}
.logo{position:absolute;top:150px;left:80px;height:58px}
.tag{position:absolute;top:156px;right:80px;font-size:26px;font-weight:700;letter-spacing:2px;text-transform:uppercase;background:${M};color:#0B2D50;padding:10px 20px;border-radius:999px}
.corpo{position:absolute;left:80px;right:80px;bottom:330px}
h1{font-family:'Inter Display','Inter';font-weight:900;font-size:112px;line-height:1.0;letter-spacing:-3.5px;text-shadow:0 6px 40px rgba(0,0,0,.55)}
.texto{margin-top:40px;font-size:42px;line-height:1.3;font-weight:500;color:#EEF3F8}
.op{margin-top:22px;font-size:40px;font-weight:700;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.35);border-radius:22px;padding:22px 30px}
.ops{margin-top:40px}
.cta{margin-top:48px;display:inline-block;background:${M};color:#0B2D50;font-size:38px;font-weight:800;border-radius:22px;padding:24px 34px}
.ass{position:absolute;left:80px;bottom:250px;font-size:30px;font-weight:700}.ass span{color:#C7D6E6;font-weight:500}
</style></head><body><div class="foto"></div><div class="sombra"></div><img class="logo" src="${LOGO}">
${s.tag ? `<div class="tag">${s.tag}</div>` : ''}
<div class="corpo"><h1>${md(s.titulo)}</h1>
${s.texto ? `<div class="texto">${md(s.texto)}</div>` : ''}
${s.opcoes ? `<div class="ops">${s.opcoes.map(o => `<div class="op">${o}</div>`).join('')}</div>` : ''}
${s.cta ? `<div class="cta">${s.cta}</div>` : ''}</div>
<div class="ass">Arato. <span>Clareza para decidir.</span></div></body></html>`;
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.setContent(html); await pg.evaluate(() => document.fonts.ready);
  const out = arq.replace(/\.json$/, '.jpg');
  await pg.screenshot({ path: out, type: 'jpeg', quality: 90 }); await b.close(); console.log(out);
})();
