#!/usr/bin/env python3
# Demonstração express: cortes rápidos das gravações da apresentação técnica + locução de venda + trilha + legendas.
import json, os, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); T = f'{D}/../tec'; OUT = f'{D}/seg'; FPS = 30
cues = json.load(open(f'{T}/cues.json')); menus = json.load(open(f'{T}/menus.json'))
def run(c):
    r = subprocess.run(c, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-1200:]); sys.exit(1)
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
def pos(n, k, atraso=1.2):  # início da frase k no segmento montado do bloco n (mesma regra da montagem técnica)
    c = cues[str(n)]; t = c['t'] + [c['dur']]
    j = json.load(open(f'{T}/rec/b{n:02d}.json')); mn = {a: b for a, b in menus[str(n)]}; marca = {m['k']: m['t'] for m in j['marcas']}; p = []
    for i in range(len(c['t'])):
        nat = atraso + t[i] if i == 0 else p[-1] + (t[i] - t[i - 1])
        if i in marca: nat = max(nat, atraso + marca[i] + (2.6 if mn.get(i) else 0.4) - 0.3)
        p.append(nat)
    return p[k]
# corte: lista de pedaços (bloco, frase, segundos de origem, atraso extra) ou ('img', arquivo)
CORTES = [
    [('img', 'arte/abertura.png')],
    [(2, 4, 4.0, 0.5), (2, 8, 5.0, 0.3)],
    [(5, 1, 6.0, 1.0), (5, 5, 5.0, 0.5)],
    [(6, 1, 13.0, 0.5)],
    [(7, 1, 3.5, 0.0), (7, 5, 4.0, 0.0)],
    [('img', '../tec/arte/app-campo.png'), ('img', '../tec/arte/whatsapp.png')],
    [(8, 1, 6.0, 0.5), (8, 6, 7.5, 0.0)],
    [(9, 0, 4.0, 4.5), (9, 5, 4.0, 3.5)],
    [(11, 5, 3.5, 0.5), (11, 8, 4.0, 3.5)],
    [(12, 1, 7.0, 0.5)],
    [(13, 0, 4.0, 1.0), (13, 3, 7.0, 0.0)],
    [('img', 'arte/fecho.png')],
]
ad = [dur(f'{D}/audio/c{i + 1:02d}.wav') for i in range(len(CORTES))]
lista = []
for i, cortes in enumerate(CORTES):
    alvo = ad[i] + 0.45; partes = []
    pesos = [(c[2] if c[0] != 'img' else 1.0) for c in cortes]; tot = sum(pesos)
    for j, c in enumerate(cortes):
        d_out = alvo * pesos[j] / tot; f = f'{OUT}/c{i + 1:02d}_{j}.mp4'
        if c[0] == 'img':
            run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-framerate', str(FPS), '-t', f'{d_out:.3f}', '-i', f'{D}/{c[1]}', '-vf', "scale=1920:1080,zoompan=z='min(zoom+0.0006,1.06)':d=1:s=1920x1080:fps=30,format=yuv420p", '-t', f'{d_out:.3f}', '-an', '-c:v', 'libx264', '-preset', 'fast', '-crf', '20', f])
        else:
            n, k, src, ex = c; ini = max(5.4, pos(n, k) + ex); vel = src / d_out
            run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{ini:.2f}', '-t', f'{src:.2f}', '-i', f'{T}/seg/b{n:02d}.mp4', '-vf', f"setpts=PTS/{vel:.4f},fps={FPS},zoompan=z='min(1+0.0016*on,1.10)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps={FPS},format=yuv420p", '-an', '-t', f'{d_out:.3f}', '-c:v', 'libx264', '-preset', 'fast', '-crf', '20', f])
        partes.append(f)
    open(f'{OUT}/l.txt', 'w').write(''.join(f"file '{x}'\n" for x in partes))
    run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{OUT}/l.txt', '-i', f'{D}/audio/c{i + 1:02d}.wav', '-filter_complex', f'[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=150|150,apad,atrim=0:{alvo:.3f}[a]', '-map', '0:v', '-map', '[a]', '-t', f'{alvo:.3f}', '-c:v', 'libx264', '-preset', 'fast', '-crf', '20', '-video_track_timescale', '15360', '-c:a', 'aac', '-b:a', '160k', f'{OUT}/c{i + 1:02d}.mp4'])
    lista.append(f'{OUT}/c{i + 1:02d}.mp4')
open(f'{OUT}/lista.txt', 'w').write(''.join(f"file '{x}'\n" for x in lista))
run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{OUT}/lista.txt', '-c', 'copy', f'{D}/express-sem-trilha.mp4'])
total = dur(f'{D}/express-sem-trilha.mp4'); cortes_t = []; acc = 0
for f in lista[:-1]: acc += dur(f); cortes_t.append(acc)
json.dump({'duracoes': [dur(f) for f in lista]}, open(f'{D}/tempos.json', 'w'))
sel = [cortes_t[0], cortes_t[3], cortes_t[6], cortes_t[-1]]
run(['python3', '/home/user/arato-instagram/scripts/trilha-sintetica.py', f'{D}/trilha.wav', f'{total:.2f}', ','.join(f'{x:.2f}' for x in sel)])
run(['ffmpeg', '-y', '-v', 'error', '-i', f'{D}/express-sem-trilha.mp4', '-i', f'{D}/trilha.wav', '-filter_complex', f'[1:a]volume=0.16,afade=t=out:st={total - 2:.2f}:d=2[m];[0:a][m]amix=inputs=2:normalize=0:duration=first[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', f'{D}/express.mp4'])
print('ok', round(total, 1), 's')
