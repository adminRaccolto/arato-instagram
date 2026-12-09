#!/usr/bin/env python3
# Legendas (SRT) e capítulos da apresentação técnica, com as mesmas posições usadas na montagem.
import json, re, subprocess, os
D = os.path.dirname(os.path.abspath(__file__)); SEG = f'{D}/seg'
cues = json.load(open(f'{D}/cues.json')); menus = json.load(open(f'{D}/menus.json'))
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
nomes = {b['n']: b['nome'] for b in json.load(open(f'{D}/blocos.json'))}
def posicoes(n, atraso=1.2):
    c = cues[str(n)]; t = c['t'] + [c['dur']]
    if n in (1, 15): return [(0.8 + t[i], 0.8 + t[i + 1] - 0.15) for i in range(len(c['t']))]
    j = json.load(open(f'{D}/rec/b{n:02d}.json')); mn = {k: m for k, m in menus[str(n)]}; marca = {m['k']: m['t'] for m in j['marcas']}; pos = []
    for i in range(len(c['t'])):
        nat = atraso + t[i] if i == 0 else pos[-1] + (t[i] - t[i - 1])
        if i in marca: nat = max(nat, atraso + marca[i] + (2.6 if mn.get(i) else 0.4) - 0.3)
        pos.append(nat)
    return [(pos[i], pos[i] + (t[i + 1] - t[i]) - 0.15) for i in range(len(c['t']))]
def quebra(txt, ini, fim, maxc=84):
    pal = txt.split(); ped = []; cur = ''
    for w in pal:
        if len(cur) + len(w) + 1 > maxc and cur: ped.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    ped.append(cur); tot = sum(len(p) for p in ped); out = []; t = ini
    for p in ped: d = (fim - ini) * len(p) / tot; out.append((t, t + d, p)); t += d
    return out
def linhas(p, w=42):
    if len(p) <= w: return p
    m = p.rfind(' ', 0, len(p) // 2 + 6); return p[:m] + '\n' + p[m + 1:]
ts = lambda s: f'{int(s // 3600):02d}:{int(s % 3600 // 60):02d}:{int(s % 60):02d},{int(s * 1000 % 1000):03d}'
off = 0; itens = []; caps = []
for n in range(1, 16):
    c = cues[str(n)]; caps.append((off, nomes[n]))
    for (a, b), f in zip(posicoes(n), c['frases']): itens += [(off + x, off + y, z) for x, y, z in quebra(f, a, b)]
    off += dur(f'{SEG}/b{n:02d}.mp4')
fix = []
for a, b, t in itens:
    if fix and (b - a < 0.9 or len(t) < 14) and len(fix[-1][2]) + len(t) < 84: fix[-1] = (fix[-1][0], max(b, fix[-1][1]), fix[-1][2] + ' ' + t)
    else: fix.append((a, max(b, a + 0.9), t))
for i in range(len(fix) - 1):
    if fix[i][1] > fix[i + 1][0] - 0.05: fix[i] = (fix[i][0], fix[i + 1][0] - 0.05, fix[i][2])
with open(f'{D}/apresentacao-tecnica.srt', 'w') as fh:
    for i, (a, b, t) in enumerate(fix, 1): fh.write(f'{i}\n{ts(a)} --> {ts(b)}\n{linhas(t)}\n\n')
with open(f'{D}/capitulos.txt', 'w') as fh:
    for a, n in caps: fh.write(f'{int(a // 60)}:{int(a % 60):02d} {n}\n')
print(len(fix), 'legendas;', round(off, 1), 's'); print(open(f'{D}/capitulos.txt').read())
