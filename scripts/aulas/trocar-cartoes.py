"""Troca os cartões de abertura (3,0 s) e encerramento (3,5 s) de uma videoaula já montada pelos cartões atuais.
Uso: python3 trocar-cartoes.py video.mp4 "Aula 01" "Cadastrando o produtor" """
import os, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cartoes
video, numero, titulo = sys.argv[1:4]
D = tempfile.mkdtemp(dir=os.environ.get('TMPDIR'))
cartoes.gerar(numero, titulo, D)
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]))
fim = dur - 3.5
saida = video + '.novo.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', video, '-loop', '1', '-i', f'{D}/card-abertura.png', '-loop', '1', '-i', f'{D}/card-final.png',
  '-filter_complex', f"[1:v]format=yuva420p,trim=0:3.0,setpts=PTS-STARTPTS[a];[2:v]format=yuva420p,trim=0:3.6,setpts=PTS-STARTPTS+{fim}/TB,fade=t=in:st={fim}:d=0.4:alpha=1[c];"
  f"[0:v][a]overlay=0:0:eof_action=pass[t];[t][c]overlay=0:0:eof_action=pass,format=yuv420p[v]",
  '-map', '[v]', '-map', '0:a', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-c:a', 'copy', '-movflags', '+faststart', saida], check=True)
os.replace(saida, video)
print(video)
