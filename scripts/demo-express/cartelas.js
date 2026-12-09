const { chromium } = require('playwright'); const fs = require('fs');
const logo = 'data:image/png;base64,' + fs.readFileSync(__dirname + '/logo-branco.png').toString('base64');
const base = `<style>*{margin:0;box-sizing:border-box}body{width:1920px;height:1080px;font-family:Inter,sans-serif;overflow:hidden;background:linear-gradient(135deg,#0B2D50,#1A4870);color:#fff}.m{color:#C9921B}.p{position:absolute;inset:0;padding:120px 160px}</style>`;
const s = {
  abertura: `<div class="p"><img src="${logo}" style="height:120px"><h1 style="font-size:104px;line-height:1.05;margin-top:110px;font-weight:800">Quanto você<br><span class="m">realmente ganhou</span><br>na última safra?</h1></div>`,
  fecho: `<div class="p"><img src="${logo}" style="height:120px"><h1 style="font-size:80px;line-height:1.1;margin-top:80px;font-weight:800">Teste grátis por <span class="m">14 dias</span><br>sem cartão</h1><p style="font-size:72px;margin-top:30px;font-weight:800">arato.agr.br</p><p style="margin-top:60px;font-size:44px;color:#D5E8F5">Consultor no WhatsApp <b style="color:#fff">(65) 9 9288-5434</b></p><p style="margin-top:20px;font-size:36px;color:#D5E8F5">Arato. Da lavoura ao caixa.</p></div>`,
};
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const [n, h] of Object.entries(s)) { await p.setContent(base + h); await p.waitForTimeout(300); await p.screenshot({ path: `${__dirname}/${n}.png` }); } await b.close(); })();
