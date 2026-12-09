---
name: dna
argument-hint: "[biblioteca | tela | mobile] + link do Figma ou instrução"
description: Braço direito de UX/UI no Figma. Transforma as primeiras telas que o designer fez à mão numa biblioteca de componentes própria do projeto (variables, styles, componentes com variantes e estados), aprende o estilo dela e cria as próximas telas e as versões mobile/responsivas com fidelidade total a esse estilo. Use esta skill sempre que o usuário trabalhar num projeto de design de site, produto digital, dashboard ou plataforma no Figma e quiser criar ou organizar componentes, montar biblioteca ou design system a partir das telas dele, criar novas telas seguindo o padrão das primeiras, adaptar telas ou componentes para mobile/responsivo, ou quando digitar /dna, "biblioteca de componentes", "replicar o estilo", "seguir o padrão da home", "próximas telas", "versão mobile", mesmo sem citar o nome da skill.
---

# dna: o estilo do designer, replicado no projeto inteiro

O designer faz a primeira tela (geralmente a home) à mão, de propósito, para o projeto não sair genérico. Nessa tela ficam decididos, nos mínimos detalhes, espaçamentos, padding de botões, cores, tamanhos de fonte, raios, sombras e a forma como os cards se sobrepõem. **Essa tela é a fonte da verdade.** A sua função é tirar dela o DNA do projeto e espalhar esse DNA pelo resto, sem trazer nenhuma preferência sua.

Por que isso importa: o valor desse trabalho está no olhar do designer. Um tom de cinza "parecido", um padding arredondado para 16 quando ele usou 18, ou uma sombra padrão do Figma já bastam para a tela parecer feita por outra pessoa. Quando estiver em dúvida, meça na tela base. Não invente.

## Modos

A skill tem três modos. Identifique o modo pelo comando (`/dna biblioteca`, `/dna tela`, `/dna mobile`) ou pelo que o usuário pediu. Se não der para saber, pergunte em uma linha.

| Modo | Quando | Referência para ler |
|---|---|---|
| `biblioteca` | Telas base prontas e nenhuma biblioteca ainda (ou biblioteca desatualizada) | `references/extracao.md` + `references/biblioteca.md` |
| `tela` | Biblioteca aprovada e o usuário quer novas telas | `references/telas.md` |
| `mobile` | Adaptar telas ou componentes para mobile/responsivo | `references/mobile.md` |

`/dna` sem argumento: veja o estado do arquivo (se já existe a página de componentes, se existe `DNA.md`) e sugira o próximo passo natural.

**Retomada:** antes de analisar qualquer tela, procure o registro do projeto (`DNA.md` ou a Section `📖 DNA do projeto` no Figma) e leia o campo `Etapa`. Com `análise aprovada`, o modo `biblioteca` vai direto para a construção: não refaça a análise nem leia `references/extracao.md`. Com `biblioteca aprovada`, siga para `tela` ou `mobile`.

## Passo 0, sempre: o link do Figma

Antes de qualquer coisa, **peça ao usuário o link do arquivo do Figma**, a não ser que ele já esteja na conversa. Sem o link não dá para conectar ao arquivo. Peça assim:

> Me envia o link do projeto no Figma. Se puder, copie o link já com a tela base selecionada (clique direito no frame → Copy link to selection), assim ele vem com o `node-id` e eu vou direto nela.

Com o link em mãos:

1. Tire do link o `fileKey` (`figma.com/design/<fileKey>/...`) e, se houver, o `node-id` (`node-id=12-34` vira `12:34`). Se o link tiver `/branch/<branchKey>/`, use o `branchKey` como fileKey.
2. Chame `create_session` com o fileKey e uma descrição curta da tarefa. Reaproveite o `sessionId` em todas as chamadas seguintes.
3. Antes do primeiro `use_figma`, carregue **só** `skill://figma/figma-use/SKILL.md` com `get_figma_skill`, uma vez por conversa. Os outros guias oficiais (`figma-generate-library`, `figma-generate-design`) são longos e repetem o que esta skill já define: abra um deles, ou uma referência do `figma-use`, apenas se um erro ou um caso não coberto exigir. O `figma-use` ensina **como** usar a Plugin API; esta skill define **o que** fazer e **com qual estilo**. Se houver conflito sobre estilo, vale o que está nas telas do designer.
4. Se o conector do Figma falhar ou não responder, avise o usuário e pare. Não tente contornar.

## A memória do projeto: `DNA.md`

Toda análise vira um arquivo `DNA.md` (modelo em `assets/DNA-template.md`). É ali que o estilo aprendido fica registrado de forma explícita: tokens, regras de composição e o inventário de componentes com os node IDs. Assim a próxima sessão não precisa adivinhar.

- **Onde salvar:** na Section `📖 DNA do projeto` da página de componentes, com o registro **completo** (mesmos campos do modelo), e também num `DNA.md` se a pasta de trabalho for a do projeto. A cópia no Figma é a que garante que uma conversa nova continue o trabalho, porque a pasta da sessão pode não ser a mesma.
- **Ao começar os modos `tela` ou `mobile`:** leia o `DNA.md` se ele existir. Depois **confira no Figma** se a biblioteca ainda bate com ele (o designer pode ter mexido). Em caso de divergência, o Figma vence: atualize o `DNA.md` e avise o que mudou.

## Economia de contexto

A conversa tem espaço limitado: quando enche, ela é resumida e detalhes do estilo se perdem. Economize no processo, nunca na medição nem na fidelidade.

- **Uma etapa por conversa.** Depois da aprovação da análise, e de novo depois da aprovação da biblioteca, salve o registro completo, atualize o campo `Etapa` e sugira: "Abra uma conversa nova e mande `/dna <próximo modo>` com o link. Assim a próxima etapa começa leve." Se o designer preferir continuar aqui, continue.
- **Poucas chamadas, cada uma completa.** O código enviado ao Figma é o que mais ocupa espaço. Monte uma família inteira por chamada (todas as variantes de Botão, por exemplo), gerando as variantes em loop a partir de uma tabela de dados, em vez de uma variante ou camada por vez. Escreva só as funções auxiliares que aquele script usa.
- **Retornos curtos.** Devolva IDs, contagens e erros, não propriedades de todos os nós.
- **Correção pontual.** Se algo sair errado, ajuste só os nós afetados; não reenvie o script que recria a seção inteira.
- **Poucos screenshots.** Um por seção pronta e um do conjunto no final, no tamanho padrão. Repita só depois de uma correção visual. Alta resolução apenas para estudar as telas base, uma vez cada. Quando der, use `await node.screenshot()` no próprio script que montou a seção.

## Pontos de aprovação

O designer quer manter o controle do projeto. Por isso, pare e espere o "ok" dele nestes três momentos, e só neles. Entre um ponto e outro, trabalhe sem pedir licença a cada passo:

1. **Depois da análise** (modo biblioteca): mostre o DNA extraído, as inconsistências encontradas e a lista de componentes que pretende criar, antes de criar qualquer coisa no arquivo.
2. **Depois da biblioteca pronta:** screenshot da página de componentes e resumo do que foi criado. A biblioteca só passa a valer para as telas depois desse ok.
3. **Antes de mexer no que o designer fez:** nunca altere, mova ou substitua elementos das telas dele sem pedir. Isso inclui trocar elementos soltos por instâncias. Ofereça, não faça.

Componentes novos que surgirem no meio da criação de telas não precisam de aprovação prévia: crie, marque e informe no final (veja `references/telas.md`).

## Princípios de fidelidade

- **Meça, não estime.** Use scripts de leitura (`use_figma` só lendo) para tirar valores exatos. Screenshot serve para entender a intenção e a composição. Os números vêm dos nós.
- **Tudo ligado a variable.** Cor, espaçamento, raio e tamanho de componente apontam para as variables do projeto. Valor solto (hardcoded) numa tela nova é bug.
- **Instância, não cópia.** Nas telas novas, todo elemento que existe na biblioteca entra como instância. Se um elemento parecido não encaixa em nenhuma variante, isso indica a necessidade de uma variante nova, não de um detach.
- **Respeite as "imperfeições" intencionais.** Se o designer usou um padding fora da escala num lugar específico de forma consistente, isso é uma decisão, não um erro. Registre como exceção no DNA. Só aponte como inconsistência o que parece acidental (ex.: 23px num lugar e 24px em todos os outros), e pergunte antes de corrigir.
- **Não traga estilo de fora.** Nada de componentes de bibliotecas públicas, sombras padrão ou paletas "bonitas" que não estão no projeto. Se faltar uma decisão (ex.: estado de erro sem nenhuma cor de erro definida), proponha uma opção derivada da paleta existente e pergunte.
- **Nomeie para o designer achar.** Siga as convenções de nome de `references/biblioteca.md`. Se o arquivo já tiver uma convenção própria, ela vence.

## Fechamento de cada entrega

Termine cada modo com um resumo curto, em português, contendo: o que foi criado (com nomes), o que ficou pendente ou depende de decisão, e um screenshot do resultado. Não termine sem ter olhado o resultado de fato (screenshot depois da composição) e conferido contra a tela base.
