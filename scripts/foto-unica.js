// Regra do Gino (08/12/2026): NÃO repetir imagem. Cada foto (fotos/**) entra em uma única peça.
// O registro de uso é o próprio repositório: todo JSON de peça (stories/, planejamento/, posts/...) e os roteiros em scripts/*.js.
//
// Uso como checagem (os renderizadores chamam): require('./foto-unica').checar(objetoDoJson, caminhoDoJson)
//   → erro se alguma foto da peça já aparece em OUTRA peça. Exceção só com aval do Gino: "repetir": true no JSON.
// Uso no terminal, antes de escolher foto:  node scripts/foto-unica.js   → lista fotos LIVRES e USADAS (com onde).
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const CHAVES = ['foto', 'fotoCenas', 'rosto'];

const norm = f => {
  let k = String(f).replace(/^fotos\//, '').replace(/\.(jpe?g|png)$/i, '');
  return k.includes('/') ? k : 'unsplash/' + k;
};

function arquivos(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'videos', 'marca'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) arquivos(p, out);
    else if (/\.(json|js)$/.test(e.name) && !/package(-lock)?\.json|biblioteca\.json|catalogo\.json|foto-unica\.js/.test(e.name)) out.push(p);
  }
  return out;
}

// mapa foto → [arquivos onde aparece]
function usos() {
  const m = new Map();
  const re = new RegExp(`["']?(?:${CHAVES.join('|')})["']?\\s*:\\s*["']([^"']+)["']`, 'g');
  for (const a of arquivos(ROOT)) {
    const txt = fs.readFileSync(a, 'utf8');
    for (const x of txt.matchAll(re)) {
      if (!x[1] || /[${}/]$|\$\{/.test(x[1])) continue; // ignora caminhos montados no código
      const k = norm(x[1]);
      if (!m.has(k)) m.set(k, new Set());
      m.get(k).add(path.relative(ROOT, a));
    }
  }
  return m;
}

function fotosDaPeca(o, acc = new Set()) {
  if (Array.isArray(o)) o.forEach(x => fotosDaPeca(x, acc));
  else if (o && typeof o === 'object')
    for (const [k, v] of Object.entries(o)) {
      if (CHAVES.includes(k) && typeof v === 'string') acc.add(norm(v));
      else fotosDaPeca(v, acc);
    }
  return acc;
}

function checar(peca, arq) {
  if (peca.repetir === true) return;
  const eu = path.relative(ROOT, path.resolve(arq)), m = usos(), erros = [];
  for (const f of fotosDaPeca(peca)) {
    const outros = [...(m.get(f) || [])].filter(a => a !== eu && a !== eu.replace(/\.json$/, '.legenda.txt'));
    if (outros.length) erros.push(`  ${f}  → já usada em: ${outros.join(', ')}`);
  }
  if (erros.length) {
    console.error(`\nFOTO REPETIDA em ${eu} (regra do Gino: não repetir imagem). Troque por uma foto livre (node scripts/foto-unica.js):\n${erros.join('\n')}\n`);
    process.exit(2);
  }
}

if (require.main === module) {
  const m = usos(), todas = [];
  (function lista(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) lista(p); else if (/\.(jpe?g|png)$/i.test(e.name)) todas.push(norm(path.relative(path.join(ROOT, 'fotos'), p)));
    }
  })(path.join(ROOT, 'fotos'));
  const livres = todas.filter(f => !m.has(f) && !f.startsWith('gino/'));
  console.log(`LIVRES (${livres.length}):\n  ` + livres.sort().join('\n  '));
  console.log(`\nUSADAS (${[...m.keys()].length}):`);
  for (const [f, s] of [...m].sort()) console.log(`  ${f}  ← ${[...s].join(', ')}`);
}

module.exports = { checar, usos, norm };
