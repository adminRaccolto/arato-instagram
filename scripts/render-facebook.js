// Capa da página do Facebook (1640x624). Conteúdo no centro (área segura do celular).
// Uso: node scripts/render-facebook.js → marca/facebook/capa_1640x624.jpg
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const uri = (f, t = 'png') => `data:image/${t};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`;
const LOGO = uri('marca/cores/branco/solido/logo_sem_fundo.png');
const FOTO = uri('fotos/unsplash/6-por-do-sol.jpg', 'jpeg');
(async () => {
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1640px;height:624px;overflow:hidden;font-family:'Inter';color:#fff;background:#0B2D50}
.foto{position:absolute;inset:0;background:url(${FOTO}) center 60%/cover;filter:saturate(1.1)}
.sombra{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(6,22,40,.55) 0%,rgba(6,22,40,.85) 70%)}
.c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
img{height:96px;margin-bottom:28px}
h1{font-size:64px;font-weight:800;letter-spacing:-1.5px;line-height:1.05}
h1 em{font-style:normal;color:#C9921B}
p{margin-top:18px;font-size:28px;font-weight:500;color:#D5E8F5}
</style></head><body><div class="foto"></div><div class="sombra"></div>
<div class="c"><img src="${LOGO}"><h1>Clareza para <em>decidir.</em></h1>
<p>Gestão para fazendas de grãos · custos, fiscal e financeiro num só sistema</p></div></body></html>`;
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1640, height: 624 } });
  await pg.setContent(html); await pg.waitForTimeout(300);
  const out = path.join(ROOT, 'marca/facebook/capa_1640x624.jpg');
  await pg.screenshot({ path: out, type: 'jpeg', quality: 92 }); await b.close(); console.log(out);
})();
