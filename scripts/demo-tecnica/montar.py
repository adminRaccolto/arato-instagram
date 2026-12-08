#!/usr/bin/env python3
# Monta a demonstração: abertura (clone) + 13 blocos de tela com locução + fecho (clone + cartão).
import json, subprocess, os, sys
D = os.path.dirname(os.path.abspath(__file__))
cues = json.load(open(f'{D}/cues.json'))
import subprocess as _sp
_sp.run(['node','-e',"const b=require('./blocos-acoes'); const o={}; for (const n in b) o[n]=b[n].passos.map(([k,a])=>[k, /^async h => \\{ (await (fechaModal\\(h\\)|h\\.p\\.keyboard\\.press\\('Escape'\\)); .{0,160})?await h\\.menu\\(/.test(a.toString())]); require('fs').writeFileSync('menus.json', JSON.stringify(o));"], cwd=D, check=True)
OUT = f'{D}/seg'; os.makedirs(OUT, exist_ok=True)
FPS = 30
def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-1500:]); sys.exit(1)

def cartela(n, img):
    c = cues[str(n)]; dur = c['dur'] + 1.6
    run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-framerate', str(FPS), '-t', f'{dur:.2f}', '-i', f'{D}/arte/{img}.png', '-i', f'{D}/audio/b{n:02d}.wav',
         '-filter_complex', f'[0:v]format=yuv420p,fade=in:st=0:d=0.6[v];[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=800|800,apad,atrim=0:{dur:.2f}[au]',
         '-map', '[v]', '-map', '[au]', '-t', f'{dur:.2f}', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-video_track_timescale', '15360', '-c:a', 'aac', '-b:a', '160k', f'{OUT}/b{n:02d}.mp4'])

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
    if n == 14: dur = max(dur, vid_len)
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
    if n == 14:
        tz = pos[2] + 2.5
        v += f"[base];[base]split[b1][b2];[b2]crop=400:560:1520:520,scale=-2:1000,pad=1920:1080:(ow-iw)/2:40:color=0x0B2D50[z];[b1][z]overlay=0:0:enable='gte(t,{tz:.2f})'"
    if n == 7:
        t1 = pos[8]; t2 = pos[10]
        inputs += ['-loop', '1', '-t', f'{dur:.2f}', '-i', f'{D}/arte/app-campo.png', '-loop', '1', '-t', f'{dur:.2f}', '-i', f'{D}/arte/whatsapp.png']
        v += f"[base];[base][3:v]overlay=0:0:enable='between(t,{t1:.2f},{t2:.2f})'[b2];[b2][4:v]overlay=0:0:enable='gte(t,{t2:.2f})'"
    v += f"[vv];[2:v]format=rgba,fade=in:st=0.3:d=0.4:alpha=1,fade=out:st=4.5:d=0.5:alpha=1[r];[vv][r]overlay=40:118:enable='lt(t,5.2)',format=yuv420p[v]"
    run(['ffmpeg', '-y', '-v', 'error'] + inputs + ['-filter_complex', v, '-map', '[v]', '-map', '1:a', '-t', f'{dur:.2f}',
         '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-video_track_timescale', '15360', '-c:a', 'aac', '-b:a', '160k', f'{OUT}/b{n:02d}.mp4'])
    print(f'  b{n:02d}: {dur:.1f}s (fala {c["dur"]:.1f}s, folga {dur - c["dur"]:.1f}s)')

if __name__ == '__main__':
    so = sys.argv[1:]
    if not so or 'cartelas' in so: cartela(1, 'abertura'); cartela(15, 'fecho')
    for n in range(2, 15):
        if (not so or str(n) in so) and os.path.exists(f'{D}/rec/b{n:02d}.json'):
            bloco(n); print('bloco', n, 'ok')
    if not so or 'final' in so:
        lista = [f'b{n:02d}' for n in range(1, 16)]
        open(f'{OUT}/lista.txt', 'w').write(''.join(f"file '{OUT}/{x}.mp4'\n" for x in lista))
        run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{OUT}/lista.txt', '-c', 'copy', f'{D}/apresentacao-tecnica-arato.mp4'])
        print('final ok')
