"""Monta a videoaula: abertura + gravação (cortada) + locuções sincronizadas + encerramento.
Uso: python3 montar-aula.py tempos.json pasta_audio "Aula 01" "Cadastrando o produtor" saida.mp4"""
import json, subprocess, sys, os
tempos, pasta_audio, numero, titulo, saida = sys.argv[1:6]
T = json.load(open(tempos))
D = os.path.dirname(os.path.abspath(tempos))
ABERTURA, ENCERRA = 3.0, 3.5

# cartões de abertura e encerramento (Playwright)
cards = f"""
const {{ chromium }} = require('playwright'); const fs = require('fs');
const logo = 'data:image/png;base64,' + fs.readFileSync('/home/user/arato-instagram/marca/cores/branco/solido/logo_sem_fundo.png').toString('base64');
const css = `*{{margin:0;padding:0;box-sizing:border-box}}body{{width:1920px;height:1080px;background:#0B2D50;color:#fff;font-family:Inter;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}}em{{font-style:normal;color:#C9921B}}`;
(async () => {{ const b = await chromium.launch(); const p = await b.newPage({{ viewport: {{ width: 1920, height: 1080 }} }});
  await p.setContent(`<style>${{css}}</style><img src="${{logo}}" style="height:120px"><div style="margin-top:60px;font-size:34px;font-weight:700;letter-spacing:4px;color:#C9921B">SÉRIE IMPLANTAÇÃO · {numero.upper()}</div><div style="margin-top:24px;font-family:'Inter Display';font-weight:900;font-size:92px;letter-spacing:-3px">{titulo}</div>`);
  await p.evaluate(() => document.fonts.ready); await p.screenshot({{ path: '{D}/card-abertura.png' }});
  await p.setContent(`<style>${{css}}</style><img src="${{logo}}" style="height:150px"><div style="margin-top:60px;font-family:'Inter Display';font-weight:900;font-size:84px;letter-spacing:-3px">Menos cliques, <em>mais campo.</em></div><div style="margin-top:50px;background:#C9921B;border-radius:24px;padding:28px 44px;font-size:40px;font-weight:800">Agende uma demonstração · web.arato.agr.br</div>`);
  await p.evaluate(() => document.fonts.ready); await p.screenshot({{ path: '{D}/card-final.png' }}); await b.close(); }})();
"""
open(f'{D}/_cards.js', 'w').write(cards)
subprocess.run(['node', f'{D}/_cards.js'], check=True, cwd=D)

ini = max(T['inicioUtil'] - 0.3, 0)
ff = ['ffmpeg', '-y', '-loglevel', 'error',
      '-loop', '1', '-t', str(ABERTURA), '-i', f'{D}/card-abertura.png',
      '-ss', str(ini), '-i', T['video'],
      '-loop', '1', '-t', str(ENCERRA), '-i', f'{D}/card-final.png']
filtros = ['[0:v]scale=1920:1080,fps=30,format=yuv420p,fade=t=out:st=2.6:d=0.4[a]',
           '[1:v]scale=1920:1080,fps=30,format=yuv420p,fade=t=in:st=0:d=0.4[v]',
           '[2:v]scale=1920:1080,fps=30,format=yuv420p,fade=t=in:st=0:d=0.4[c]',
           '[a][v][c]concat=n=3:v=1:a=0[vid]']
mix = []
for k, m in enumerate(T['marcas']):
    ff += ['-i', f"{pasta_audio}/f{m['i']}.mp3"]
    atraso = int((ABERTURA + m['t'] - ini) * 1000)
    filtros.append(f'[{3 + k}:a]adelay={atraso}|{atraso},aformat=channel_layouts=stereo[s{k}]')
    mix.append(f'[s{k}]')
filtros.append(''.join(mix) + f'amix=inputs={len(mix)}:normalize=0,loudnorm=I=-16:TP=-1.5[aud]')
ff += ['-filter_complex', ';'.join(filtros), '-map', '[vid]', '-map', '[aud]',
       '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', saida]
subprocess.run(ff, check=True)
print(saida)
