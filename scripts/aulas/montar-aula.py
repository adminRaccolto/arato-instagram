"""Monta a videoaula: abertura + gravação (cortada) + locuções sincronizadas + encerramento.
Uso: python3 montar-aula.py tempos.json pasta_audio "Aula 01" "Cadastrando o produtor" saida.mp4"""
import json, subprocess, sys, os
tempos, pasta_audio, numero, titulo, saida = sys.argv[1:6]
T = json.load(open(tempos))
D = os.path.dirname(os.path.abspath(tempos))
ABERTURA, ENCERRA = 3.0, 3.5

# cartões de abertura e encerramento
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cartoes
cartoes.gerar(numero, titulo, D)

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
