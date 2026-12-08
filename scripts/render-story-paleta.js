// EXPERIMENTO de paleta (08/12/2026): Story com fundo claro. Não usado na rotina até o Gino aprovar.
// Uso: node scripts/render-story-paleta.js stories/X.json <tema> <saida.jpg>   tema: claro | verde | areia
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const uri = (f, t = 'png') => `data:image/${t};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`;
const md = s => s.replace(/\*(.+?)\*/g, '<em>$1</em>');
const T = {
  claro: { fundo: '#FFFFFF', texto: '#0B2D50', sub: '#4A5B6E', destaque: '#C9921B', em: '#C9921B', acento: '#1F6B45', caixa: '#F1F6F2', selo: '#1F6B45', seloTx: '#fff', logo: 'marca/cores/azul/solido/logo_sem_fundo.png' },
  verde: { fundo: '#FFFFFF', texto: '#123A2A', sub: '#4B5E55', destaque: '#1F6B45', em: '#1F6B45', acento: '#C9921B', caixa: '#FBF4E4', selo: '#C9921B', seloTx: '#123A2A', logo: 'marca/cores/azul/solido/logo_sem_fundo.png' },
  areia: { fundo: '#F7F3EA', texto: '#0B2D50', sub: '#5A6473', destaque: '#0B2D50', em: '#C9921B', acento: '#1F6B45', caixa: '#FFFFFF', selo: '#0B2D50', seloTx: '#fff', logo: 'marca/cores/azul/solido/logo_sem_fundo.png' },
};
(async () => {
  const [arq, tema = 'claro', out] = process.argv.slice(2); const s = JSON.parse(fs.readFileSync(arq, 'utf8')); const c = T[tema];
  const foto = uri('fotos/' + (s.foto.includes('/') ? s.foto : 'unsplash/' + s.foto) + '.jpg', 'jpeg');
  const html = `<!doctype html><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:Inter;background:${c.fundo};color:${c.texto}}
em{font-style:normal;color:${c.em}}
.topo{position:absolute;top:130px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center}
.topo img{height:58px}.selo{font-size:26px;font-weight:800;letter-spacing:2px;text-transform:uppercase;background:${c.selo};color:${c.seloTx};padding:10px 22px;border-radius:999px}
.foto{position:absolute;top:240px;left:80px;right:80px;height:560px;border-radius:36px;background:url(${foto}) ${s.pos || 'center'}/cover;box-shadow:0 20px 60px rgba(11,45,80,.18)}
.corpo{position:absolute;top:860px;left:80px;right:80px}
.destaque{font-family:'Inter Display','Inter';font-weight:900;font-size:150px;line-height:.9;letter-spacing:-6px;color:${c.destaque}}
h1{margin-top:14px;font-family:'Inter Display','Inter';font-weight:900;font-size:76px;line-height:1.03;letter-spacing:-2.5px}
.fonte{margin-top:26px;font-size:26px;font-weight:600;color:${c.sub}}
ul{list-style:none;margin-top:26px;display:flex;flex-direction:column;gap:16px}
li{font-size:32px;line-height:1.3;font-weight:500;padding-left:32px;position:relative;color:${c.texto}}
li:before{content:'';position:absolute;left:0;top:13px;width:13px;height:13px;border-radius:50%;background:${c.acento}}
.clareza{margin-top:30px;border-left:8px solid ${c.acento};background:${c.caixa};border-radius:0 18px 18px 0;padding:22px 28px;font-size:32px;line-height:1.3;font-weight:700}
.assina{position:absolute;bottom:110px;left:80px;font-size:30px;font-weight:700;color:${c.sub}}.assina b{color:${c.texto}}
</style>
<div class="topo"><img src="${uri(c.logo)}"><div class="selo">${s.selo || 'Notícia'}</div></div>
<div class="foto"></div>
<div class="corpo">${s.destaque ? `<div class="destaque">${s.destaque}</div>` : ''}<h1>${md(s.titulo)}</h1>
<div class="fonte">${s.fonte} · ${s.data}</div>
<ul>${s.pontos.slice(0, 2).map(p => `<li>${md(p)}</li>`).join('')}</ul>
<div class="clareza">${md(s.clareza)}</div></div>
<div class="assina"><b>Arato.</b> Clareza para decidir.</div>`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: out, type: 'jpeg', quality: 90 }); await b.close(); console.log(out);
})();
