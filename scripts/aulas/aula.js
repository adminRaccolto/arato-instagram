// Ferramentas para gravar videoaulas do Arato: cursor visível, destaque no clique, digitação humana, pausas.
const { chromium } = require('playwright');

const CURSOR = `
(() => {
  if (window.__cursorAula) return; window.__cursorAula = true;
  const add = () => {
    const c = document.createElement('div');
    c.id = '__cursor';
    c.style.cssText = 'position:fixed;left:0;top:0;width:26px;height:26px;z-index:2147483647;pointer-events:none;transform:translate(-4px,-2px);transition:transform .02s';
    c.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#0B2D50" stroke="#fff" stroke-width="1.6"/></svg>';
    document.body.appendChild(c);
    document.addEventListener('mousemove', e => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; }, true);
    document.addEventListener('mousedown', e => {
      const r = document.createElement('div');
      r.style.cssText = 'position:fixed;z-index:2147483646;pointer-events:none;border-radius:50%;border:3px solid #C9921B;background:rgba(201,146,27,.25);width:16px;height:16px;left:' + (e.clientX - 8) + 'px;top:' + (e.clientY - 8) + 'px;transition:all .45s ease-out;opacity:1';
      document.body.appendChild(r);
      requestAnimationFrame(() => { r.style.width = '56px'; r.style.height = '56px'; r.style.left = (e.clientX - 28) + 'px'; r.style.top = (e.clientY - 28) + 'px'; r.style.opacity = '0'; });
      setTimeout(() => r.remove(), 600);
    }, true);
  };
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();`;

async function abrir(pastaVideo, sessao) {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 }, recordVideo: pastaVideo ? { dir: pastaVideo, size: { width: 1920, height: 1080 } } : undefined, storageState: sessao });
  await ctx.addInitScript(CURSOR);
  const p = await ctx.newPage();
  p.__pos = { x: 960, y: 540 };
  return { b, ctx, p };
}

const pausa = (p, ms) => p.waitForTimeout(ms);

async function moverPara(p, loc) {
  await loc.scrollIntoViewIfNeeded();
  const box = await loc.boundingBox();
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await p.mouse.move(x, y, { steps: 25 });
  p.__pos = { x, y };
  await pausa(p, 250);
}

async function clicar(p, loc, depois = 900) {
  await moverPara(p, loc);
  await p.mouse.down(); await pausa(p, 80); await p.mouse.up();
  await pausa(p, depois);
}

async function digitar(p, loc, texto, depois = 500) {
  await clicar(p, loc, 300);
  await loc.fill('');
  await loc.pressSequentially(texto, { delay: 70 });
  await pausa(p, depois);
}

async function escolher(p, loc, valor, depois = 600) {
  await moverPara(p, loc);
  await loc.selectOption(valor);
  await pausa(p, depois);
}

async function entrar(p) {
  await p.goto('https://web.arato.agr.br/login', { waitUntil: 'networkidle', timeout: 60000 });
  await p.fill('input[type=email]', process.env.ARATO_DEMO_EMAIL);
  await p.fill('input[type=password]', process.env.ARATO_DEMO_SENHA);
  await p.click('button[type=submit]');
  await p.waitForTimeout(8000);
}

module.exports = { abrir, pausa, moverPara, clicar, digitar, escolher, entrar };
