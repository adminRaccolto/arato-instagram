// Gera um PNG transparente (1080x1920) com o gancho em letra grande, para sobrepor nos primeiros segundos de um vídeo.
// Uso: node scripts/gancho-overlay.js "Texto com *mostarda*" saida.png
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const LOGO = `data:image/png;base64,${fs.readFileSync(path.join(ROOT, 'marca/cores/branco/solido/logo_sem_fundo.png')).toString('base64')}`;
(async () => {
  const [texto, out] = process.argv.slice(2);
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:'Inter';color:#fff}
.faixa{position:absolute;left:0;right:0;top:180px;height:720px;background:linear-gradient(180deg,rgba(6,22,40,.92) 0%,rgba(6,22,40,.85) 75%,rgba(6,22,40,0) 100%)}
img{position:absolute;top:230px;left:70px;height:60px}
h1{position:absolute;left:70px;right:70px;top:330px;font-family:'Inter Display','Inter';font-weight:900;font-size:118px;line-height:1.0;letter-spacing:-4px}
em{font-style:normal;color:#C9921B}</style></head><body><div class="faixa"></div><img src="${LOGO}">
<h1>${texto.replace(/\*(.+?)\*/g, '<em>$1</em>')}</h1></body></html>`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: out, omitBackground: true }); await b.close(); console.log(out);
})();
