# dna: o estilo do designer, replicado no projeto inteiro

Uma skill para o [Claude Code](https://claude.com/claude-code) que transforma as primeiras telas que você desenhou **à mão** no Figma em uma **biblioteca de componentes própria do projeto** e, depois, cria as próximas telas e as versões mobile seguindo exatamente o mesmo estilo.

Sem bibliotecas externas. Sem visual genérico de IA. O estilo é o seu.

> Projeto independente. Não é afiliado nem endossado pelo Figma nem pela Anthropic.

---

## A ideia

Todo projeto de design começa com decisões pequenas e precisas: padding dos botões, espaçamentos, cores dos cards, tamanhos de fonte, raios, a forma como os cards se sobrepõem. Quando essas decisões são tomadas à mão na primeira tela, o projeto ganha identidade. O problema é o que vem depois: criar cada componente, cada variação e cada estado (hover, pressionado, desabilitado, foco...) toma horas e quebra o fluxo criativo.

A `dna` é o braço direito dessa etapa. Ela **lê a sua tela, mede os valores exatos e constrói a biblioteca por você**, sem trazer preferências próprias. Depois que você aprova a biblioteca, ela passa a conhecer o estilo do projeto e cria as outras telas usando os componentes de verdade (instâncias, não cópias soltas).

Serve para sites, produtos digitais, dashboards e plataformas.

## O que ela faz

A skill tem três modos, todos pelo mesmo comando `/dna`.

### `/dna biblioteca`
1. **Analisa** suas telas base e mede valores exatos de cores, tipografia, espaçamentos, raios, sombras, tamanhos de controle e padrões de composição.
2. **Mostra o que encontrou** (o "DNA" do projeto, inconsistências e a lista de componentes que pretende criar) e espera a sua aprovação.
3. **Constrói a biblioteca** numa página nova do Figma chamada `🧩 Componentes`:
   - Variables (cores, espaçamento, raios, tamanhos) e Styles (texto, efeitos, gradientes);
   - componentes com variantes e estados, com auto-layout e tudo ligado às variables;
   - frames e camadas com nomes claros, para achar tudo fácil no painel de componentes;
   - páginas organizadas em **bento grid**, para ver a biblioteca inteira de uma vez, sem rolar o canvas.
4. **Entrega** com screenshots e espera a sua aprovação final.

### `/dna tela`
Com a biblioteca aprovada, estuda o projeto a fundo (ritmo entre seções, hierarquia, composição, os "gestos" que tornam o projeto reconhecível) e cria as novas telas que você pedir, só com instâncias e variables. Se faltar um componente, ela sugere, cria na biblioteca, marca com 🆕 e avisa você.

### `/dna mobile`
Adapta telas e componentes para mobile e responsivo mantendo a mesma identidade: modos Desktop e Mobile nas variables, variantes de componentes que mudam de estrutura (menu, tabelas, sidebars) e reorganização das telas.

## Você no controle

A skill para e espera o seu "ok" em três momentos:

1. depois da análise, antes de criar qualquer coisa no arquivo;
2. depois da biblioteca pronta;
3. antes de mexer em qualquer coisa que você desenhou (inclusive trocar elementos soltos por instâncias).

Valores que parecem erro (23px onde o padrão é 24, dois cinzas quase iguais) viram **sugestões**, nunca correções automáticas. Decisões intencionais suas, mesmo fora de escala, são respeitadas e registradas como exceções.

## Requisitos

- [Claude Code](https://claude.com/claude-code) (app desktop ou terminal).
- O **conector do Figma** habilitado no Claude e autorizado na sua conta.
- Um arquivo do Figma com **pelo menos a primeira tela feita por você**.
- Permissão de edição no arquivo.

## Instalação

A skill é a pasta [`dna`](./dna). Basta copiá-la para a pasta de skills do Claude Code.

**Windows (PowerShell)**

```powershell
git clone https://github.com/contatoeduardohenrique777-glitch/dna-claude-skill.git
New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude\skills" | Out-Null
Copy-Item -Recurse -Force .\dna-claude-skill\dna "$env:USERPROFILE\.claude\skills\"
```

**macOS / Linux**

```bash
git clone https://github.com/contatoeduardohenrique777-glitch/dna-claude-skill.git
mkdir -p ~/.claude/skills && cp -r dna-claude-skill/dna ~/.claude/skills/
```

Abra uma conversa nova no Claude Code e digite `/dna`. Se o comando não aparecer, reinicie o app.

Para atualizar, rode `git pull` na pasta clonada e copie a pasta `dna` de novo.

## Como usar

Na primeira vez a skill pede o **link do arquivo do Figma**. Dica: no Figma, clique com o botão direito na tela base e escolha *Copy link to selection*. O link já vai com a tela selecionada e ela vai direto nela.

```
/dna biblioteca https://www.figma.com/design/XXXX/Meu-Projeto?node-id=1-2
```

Depois da biblioteca aprovada:

```
/dna tela página de preços com 3 planos e um bloco de perguntas frequentes
/dna mobile a home e a página de preços
```

Você também pode escrever do seu jeito, por exemplo `/dna cria a tela de login` ou `/dna adapta a home pro celular`.

### Dicas

- **Abra a conversa na pasta do projeto.** A skill salva um arquivo `DNA.md` (o registro do estilo) nessa pasta, e uma cópia dentro do próprio Figma.
- **Uma etapa por conversa.** Depois de aprovar a análise e depois de aprovar a biblioteca, comece uma conversa nova com o próximo comando. A skill retoma de onde parou usando o registro do projeto, e a conversa fica leve.
- **Revise os estados derivados.** Hover, foco e desabilitado normalmente não estão nas suas telas. A skill os deriva da linguagem do projeto e lista tudo para você revisar.

## O que fica no seu Figma

```
🧩 Componentes
├── Fundamentos        cores, tipografia, espaçamento, raios e sombras
├── 📖 DNA do projeto  registro completo do estilo e a etapa atual
├── Blocos de tela
├── Ícones
├── Botões
├── Inputs e controles
├── Badges, Tags e Avatares
├── Cards
├── Navegação
└── Dashboard
```

Só as seções que o projeto usa são criadas.

## Estrutura do repositório

```
dna/
├── SKILL.md                  fluxo principal e regras da skill
├── references/
│   ├── extracao.md           como medir e extrair o DNA das telas
│   ├── biblioteca.md         como construir a biblioteca
│   ├── telas.md              como criar novas telas
│   └── mobile.md             como adaptar para mobile e responsivo
├── scripts/
│   └── bento.js              organiza a página de componentes em bento grid
└── assets/
    └── DNA-template.md       modelo do registro do projeto
```

## Estado do projeto

A skill está em evolução. O modo `biblioteca` foi o mais testado até aqui. Os modos `tela` e `mobile` são mais recentes. Os resultados dependem do Figma, do conector e do modelo usado, e a skill pode errar, então sempre revise o que ela entrega. Encontrou um problema ou tem uma ideia? Abra uma [issue](../../issues).

## Contribuindo

Sugestões e melhorias são bem-vindas: abra uma issue ou um pull request. Mantenha o princípio central da skill: **seguir o estilo do designer, nunca impor um**.

## Licença

Desenvolvida por **Edu Henrique**.

Distribuída sob a licença [MIT](./LICENSE): você pode usar, copiar, modificar e compartilhar a skill, inclusive em projetos comerciais, desde que mantenha o aviso de copyright e o texto da licença junto com a skill. O software é fornecido "como está", sem garantias.

Copyright © 2026 Edu Henrique
