// Story de notícia (1080x1920) no padrão da marca. Voz: Arato (notícia que replica/desdobra fato), com fonte e data.
// Uso: node scripts/render-story.js stories/AAAA-MM-DD-slug.json  → gera o .jpg ao lado do .json
// JSON: { foto, pos, fonte, data, selo? (a notícia em 2-4 palavras, ex. "Crise dos fosfatados"; padrão "Notícia"), capa? (tipo: consequencia|pergunta|oportunidade|solucao), destaque? (número grande, ex. "93%"), titulo (*mostarda*), pontos: [máx. 2], clareza, hashtags?: [..] }
// Gancho forte (pedido do Gino, 07/12/2026): número/título grande no alto da tela, lido no primeiro olhar.
// Stories via API não têm legenda: hashtags vão escritas na imagem.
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
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;font-family:'Inter';color:#fff;background:#0B2D50}
em{font-style:normal;color:${M}}
.foto{position:absolute;inset:0;background:url(${uri('fotos/' + (s.foto.includes('/') ? s.foto : 'unsplash/' + s.foto) + '.jpg', 'jpeg')}) ${s.pos || 'center'}/cover;filter:saturate(1.15) contrast(1.05)}
.sombra{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,22,40,.75) 0%,rgba(6,22,40,.45) 30%,rgba(6,22,40,.55) 48%,rgba(6,22,40,.94) 60%,rgba(6,22,40,.98) 100%)}
.logo{position:absolute;top:150px;left:80px;height:58px}
.tag{position:absolute;top:156px;right:80px;max-width:640px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:26px;font-weight:700;letter-spacing:2px;text-transform:uppercase;background:${M};color:#0B2D50;padding:10px 20px;border-radius:999px}
.corpo{position:absolute;left:80px;right:80px;bottom:300px}
.gancho{position:absolute;left:80px;right:80px;top:300px}
.destaque{font-family:'Inter Display','Inter';font-weight:900;font-size:230px;line-height:.9;letter-spacing:-8px;color:${M};text-shadow:0 8px 50px rgba(0,0,0,.5)}
.gancho h1{font-size:104px;line-height:1.0;letter-spacing:-3.5px;text-shadow:0 6px 40px rgba(0,0,0,.55)}
.fonte{font-size:28px;font-weight:600;color:#C7D6E6;letter-spacing:.5px}
h1{margin-top:20px;font-family:'Inter Display','Inter';font-weight:900;font-size:86px;line-height:1.03;letter-spacing:-3px}
ul{list-style:none;margin-top:40px;display:flex;flex-direction:column;gap:22px}
li{font-size:36px;line-height:1.3;font-weight:500;padding-left:34px;position:relative;color:#EEF3F8}
li:before{content:'';position:absolute;left:0;top:15px;width:14px;height:14px;border-radius:50%;background:${M}}
.clareza{margin-top:44px;border-left:8px solid ${M};background:rgba(201,146,27,.14);border-radius:0 18px 18px 0;padding:26px 30px;font-size:36px;line-height:1.3;font-weight:700}
.assina{margin-top:34px;font-size:30px;font-weight:700;color:#C7D6E6}
.assina b{color:#fff}
.tags{margin-top:14px;font-size:28px;font-weight:600;color:#C9921B}
</style></head><body>
<div class="foto"></div><div class="sombra"></div>
<img class="logo" src="${LOGO}"><div class="tag">${s.selo || 'Notícia'}</div>
<div class="gancho">
  ${s.destaque ? `<div class="destaque">${s.destaque}</div>` : ''}
  <h1>${md(s.titulo)}</h1>
</div>
<div class="corpo">
  <div class="fonte">${s.fonte} · ${s.data}</div>
  <ul>${s.pontos.slice(0, 2).map(p => `<li>${md(p)}</li>`).join('')}</ul>
  <div class="clareza">${md(s.clareza)}</div>
  <div class="assina"><b>Arato.</b> Clareza para decidir.</div>
  ${s.hashtags ? `<div class="tags">${s.hashtags.join(' ')}</div>` : ''}
</div>
</body></html>`;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  const out = arq.replace(/\.json$/, '.jpg');
  await p.screenshot({ path: out, type: 'jpeg', quality: 90 });
  await b.close(); console.log(out);
})();
