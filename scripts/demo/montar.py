#!/usr/bin/env python3
# Monta a demonstração: abertura (clone) + 13 blocos de tela com locução + fecho (clone + cartão).
import json, subprocess, os, sys
D = os.path.dirname(os.path.abspath(__file__))
cues = json.load(open(f'{D}/cues.json'))
OUT = f'{D}/seg'; os.makedirs(OUT, exist_ok=True)
FPS = 30
def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-1500:]); sys.exit(1)

def avatar(nome, painel):
    run(['ffmpeg', '-y', '-v', 'error', '-i', f'{D}/{nome}.mp4', '-i', f'{D}/arte/{painel}.png', '-filter_complex',
         f'[0:v]scale=-2:1080,crop=603:1080,fps={FPS}[a];[1:v][a]overlay=1317:0,format=yuv420p[v];[0:a]aresample=48000,aformat=channel_layouts=stereo[au]',
         '-map', '[v]', '-map', '[au]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', f'{OUT}/{nome}.mp4'])

def bloco(n, atraso=1.2):
    j = json.load(open(f'{D}/rec/b{n:02d}.json'))
    c = cues[str(n)]; menus = {k: m for k, m in json.load(open(f'{D}/menus.json'))[str(n)]}
    marca = {m['k']: m['t'] for m in j['marcas']}
    ini = (j['tIni'] - j['tCtx']) / 1000 - atraso + 0.15
    vid_len = (j['tFim'] - j['tIni']) / 1000 + atraso
    # posiciona cada frase: no ritmo natural, mas nunca antes de a tela chegar nela
    t = c['t'] + [c['dur']]; pos = []; prev = None
    for i in range(len(c['t'])):
        nat = atraso + t[i] if prev is None else pos[-1] + (t[i] - t[i - 1])
        alvo = nat
        if i in marca: alvo = max(nat, atraso + marca[i] + (2.6 if menus.get(i) else 0.4) - 0.3)
        pos.append(alvo); prev = i
    dur = pos[-1] + (c['dur'] - t[len(c['t']) - 1]) + 0.7
    # áudio do bloco: cada frase recortada e colocada na sua posição (arquivo intermediário)
    sr = 48000; import wave, array
    w = wave.open(f'{D}/audio/b{n:02d}.wav'); fr = w.getframerate(); ch = w.getnchannels()
    run(['ffmpeg', '-y', '-v', 'error', '-i', f'{D}/audio/b{n:02d}.wav', '-ar', str(sr), '-ac', '1', '-f', 's16le', f'{OUT}/tmp.raw'])
    src = array.array('h', open(f'{OUT}/tmp.raw', 'rb').read())
    out = array.array('h', bytes(2 * int(dur * sr)))
    for i in range(len(c['t'])):
        a0 = 0 if i == 0 else t[i]; a1 = t[i + 1]; dst = pos[i] - (t[0] if i == 0 else 0)
        seg = src[int(a0 * sr):int(a1 * sr)]; d0 = int(dst * sr)
        out[d0:d0 + len(seg)] = seg[:max(0, len(out) - d0)]
    open(f'{OUT}/tmp.raw', 'wb').write(out.tobytes())
    run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', f'{OUT}/tmp.raw', '-ac', '2', f'{OUT}/a{n:02d}.wav'])
    rot = f'{D}/arte/rot{n:02d}.png'
    inputs = ['-ss', f'{max(0, ini):.2f}', '-i', j['video'], '-i', f'{OUT}/a{n:02d}.wav', '-loop', '1', '-t', f'{dur:.2f}', '-i', rot]
    v = f'[0:v]trim=0:{vid_len:.2f},setpts=PTS-STARTPTS,scale=1920:1080,fps={FPS},tpad=stop_mode=clone:stop_duration=40'
    if n == 2:
        tz = pos[5] - 0.5
        v += f"[base];[base]split[b1][b2];[b2]crop=400:560:1520:520,scale=-2:1000,pad=1920:1080:(ow-iw)/2:40:color=0x0B2D50[z];[b1][z]overlay=0:0:enable='gte(t,{tz:.2f})'"
    if n == 7:
        t1 = pos[5]; t2 = pos[7]
        inputs += ['-loop', '1', '-t', f'{dur:.2f}', '-i', f'{D}/arte/app-campo.png', '-loop', '1', '-t', f'{dur:.2f}', '-i', f'{D}/arte/whatsapp.png']
        v += f"[base];[base][3:v]overlay=0:0:enable='between(t,{t1:.2f},{t2:.2f})'[b2];[b2][4:v]overlay=0:0:enable='gte(t,{t2:.2f})'"
    v += f"[vv];[2:v]format=rgba,fade=in:st=0.3:d=0.4:alpha=1,fade=out:st=4.5:d=0.5:alpha=1[r];[vv][r]overlay=40:118:enable='lt(t,5.2)',format=yuv420p[v]"
    run(['ffmpeg', '-y', '-v', 'error'] + inputs + ['-filter_complex', v, '-map', '[v]', '-map', '1:a', '-t', f'{dur:.2f}',
         '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', f'{OUT}/b{n:02d}.mp4'])
    print(f'  b{n:02d}: {dur:.1f}s (fala {c["dur"]:.1f}s, folga {dur - c["dur"]:.1f}s)')

if __name__ == '__main__':
    so = sys.argv[1:]
    if not so or 'avatar' in so:
        avatar('abertura', 'abertura'); avatar('fecho', 'fecho')
    for n in range(1, 14):
        if (not so or str(n) in so) and os.path.exists(f'{D}/rec/b{n:02d}.json'):
            bloco(n); print('bloco', n, 'ok')
    if not so or 'final' in so:
        lista = ['abertura'] + [f'b{n:02d}' for n in range(1, 14)] + ['fecho']
        open(f'{OUT}/lista.txt', 'w').write(''.join(f"file '{OUT}/{x}.mp4'\n" for x in lista))
        run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{OUT}/lista.txt', '-c', 'copy', f'{D}/demo-arato.mp4'])
        print('final ok')
