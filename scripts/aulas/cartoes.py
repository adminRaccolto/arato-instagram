"""Cartões de abertura e encerramento das videoaulas (fundo branco, faixa verde, logo original, sem propaganda: material de treinamento)."""
import subprocess

def gerar(numero, titulo, D):
    cards = f"""
    const {{ chromium }} = require('playwright'); const fs = require('fs');
    const logo = 'data:image/png;base64,' + fs.readFileSync('/home/user/arato-instagram/marca/logo_completo_transparente_1080.png').toString('base64');
    const css = `*{{margin:0;padding:0;box-sizing:border-box}}body{{width:1920px;height:1080px;background:#fff;font-family:Inter;display:flex;flex-direction:column;overflow:hidden}}
    .topo{{height:520px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:28px}}
    .faixa{{flex:1;background:#14501C;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-top:12px solid #D4A800}}
    .olho{{font-size:34px;font-weight:800;letter-spacing:6px;color:#fff;opacity:.92}}
    .tit{{margin-top:22px;font-family:'Inter Display',Inter;font-weight:900;font-size:104px;letter-spacing:-3px;line-height:1}}
    .lema{{font-family:'Inter Display',Inter;font-weight:800;font-size:44px;color:#1F3A68;letter-spacing:-1px}}
    .cta{{font-family:'Inter Display',Inter;font-weight:900;font-size:76px;letter-spacing:-2px;line-height:1.05}}
    .url{{margin-top:34px;background:#fff;color:#14501C;border-radius:999px;padding:20px 64px;font-size:56px;font-weight:900;letter-spacing:-1px}}
    .sub{{margin-top:22px;font-size:30px;font-weight:600;opacity:.9}}`;
    (async () => {{ const b = await chromium.launch(); const p = await b.newPage({{ viewport: {{ width: 1920, height: 1080 }} }});
      await p.setContent(`<style>${{css}}</style><div class="topo"><img src="${{logo}}" style="height:230px"></div><div class="faixa"><div class="olho">SÉRIE IMPLANTAÇÃO · {numero.upper()}</div><div class="tit">{titulo}</div></div>`);
      await p.evaluate(() => document.fonts.ready); await p.screenshot({{ path: '{D}/card-abertura.png' }});
      await p.setContent(`<style>${{css}}</style><div class="topo"><img src="${{logo}}" style="height:230px"></div><div class="faixa"><div class="olho">SÉRIE IMPLANTAÇÃO · {numero.upper()} CONCLUÍDA</div><div class="tit">{titulo}</div></div>`);
      await p.evaluate(() => document.fonts.ready); await p.screenshot({{ path: '{D}/card-final.png' }}); await b.close(); }})();
    """
    open(f'{D}/_cards.js', 'w').write(cards)
    subprocess.run(['node', f'{D}/_cards.js'], check=True, cwd=D)
