# Extração do DNA (modo biblioteca, parte 1)

Objetivo: sair das telas do designer com um retrato **numérico e exato** do estilo, mais a lista de padrões que se repetem e devem virar componentes. Nada é criado no arquivo nesta fase.

## 1. Reconhecimento

1. Com o `fileKey`, chame `get_metadata` sem `nodeId` para listar as páginas.
2. Identifique as telas base: as que vieram no link (node-id) ou os frames de topo que o usuário indicar. Se houver dúvida sobre quais telas são "do designer" e quais são rascunho, pergunte.
3. Veja o que já existe: variables, styles e componentes locais (scripts de inspeção da skill `figma-use`, seção 9). Se o designer já começou alguma variable ou componente, **parta do que existe** e não duplique.
4. Tire um screenshot de cada tela base (`get_screenshot`, `maxDimension` 2048 para ver detalhe) e estude a composição: hierarquia, ritmo vertical entre seções, alinhamento ao grid, sobreposições, uso de imagem, densidade.

## 2. Auditoria numérica

Rode o script abaixo com `use_figma` (só lendo) para cada tela base, trocando `NODE_ID`. Ele conta a frequência de cada valor. **Valores frequentes são tokens. Valores raros são exceções ou acidentes.**

```js
const root = await figma.getNodeByIdAsync("NODE_ID");
if (!root) return { erro: "nó não encontrado" };
const S = { cores_fundo:{}, cores_texto:{}, cores_borda:{}, gradientes:{}, tipografia:{}, padding:{}, gap:{}, raio:{}, borda:{}, sombras:{}, larguras_fixas:{}, alturas_controles:{} };
const inc = (o,k)=>{ o[k]=(o[k]||0)+1 };
const hex = c => '#'+[c.r,c.g,c.b].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('').toUpperCase();
const op = o => (o!==undefined && o<1) ? ` @${Math.round(o*100)}%` : '';
const bound = n => n.boundVariables && Object.keys(n.boundVariables).length ? ' [var]' : '';
function walk(n){
  if (n.visible === false) return;
  if ('fills' in n && Array.isArray(n.fills)) for (const f of n.fills) {
    if (f.visible === false) continue;
    if (f.type === 'SOLID') inc(n.type==='TEXT' ? S.cores_texto : S.cores_fundo, hex(f.color)+op(f.opacity)+bound(n));
    else if (f.type.startsWith('GRADIENT')) inc(S.gradientes, f.type+': '+f.gradientStops.map(s=>hex(s.color)+op(s.color.a)+' '+Math.round(s.position*100)+'%').join(' → '));
  }
  if ('strokes' in n && Array.isArray(n.strokes) && n.strokes.length) for (const s of n.strokes) if (s.type==='SOLID' && s.visible!==false) {
    inc(S.cores_borda, hex(s.color)+op(s.opacity));
    inc(S.borda, (n.strokeWeight===figma.mixed?'misto':n.strokeWeight+'px')+' '+n.strokeAlign);
  }
  if (n.type === 'TEXT') {
    const segs = n.getStyledTextSegments(['fontName','fontSize','lineHeight','letterSpacing','textCase']);
    for (const s of segs) {
      const lh = s.lineHeight.unit==='AUTO' ? 'auto' : Math.round(s.lineHeight.value*100)/100+(s.lineHeight.unit==='PERCENT'?'%':'px');
      const ls = s.letterSpacing.value ? ` ls ${Math.round(s.letterSpacing.value*100)/100}${s.letterSpacing.unit==='PERCENT'?'%':'px'}` : '';
      const tc = s.textCase && s.textCase!=='ORIGINAL' ? ' '+s.textCase : '';
      inc(S.tipografia, `${s.fontName.family} ${s.fontName.style} ${s.fontSize}px / ${lh}${ls}${tc}`);
    }
  }
  if ('layoutMode' in n && n.layoutMode !== 'NONE') {
    inc(S.padding, `${n.paddingTop} ${n.paddingRight} ${n.paddingBottom} ${n.paddingLeft}`);
    if (n.primaryAxisAlignItems !== 'SPACE_BETWEEN') inc(S.gap, `${n.layoutMode==='HORIZONTAL'?'H':'V'} ${n.itemSpacing}`);
    if (n.height <= 64 && n.layoutMode==='HORIZONTAL' && 'children' in n && n.children.some(c=>c.type==='TEXT')) inc(S.alturas_controles, Math.round(n.height)+'px');
  }
  if ('cornerRadius' in n) {
    const r = n.cornerRadius === figma.mixed ? [n.topLeftRadius,n.topRightRadius,n.bottomRightRadius,n.bottomLeftRadius].join('/') : n.cornerRadius;
    if (r) inc(S.raio, String(r));
  }
  if ('effects' in n) for (const e of n.effects) if (e.visible !== false) {
    if (e.type==='DROP_SHADOW' || e.type==='INNER_SHADOW') inc(S.sombras, `${e.type} x${e.offset.x} y${e.offset.y} blur${e.radius} spread${e.spread||0} ${hex(e.color)}${op(e.color.a)}`);
    else inc(S.sombras, `${e.type} ${e.radius}`);
  }
  if ((n.type==='FRAME'||n.type==='INSTANCE') && n.parent && n.parent.id===root.id) inc(S.larguras_fixas, Math.round(n.width)+'px');
  if ('children' in n) for (const c of n.children) walk(c);
}
walk(root);
const ord = o => Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,40);
return { tela: root.name, tamanho: `${Math.round(root.width)}x${Math.round(root.height)}`, ...Object.fromEntries(Object.entries(S).map(([k,v])=>[k, ord(v)])) };
```

Se o retorno ficar grande demais (telas muito longas), rode o script por seção (cada filho direto da tela) e some os resultados.

Medidas que o script não pega e que você deve conferir à mão nos nós relevantes:
- **Distância entre seções** (ritmo vertical da página): o `itemSpacing` do frame raiz ou as diferenças de `y` entre as seções, se a raiz não tiver auto-layout.
- **Grid/container:** largura do conteúdo, margens laterais, colunas (`layoutGrids` da tela).
- **Sobreposições:** cards que saem de um container ou ficam sobre imagem. Registre o deslocamento (ex.: "card sobe 80px sobre o hero") e o efeito usado (sombra, blur de fundo, borda).
- **Ícones:** biblioteca/estilo (outline ou filled, espessura do traço), tamanhos usados e a relação com o texto ao lado.
- **Imagens:** raio, proporção, tratamento (overlay, gradiente, p&b).

## 3. Da contagem aos tokens

Organize os valores em escalas:

- **Cores:** agrupe por papel (fundo da página, superfície/card, superfície elevada, texto principal, texto secundário, texto sobre cor, marca/primária, bordas, estados). Cada papel recebe um nome semântico. Guarde o hex exato, sem "arredondar" para outra cor.
- **Espaçamento:** junte todos os valores de padding e gap, ordene e veja a escala que aparece (ex.: 4, 8, 12, 16, 24, 32, 48, 80). Se o designer trabalha numa base (4 ou 8), registre. Valores fora da base que se repetem são tokens também.
- **Tipografia:** cada combinação frequente de família + peso + tamanho + entrelinha + espaçamento entre letras vira um estilo (Display, H1, H2, Body, Caption, Label, Button...). Nomeie pelo papel na tela, não pelo tamanho.
- **Raio, borda, sombra:** escalas curtas com nomes (sm/md/lg ou pelo papel: `raio/botao`, `raio/card`).
- **Tamanhos de controle:** alturas de botão/input (ex.: 40 e 48), tamanhos de ícone.

## 4. Candidatos a componente

Procure tudo o que **se repete** ou que **certamente vai se repetir** em outras telas:

- Repetição literal: mesma estrutura de camadas aparecendo 2 ou mais vezes (cards de lista, itens de menu, botões, tags, avatares).
- Mesma função com variação: botão primário e botão secundário são um componente com variante `Tipo`, não dois componentes.
- Elementos únicos mas estruturais: header/nav, footer, barra lateral de dashboard, cabeçalho de seção (eyebrow + título + texto). Vão aparecer em todas as telas.
- Átomos dentro de moléculas: o ícone dentro do card, o badge dentro do item, o botão dentro do header. Componha componentes a partir de outros componentes.

Para cada candidato, anote: nome, onde aparece (node IDs), variantes visíveis, variantes que **vão faltar** (estados hover/pressed/disabled/focus, tamanhos, com/sem ícone) e as propriedades úteis (texto editável, ícone trocável, mostrar/ocultar).

## 5. Inconsistências

Liste à parte os valores que parecem acidentais: 23px onde o padrão é 24, dois cinzas quase iguais (#F4F4F5 e #F5F5F5), um texto de 15px onde todos os outros do mesmo papel têm 16. Para cada um, sugira o valor do padrão. **Não corrija nada sozinho:** o designer decide.

## 6. Apresentação (ponto de aprovação 1)

Mostre ao designer, de forma enxuta:

1. **DNA em uma frase:** a personalidade visual (ex.: "escuro, denso, cantos de 20px, cards de vidro sobrepostos ao hero, acento laranja usado só em CTA").
2. **Tokens:** tabelas curtas de cores, tipografia, espaçamento, raios, sombras.
3. **Regras de composição:** ritmo entre seções, grid, padrões de sobreposição, alinhamentos.
4. **Componentes propostos:** lista com variantes e estados previstos.
5. **Inconsistências:** com a sugestão de cada uma.
6. **Decisões em aberto:** o que não dá para tirar das telas (ex.: "não existe cor de erro; sugiro #E5484D, derivada do vermelho do badge").

Depois do ok, crie a página `🧩 Componentes` com a Section `📖 DNA do projeto` e grave nela o registro completo (e no `DNA.md`, se houver pasta do projeto), com `Etapa: análise aprovada`. Ele precisa bastar para uma conversa nova construir a biblioteca sem reanalisar: valores exatos dos tokens, regras de composição, componentes com variantes e os node IDs de origem, e as decisões tomadas sobre inconsistências. Então sugira a conversa nova (veja "Economia de contexto" no `SKILL.md`). Se o designer preferir continuar aqui, siga para `references/biblioteca.md`.
