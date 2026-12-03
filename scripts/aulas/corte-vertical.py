"""Corte vertical (1080x1920) da Aula 01 para Reels/TikTok: falas 2 a 7, zoom na área de cada ação,
título no topo, legenda da fala embaixo e encerramento da marca."""
import json, subprocess, os
D = os.path.dirname(os.path.abspath(__file__))
T = json.load(open(f'{D}/aula01p-tempos.json'))
DUR = [7.54, 2.29, 3.50, 6.52, 8.05, 4.43, 6.10, 5.93]
FALAS = {
    2: 'No menu, clique em Cadastros.',
    3: 'Na lista de produtores, clique em Novo Produtor.',
    4: 'Informe o nome completo ou a razão social.',
    5: 'Escolha pessoa física ou jurídica. CPF, CNPJ e endereço podem vir depois.',
    6: 'Informe o município e o estado.',
    7: 'Salve e confirme. Pronto: produtor cadastrado.',
}
# área de recorte (x, y, largura, altura) no vídeo 1920x1080 para cada fala
CORTE = {2: (0, 0, 1080, 935), 3: (840, 0, 1080, 935), 4: (420, 110, 1080, 935),
         5: (420, 110, 1080, 935), 6: (420, 110, 1080, 935), 7: (420, 110, 1080, 935)}
marcas = {m['i']: m['t'] for m in T['marcas']}

# sobreposições (título + legenda) e encerramento, renderizados com Playwright
js = """
const { chromium } = require('playwright'); const fs = require('fs');
const logo = 'data:image/png;base64,' + fs.readFileSync('/home/user/arato-instagram/marca/cores/branco/solido/logo_sem_fundo.png').toString('base64');
const falas = %s;
const css = `*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:transparent;font-family:Inter;color:#fff}em{font-style:normal;color:#C9921B}`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [i, t] of Object.entries(falas)) {
    await p.setContent(`<style>${css}</style>
      <div style="position:absolute;top:150px;left:70px;right:70px">
        <img src="${logo}" style="height:56px">
        <div style="margin-top:28px;font-size:30px;font-weight:700;letter-spacing:3px;color:#C9921B">ARATO NA PRÁTICA</div>
        <div style="margin-top:8px;font-family:'Inter Display';font-weight:900;font-size:68px;letter-spacing:-2px;line-height:1.05">Cadastrando<br>o produtor</div>
      </div>
      <div style="position:absolute;top:1430px;left:70px;right:70px;font-size:50px;font-weight:800;line-height:1.2;text-shadow:0 4px 24px rgba(0,0,0,.5)">${t}</div>`);
    await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `%s/ov-${i}.png`, omitBackground: true });
  }
  await p.setContent(`<style>${css}</style><div style="position:absolute;inset:0;background:#0B2D50;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 90px"><img src="${logo}" style="height:150px"><div style="margin-top:70px;font-family:'Inter Display';font-weight:900;font-size:88px;line-height:1.05;letter-spacing:-3px">Menos cliques,<br><em>mais campo.</em></div><div style="margin-top:60px;background:#C9921B;border-radius:26px;padding:30px 46px;font-size:42px;font-weight:800">Agende uma demonstração<br><span style="color:#0B2D50">link na bio 👆</span></div></div>`);
  await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: '%s/ov-final.png' }); await b.close(); })();
""" % (json.dumps({str(k): v for k, v in FALAS.items()}, ensure_ascii=False), D, D)
open(f'{D}/_ov.js', 'w').write(js)
subprocess.run(['node', f'{D}/_ov.js'], check=True, cwd=D)

partes = []
for i in range(2, 8):
    ini = marcas[i] - 0.15
    dur = (marcas[i + 1] - marcas[i]) if i < 7 else DUR[6] + 0.6
    x, y, w, h = CORTE[i]
    out = f'{D}/v-{i}.mp4'
    filtro = (f"[0:v]split[a][b];"
              f"[a]scale=1080:608,boxblur=20:2,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,eq=brightness=-0.25[bg];"
              f"[b]crop={w}:{h}:{x}:{y},scale=1080:-2[fg];"
              f"[bg][fg]overlay=0:470[c];[c][1:v]overlay=0:0,format=yuv420p")
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(ini), '-t', str(dur), '-i', T['video'],
                    '-i', f'{D}/ov-{i}.png', '-filter_complex', filtro, '-r', '30', '-c:v', 'libx264', '-crf', '20',
                    '-an', out], check=True)
    partes.append((out, dur, i))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-loop', '1', '-t', '3', '-i', f'{D}/ov-final.png',
                '-vf', 'fps=30,format=yuv420p,fade=t=in:st=0:d=0.4', '-c:v', 'libx264', '-crf', '20', f'{D}/v-final.mp4'], check=True)
open(f'{D}/lista.txt', 'w').write(''.join(f"file '{p}'\n" for p, _, _ in partes) + f"file '{D}/v-final.mp4'\n")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{D}/lista.txt', '-c', 'copy', f'{D}/v-video.mp4'], check=True)

# locuções nas posições de cada trecho
cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{D}/v-video.mp4']
filtros, mix, t = [], [], 0.0
for k, (_, dur, i) in enumerate(partes):
    cmd += ['-i', f'{D}/audio01/f{i}.mp3']
    ms = int((t + 0.15) * 1000)
    filtros.append(f'[{k + 1}:a]adelay={ms}|{ms},aformat=channel_layouts=stereo[s{k}]'); mix.append(f'[s{k}]')
    t += dur
filtros.append(''.join(mix) + f'amix=inputs={len(mix)}:normalize=0,apad,loudnorm=I=-16:TP=-1.5[aud]')
saida = '/home/user/arato-instagram/aulas/reel-aula01-produtor.mp4'
cmd += ['-filter_complex', ';'.join(filtros), '-map', '0:v', '-map', '[aud]', '-shortest', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', saida]
subprocess.run(cmd, check=True)
print(saida)
