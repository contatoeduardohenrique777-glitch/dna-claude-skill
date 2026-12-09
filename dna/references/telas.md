# Criação de novas telas (modo tela)

Pré-requisito: biblioteca aprovada. Se ela ainda não existir, diga isso e ofereça rodar o modo `biblioteca` antes. Criar telas sem biblioteca gera exatamente o retrabalho que a skill existe para evitar.

Monte a tela em poucas chamadas completas (veja "Economia de contexto" no `SKILL.md`).

## 1. Imersão: aprender o projeto antes de desenhar

Esta é a parte mais importante. Antes de criar qualquer frame:

1. Leia o `DNA.md`.
2. Confira a biblioteca no Figma: liste os componentes (component sets, variantes, propriedades) e as variables. Atualize o `DNA.md` se algo mudou.
3. Estude as telas do designer com screenshot em alta resolução, buscando **o que não está nos tokens**:
   - **Ritmo:** quanto espaço separa seções, blocos e elementos dentro de um bloco. Existe uma progressão? (ex.: 120 entre seções, 48 entre título e conteúdo, 16 entre itens.)
   - **Hierarquia:** quantos níveis de título por tela, como o olho é conduzido, onde está o peso visual.
   - **Composição:** colunas usadas (2/3, 50/50, grid de 3?), alinhamento (centro ou esquerda), largura de leitura dos textos.
   - **Assinaturas:** os gestos que tornam o projeto reconhecível (sobreposições, um elemento que quebra o grid, uso do acento só em um lugar, um tipo de recorte de imagem). Esses gestos precisam aparecer nas telas novas na mesma proporção, sem exagero e sem sumir.
   - **Densidade e respiro:** o quanto a tela é cheia ou vazia.
   - **Tom de texto:** comprimento de títulos, uso de eyebrow/labels, caixa alta, tom do copy.
4. Se faltar alguma regra no `DNA.md` (seção "Regras de composição"), escreva. O DNA vai ficando mais rico a cada tela.

## 2. Briefing

Entenda o que o designer pediu: qual tela, objetivo, conteúdo, seções. Se o pedido for vago ("faz a página de serviços"), proponha em poucas linhas a estrutura de seções, dizendo quais componentes e padrões de qual tela base você vai reaproveitar, e siga, a não ser que algo dependa de uma decisão real dele. Conteúdo: use o texto que ele mandar. Sem texto, escreva um copy plausível no tom das telas base (nada de lorem ipsum, a não ser que ele prefira).

## 3. Construção

- **Frame da tela:** mesma largura, mesmo grid e mesmas margens das telas base. Posicione ao lado das telas existentes na página de telas (nunca na página de componentes), com nome claro (`Serviços - Desktop`).
- **Esqueleto primeiro:** crie as seções com `placeholder = true` e depois preencha.
- **Somente instâncias e variables:** todo elemento que existe na biblioteca entra como instância. Espaçamentos, cores e raios dos frames de layout ficam ligados às variables. Texto sempre com os text styles.
- **Reaproveite padrões, não só componentes:** se a home tem um padrão de "cabeçalho de seção + grid de 3 cards", a seção equivalente da tela nova usa o mesmo padrão com a mesma medida.
- **Imagens:** placeholders no tratamento do projeto (mesmo raio, mesma proporção, mesmo overlay). Imagem nova só com `generate_image` se o designer pedir.

## 4. Quando falta um componente

Se a tela precisar de algo que a biblioteca não tem:

1. Veja se dá para resolver com uma **variante nova** de um componente existente. Isso é preferível a criar um componente.
2. Se precisar de um componente novo, crie **primeiro na biblioteca** (na seção certa da página `🧩 Componentes`), com as mesmas regras de `biblioteca.md`: auto-layout, variables, estados, nome. Depois use a instância na tela.
3. Marque como novo: inclua `🆕 Criado em [nome da tela]` na `description`, para o designer achar e revisar.
4. Registre no `DNA.md` e liste no resumo final.
5. Rode `scripts/bento.js` na página `🧩 Componentes` para manter o bento grid sem sobreposições.

Nunca desenhe um elemento "solto" na tela que deveria ser componente, mesmo que seja só para essa tela.

## 5. Revisão de fidelidade

Depois de compor, tire um screenshot da tela nova e coloque ao lado de uma tela base. Responda com honestidade:

- Parece feita pela mesma pessoa? Se alguém visse as duas, acharia que são do mesmo site?
- O ritmo entre seções é o mesmo? A densidade é parecida?
- As assinaturas do projeto aparecem? E aparecem na dose certa?
- Existe algum valor fora do DNA (cor, espaço, raio, fonte)? Rode o script de auditoria de `extracao.md` na tela nova: todos os valores precisam estar no DNA.
- Algum texto cortado, sobreposição acidental ou elemento desalinhado?

Corrija o que encontrar antes de entregar. Entregue: screenshot, seções criadas, componentes novos (🆕), decisões que você tomou e que merecem revisão.
