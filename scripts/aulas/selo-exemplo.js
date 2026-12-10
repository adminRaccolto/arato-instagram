// Selo fixo (reaplicado a cada 300 ms, porque no layout novo a SPA remove o elemento) "EXEMPLO · dados fictícios" injetado nas páginas gravadas (addInitScript).
(() => { const add = () => { if (document.getElementById('__selo')) return; const s = document.createElement('div'); s.id = '__selo';
  s.textContent = 'EXEMPLO · dados fictícios';
  s.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483640;background:#C9921B;color:#fff;font:700 18px Inter,sans-serif;letter-spacing:2px;padding:8px 18px;border-radius:8px;pointer-events:none';
  document.body.appendChild(s); }; if (document.body) add(); else document.addEventListener('DOMContentLoaded', add); setInterval(() => { if (document.body) add(); }, 300); })();
