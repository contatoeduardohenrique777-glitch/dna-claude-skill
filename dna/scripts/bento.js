// Organiza os blocos da página de componentes em bento grid.
// Uso: passar este código em use_figma trocando PAGE_ID. Pode rodar quantas vezes for preciso.
const page = await figma.getNodeByIdAsync("PAGE_ID");
if (!page || page.type !== 'PAGE') return { erro: 'página não encontrada' };
await figma.setCurrentPageAsync(page);

const GAP = 120;      // espaço entre blocos (cabe o título da Section)
const PAD = 80;       // respiro interno da Section
const RATIO = 1.6;    // proporção da composição final (paisagem)

const blocos = page.children
  .filter(n => n.type === 'SECTION' || n.type === 'FRAME')
  .map(node => {
    let w = node.width, h = node.height;
    // Section: mede pelo conteúdo, para um esticamento anterior não acumular.
    if (node.type === 'SECTION' && node.children.length) {
      w = Math.max(...node.children.map(c => c.x + c.width)) + PAD;
      h = Math.max(...node.children.map(c => c.y + c.height)) + PAD;
    }
    return { node, w: Math.ceil(w), h: Math.ceil(h) };
  });
if (!blocos.length) return { erro: 'nenhum bloco na página' };

// Fundamentos abre a composição (canto superior esquerdo); o resto vai do mais alto ao mais baixo.
const abre = b => /fundamentos/i.test(b.node.name) ? 1 : 0;
blocos.sort((a, b) => abre(b) - abre(a) || b.h - a.h || b.w - a.w);

function montar(maxW) {
  const linhas = [];
  for (const b of blocos) {
    let col = null;
    // 1) empilha embaixo de um bloco menor, se couber na altura da linha
    for (const l of linhas) {
      col = l.cols.find(c => {
        const novaLargura = l.w - c.w + Math.max(c.w, b.w);
        return c.h + GAP + b.h <= l.h && novaLargura <= maxW;
      });
      if (col) {
        const nw = Math.max(col.w, b.w);
        l.w += nw - col.w; col.w = nw; col.h += GAP + b.h; col.itens.push(b);
        break;
      }
    }
    if (col) continue;
    // 2) nova coluna numa linha com largura sobrando
    let l = linhas.find(l => l.w + GAP + b.w <= maxW && b.h <= l.h);
    if (l) { l.cols.push({ w: b.w, h: b.h, itens: [b] }); l.w += GAP + b.w; continue; }
    // 3) nova linha
    linhas.push({ w: b.w, h: b.h, cols: [{ w: b.w, h: b.h, itens: [b] }] });
  }
  const W = Math.max(...linhas.map(l => l.w));
  const H = linhas.reduce((s, l) => s + l.h, 0) + GAP * (linhas.length - 1);
  const vazio = 1 - blocos.reduce((s, b) => s + b.w * b.h, 0) / (W * H);
  return { linhas, W, H, nota: Math.abs(Math.log(W / H / RATIO)) + vazio };
}

const minW = Math.max(...blocos.map(b => b.w));
const somaW = blocos.reduce((s, b) => s + b.w + GAP, 0);
let melhor = null;
for (let w = minW; w <= somaW; w += 100) {
  const r = montar(w);
  if (!melhor || r.nota < melhor.nota) melhor = r;
}

// Posiciona e estica para as bordas fecharem alinhadas.
let y = 0;
for (const l of melhor.linhas) {
  const sobraW = (melhor.W - l.w) / l.cols.length;
  let x = 0;
  for (const c of l.cols) {
    const largura = c.w + sobraW;
    let cy = y;
    c.itens.forEach((b, i) => {
      const altura = i === c.itens.length - 1 ? y + l.h - cy : b.h;
      b.node.x = x; b.node.y = cy;
      if (b.node.type === 'SECTION') b.node.resizeWithoutConstraints(largura, altura);
      cy += altura + GAP;
    });
    x += largura + GAP;
  }
  y += l.h + GAP;
}

return {
  composicao: `${Math.round(melhor.W)}x${Math.round(melhor.H)}`,
  linhas: melhor.linhas.map(l => l.cols.map(c => c.itens.map(b => b.node.name))),
  mutatedNodeIds: blocos.map(b => b.node.id)
};
