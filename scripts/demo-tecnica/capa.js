const { chromium } = require('playwright'); const fs = require('fs');
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const logo = b64(__dirname + '/logo-branco.png'); const tela = b64(__dirname + '/../../anuncios/resultado-safra.png');
const html = `<style>*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;font-family:Inter,sans-serif;overflow:hidden;background:linear-gradient(135deg,#0B2D50,#1A4870);color:#fff;position:relative}
.t{position:absolute;left:70px;top:70px;width:560px}.tag{display:inline-block;background:#C9921B;font-weight:800;padding:8px 16px;border-radius:8px;font-size:22px;letter-spacing:1px}
.img{position:absolute;right:-80px;top:110px;width:720px;border-radius:18px;box-shadow:0 30px 70px rgba(0,0,0,.45);transform:rotate(-2deg)}</style>
<div class="t"><img src="${logo}" style="height:90px"><div style="margin-top:50px"><span class="tag">APRESENTAÇÃO TÉCNICA</span></div>
<h1 style="font-size:68px;line-height:1.05;margin-top:22px;font-weight:800">O sistema Arato<br><span style="color:#C9921B">módulo a módulo</span></h1>
<p style="font-size:28px;margin-top:26px;color:#D5E8F5">Da implantação ao DRE da safra · 14 min</p></div>
<img class="img" src="${tela}">`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); await p.setContent(html); await p.waitForTimeout(500); await p.screenshot({ path: __dirname + '/capa.png' }); await b.close(); })();
