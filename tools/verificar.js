// Verificador do Chillmoon: rode "node tools/verificar.js" antes de publicar.
// Acusa referências a coisas que não existem, cadastros repetidos e erros de sintaxe.
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const scripts = [...html.matchAll(/<script[^>]*src=["']\.?\/?(scripts\/[^"'?]+)/g)].map(m => m[1]);

// Remove comentários sem confundir com "//" dentro de textos
function semComentarios(s) {
  return s.replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\*[\s\S]*?\*\/|\/\/[^\n]*|(\/(?![*\/])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^\/\\\n])+\/[gimsuy]*)/g,
    (m, texto, regex) => texto || regex || m.replace(/[^\n]/g, ''));
}

const grupos = ['pkmn', 'move', 'ability', 'item', 'areas'];
const definidos = Object.fromEntries(grupos.map(g => [g, new Map()]));
const problemas = [], fontes = {};
for (const arq of scripts) {
  const bruto = fs.readFileSync(path.join(raiz, arq), 'utf8');
  try { new vm.Script(bruto, { filename: arq }); } catch (e) { problemas.push(`${arq}: erro de sintaxe: ${e.message}`); }
  fontes[arq] = semComentarios(bruto);
  fontes[arq].split('\n').forEach((linha, i) => {
    const m = linha.match(/^(pkmn|move|ability|item|areas)\.(\w+)\s*=(?!=)/);
    if (!m) return;
    const [, g, nome] = m, onde = `${arq}:${i + 1}`;
    if (definidos[g].has(nome)) problemas.push(`${onde}: ${g}.${nome} cadastrado duas vezes (antes em ${definidos[g].get(nome)})`);
    else definidos[g].set(nome, onde);
  });
}
const dados = /(Dictionary|gyms|mythicTrades)\.js$/; // onde toda referência precisa existir
for (const arq of scripts.filter(a => dados.test(a))) {
  fontes[arq].split('\n').forEach((linha, i) => {
    const limpa = linha.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g, '""');
    for (const m of limpa.matchAll(/(?<![.\w])(pkmn|move|ability|item)\.([A-Za-z_]\w*)/g))
      if (!definidos[m[1]].has(m[2])) problemas.push(`${arq}:${i + 1}: ${m[1]}.${m[2]} não existe`);
  });
}
console.log(problemas.length ? problemas.join('\n') + `\n\n${problemas.length} problema(s).` : 'Tudo certo.');
process.exit(problemas.length ? 1 : 0);
