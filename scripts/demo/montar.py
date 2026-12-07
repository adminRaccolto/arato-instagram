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
    c = cues[str(n)]
    ini = (j['tIni'] - j['tCtx']) / 1000 - atraso + 0.15
    dur = c['dur'] + atraso + 0.7
    a_ms = int(atraso * 1000)
    rot = f'{D}/arte/rot{n:02d}.png'
    inputs = ['-ss', f'{max(0, ini):.2f}', '-t', f'{dur:.2f}', '-i', j['video'], '-i', f'{D}/audio/b{n:02d}.wav', '-loop', '1', '-t', f'{dur:.2f}', '-i', rot]
    v = f'[0:v]scale=1920:1080,fps={FPS},setpts=PTS-STARTPTS'
    extra = ''
    if n == 2:  # zoom no chat da Olívia a partir da pergunta
        t = c['t'][5] + atraso - 0.5
        v += f"[base];[base]split[b1][b2];[b2]crop=400:560:1520:520,scale=-2:1000,pad=1920:1080:(ow-iw)/2:40:color=0x0B2D50[z];[b1][z]overlay=0:0:enable='gte(t,{t:.2f})'"
    if n == 7:  # artes App Campo e WhatsApp sobre a tela
        t1 = c['t'][5] + atraso; t2 = c['t'][7] + atraso
        inputs += ['-loop', '1', '-t', f'{dur:.2f}', '-i', f'{D}/arte/app-campo.png', '-loop', '1', '-t', f'{dur:.2f}', '-i', f'{D}/arte/whatsapp.png']
        v += f"[base];[base][3:v]overlay=0:0:enable='between(t,{t1:.2f},{t2:.2f})'[b2];[b2][4:v]overlay=0:0:enable='gte(t,{t2:.2f})'"
    v += f"[vv];[2:v]format=rgba,fade=in:st=0.3:d=0.4:alpha=1,fade=out:st=4.5:d=0.5:alpha=1[r];[vv][r]overlay=40:118:enable='lt(t,5.2)',format=yuv420p[v]"
    a = f'[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay={a_ms}|{a_ms},apad,atrim=0:{dur:.2f}[au]'
    run(['ffmpeg', '-y', '-v', 'error'] + inputs + ['-filter_complex', v + ';' + a, '-map', '[v]', '-map', '[au]', '-t', f'{dur:.2f}',
         '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', f'{OUT}/b{n:02d}.mp4'])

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
