# Construção da biblioteca (modo biblioteca, parte 2)

Só comece depois do ponto de aprovação 1. Siga a ordem **fundamentos → átomos → moléculas → organismos**: cada camada se apoia na anterior. Monte uma família de componentes por chamada ao Figma (veja "Economia de contexto" no `SKILL.md`).

## 1. Página e organização

Crie uma página nova chamada **`🧩 Componentes`**. Ela costuma já existir desde o fim da análise, só com o DNA: use-a. Se já houver componentes feitos pelo designer nela, pergunte antes de reorganizar. Cada bloco fica numa **Section** do Figma com título (inclusive o DNA do projeto):

```
🧩 Componentes
├── Fundamentos        ← cores, tipografia, espaçamento, raios e sombras, num bloco só
├── 📖 DNA do projeto  ← registro completo do estilo e a etapa atual, em colunas
├── Blocos de tela     ← composições reutilizáveis (header + hero, painéis, CTA, footer)
├── Ícones
├── Botões
├── Inputs e controles
├── Badges, Tags e Avatares
├── Cards
├── Navegação          ← header, nav, menu, tabs, sidebar, breadcrumb
└── Dashboard          ← (se for produto) tabelas, KPIs, gráficos, filtros
```

Crie só as seções que o projeto usa.

### Layout em bento grid (obrigatório)
O designer quer ver a biblioteca inteira num único enquadramento, sem rolar o canvas. Uma coluna vertical de seções é o formato **errado**. A página é um bento grid em paisagem: blocos lado a lado, os pequenos empilhados para preencher a altura dos grandes, o mesmo espaço entre todos e bordas alinhadas.

- **Dentro de cada Section**, distribua o conteúdo na horizontal (grupos lado a lado, auto-layout com wrap). Evite bloco mais alto que 1,5 vez a largura: em Fundamentos, cores numa coluna e tipografia + espaçamento + raios em outras ao lado.
- **Depois que todas as seções estiverem preenchidas**, rode `scripts/bento.js` com `use_figma` (troque `PAGE_ID`). Ele calcula o encaixe e alinha as bordas; não posicione as seções à mão.
- **Sempre que um bloco crescer** (componente ou variante nova), rode o script de novo para nada se sobrepor.

## 2. Variables (coleções)

Crie as coleções a partir dos tokens aprovados. Use exatamente os valores medidos.

| Coleção | Conteúdo | Scopes |
|---|---|---|
| `Primitivos` | paleta crua (`cinza/900`, `laranja/500`...). Fica escondida da publicação (`hiddenFromPublishing = true`) | nenhum scope de uso direto, só para alias |
| `Cores` | tokens semânticos com alias para os primitivos: `fundo/pagina`, `superficie/card`, `superficie/elevada`, `texto/principal`, `texto/secundario`, `texto/sobre-primaria`, `marca/primaria`, `borda/padrao`, `estado/erro`... | fundos: `FRAME_FILL, SHAPE_FILL`; texto: `TEXT_FILL`; borda: `STROKE_COLOR` |
| `Espaçamento` | `espaco/4`, `espaco/8`, ... (nome = valor, fácil de ler no painel) | `GAP`, `WIDTH_HEIGHT` conforme o uso |
| `Raio` | `raio/sm`, `raio/md`, `raio/card`, `raio/pill` | `CORNER_RADIUS` |
| `Tamanhos` | alturas de controle, tamanhos de ícone, largura do container | `WIDTH_HEIGHT` |
| `Tipografia` (opcional) | tamanhos e entrelinhas como variables `FLOAT`, se for preciso trocar entre desktop e mobile | `FONT_SIZE`, `LINE_HEIGHT` |

Modos: se o projeto tiver tema claro/escuro, crie os modos na coleção `Cores`. Para responsivo, crie modos `Desktop` e `Mobile` em `Espaçamento`/`Tipografia` **só quando** o modo mobile for pedido (veja `mobile.md`).

## 3. Styles

- **Text styles:** um para cada estilo tipográfico aprovado, com nome hierárquico: `Display/XL`, `Título/H1`, `Título/H2`, `Corpo/Regular`, `Corpo/Destaque`, `Legenda`, `Label/Botão`. Confira o nome exato do peso da fonte com `listAvailableFontsAsync()` (ex.: "Semi Bold" e não "SemiBold").
- **Effect styles:** cada sombra/blur do projeto (`Sombra/Card`, `Sombra/Elevada`, `Blur/Vidro`), com os valores medidos.
- **Paint styles:** só se o projeto usar gradientes. Gradiente não vira variable, então vira style (`Gradiente/Hero`).

## 4. Componentes

### Regras de construção
- **Auto-layout em tudo.** Padding e gap ligados às variables de espaçamento; raio ligado a `Raio`; fills e strokes ligados a `Cores`; texto usando os text styles.
- **Component set com variantes** para variações da mesma coisa. Propriedades de variante com nomes claros, em português: `Tipo` (Primário, Secundário, Ghost), `Tamanho` (P, M, G), `Estado` (Padrão, Hover, Pressionado, Desabilitado, Foco), `Ícone` (Nenhum, Esquerda, Direita).
- **Component properties** para o que muda em cada uso: `Texto` (TEXT), `Mostrar ícone` (BOOLEAN), `Ícone` (INSTANCE_SWAP apontando para os ícones da biblioteca).
- **Composição:** moléculas usam instâncias dos átomos (o card usa o botão, o badge e o ícone da biblioteca, nunca cópias).
- **Descrição:** escreva em `description` do component set para que serve e quando usar (1 ou 2 linhas). Isso aparece no painel de componentes.
- **Layout das variantes:** organize em grade legível (linhas = Tipo, colunas = Estado), com espaço uniforme e rótulos.

### Armadilhas da Plugin API
- Depois de `combineAsVariants`, as variantes ficam empilhadas em (0,0): posicione em grade e redimensione o component set.
- Nomeie cada variante como `Tipo=Primário, Estado=Padrão` antes de combinar.
- Crie as component properties no component set (ou no componente avulso) e use em `componentPropertyReferences` a chave **retornada** por `addComponentProperty`, que vem com sufixo `#id`.

### Estados: derive do DNA, não de um padrão genérico
O designer normalmente desenha só o estado padrão. Para os outros estados, **derive a mudança da linguagem que já existe no projeto:**
- Se o projeto usa sobreposição e sombra, o hover pode subir a sombra para o próximo nível da escala.
- Se o projeto é chapado (flat), o hover escurece/clareia a cor de fundo usando um passo vizinho da paleta.
- Foco: anel com a cor de marca, na espessura de borda do projeto.
- Desabilitado: mesma estrutura com opacidade ou com as cores de texto secundário/superfície. Escolha o que combinar com o contraste do projeto.

Liste os estados derivados no resumo de entrega para o designer revisar.

### Estados mínimos por tipo
| Componente | Variantes/estados esperados |
|---|---|
| Botão | Tipo × Tamanho × Estado (Padrão, Hover, Pressionado, Desabilitado, Foco, Carregando se fizer sentido) + ícone opcional |
| Input/Select/Textarea | Padrão, Foco, Preenchido, Erro, Desabilitado + label, ajuda e mensagem de erro opcionais |
| Checkbox/Radio/Switch | Desmarcado, Marcado, Indeterminado (checkbox) × Padrão, Hover, Desabilitado |
| Card | variações de conteúdo que aparecem nas telas; Hover se for clicável |
| Item de menu/Tab | Padrão, Hover, Ativo |
| Badge/Tag | variações de cor semântica usadas |
| Header/Nav | Desktop (e Mobile quando o modo mobile for pedido) |

### Ícones
- Se o designer usa uma família de ícones, recrie como componentes os **ícones que aparecem nas telas**, preservando o traço e o tamanho, num frame padrão (ex.: 24×24), com nome `Ícone/Seta direita`.
- Ícone novo e necessário que não existe nas telas: siga o estilo da família (traço, cantos, grade). Se usar `generate_vector_illustration`, passe tamanho, traço e cor no prompt e ajuste com `use_figma`.

## 5. Nomenclatura

- Componentes: `Categoria/Nome` (ex.: `Botão`, `Card/Produto`, `Nav/Header`). Variantes pelas propriedades, nunca no nome da camada.
- Camadas internas com nomes de papel: `Container`, `Ícone`, `Label`, `Título`, `Descrição`, `Ações`. Nada de "Frame 427".
- Variables e styles com `/` para criar pastas no painel.
- Se o arquivo já tiver convenção própria (inglês, outro padrão), siga a do arquivo.

## 6. Validação e entrega (ponto de aprovação 2)

1. Confira por estrutura: toda cor, espaço e raio dos componentes está ligado a variable (rode um script que liste propriedades sem `boundVariables` em fills, padding, gap e raio dentro da página de componentes; o resultado deve vir vazio ou só com exceções justificadas).
2. Compare o screenshot de cada seção com a tela base: o botão da biblioteca precisa ser **idêntico** ao botão da home. Coloque lado a lado se houver dúvida.
3. Atualize o registro (`📖 DNA do projeto` e `DNA.md`) com o inventário: nome, node ID, variantes, propriedades.
4. Entregue: screenshot, lista do que foi criado, estados derivados para revisar, decisões pendentes. Pergunte se o designer quer que você **substitua os elementos da home por instâncias** da biblioteca (ponto de aprovação 3). Só faça se ele aceitar.
5. Quando ele aprovar a biblioteca, mude a `Etapa` para `biblioteca aprovada` e sugira começar as telas numa conversa nova.
