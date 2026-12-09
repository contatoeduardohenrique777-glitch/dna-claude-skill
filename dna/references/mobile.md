# Adaptação mobile e responsiva (modo mobile)

Mobile não é desktop encolhido. O objetivo é que a tela mobile pareça desenhada pelo mesmo designer, pensando no celular desde o início, com o mesmo DNA.

Monte cada tela em poucas chamadas completas (veja "Economia de contexto" no `SKILL.md`).

## 1. Descubra as regras mobile do projeto

1. **O designer já fez alguma tela mobile?** Se sim, ela é a fonte da verdade para o mobile: rode a auditoria de `extracao.md` nela e registre no `DNA.md` (seção "Mobile") a largura do frame, as margens, a escala de tipografia, os espaçamentos e o padrão de navegação.
2. **Se não fez**, proponha as regras abaixo, adaptadas ao DNA, e confirme em uma mensagem curta antes de criar a primeira tela:
   - **Frame:** 390 de largura (ou a largura que o designer preferir), margens laterais de 20 a 24 tiradas da escala de espaçamento do projeto.
   - **Tipografia:** títulos grandes reduzem cerca de 30 a 45% (Display e H1 são os que mais reduzem); texto corrido mantém ou reduz no máximo 1 a 2px; nunca menos de 14px para leitura. Entrelinha proporcional à do desktop.
   - **Espaçamento:** desça um ou dois passos na escala do próprio projeto (ex.: 120 entre seções vira 64 ou 80; 48 vira 32). Use só valores da escala existente.
   - **Raios e sombras:** normalmente mantêm. Reduza um passo só se ficarem desproporcionais em elementos menores.
   - **Áreas de toque:** controles com no mínimo 44px de altura.
3. Se o projeto precisar de tablet, trate como terceiro breakpoint com as mesmas regras.

## 2. Variables e componentes responsivos

- **Variables com modos:** adicione os modos `Desktop` e `Mobile` às coleções `Espaçamento` e `Tipografia` (crie a coleção `Tipografia` com variables `FLOAT` se ainda não existir) e ligue os text styles a elas. Assim, trocar o modo do frame já adapta tudo. Prefira essa solução a duplicar componentes.
- **Componentes que mudam de estrutura** (header vira menu hambúrguer, tabela vira lista de cards, sidebar vira bottom nav ou drawer, grid de 3 vira carrossel ou coluna): crie variante `Breakpoint` (Desktop, Mobile) no mesmo component set, ou um componente irmão (`Nav/Header Mobile`) quando a estrutura for completamente diferente. Inclua o estado aberto de menus e drawers.
- **Componentes que só se reorganizam** (card com auto-layout horizontal que vira vertical): resolva com auto-layout e `FILL` sempre que possível. Variante só se o auto-layout não resolver.
- Marque componentes novos ou alterados com 🆕 na `description` e registre no `DNA.md`.
- Depois de mexer na biblioteca, rode `scripts/bento.js` na página `🧩 Componentes` para manter o bento grid.

## 3. Adaptação das telas

Para cada tela desktop pedida:

1. Crie o frame mobile ao lado da versão desktop, com nome `[Tela] - Mobile`, e aplique o modo `Mobile` das variables.
2. Reorganize seção por seção, mantendo **a mesma ordem de leitura e a mesma hierarquia**:
   - Colunas viram pilha (a imagem normalmente vem antes ou depois do texto conforme a ênfase da seção no desktop).
   - Grids de cards: 1 coluna, 2 colunas para itens pequenos, ou carrossel horizontal se o projeto tiver esse padrão ou o conteúdo pedir.
   - Sobreposições e assinaturas: mantenha o gesto, ajustando a medida (o card que sobe 80px sobre o hero pode subir 40px). Não elimine a assinatura do projeto por conveniência.
   - Tabelas de dashboard: cards por linha, ou rolagem horizontal com a primeira coluna fixa. Escolha o que preserva a tarefa do usuário.
   - CTAs principais: largura total quando o padrão permitir.
3. Use só instâncias e variables, como no modo `tela`.

## 4. Revisão

Coloque o desktop e o mobile lado a lado no screenshot e confira: mesma identidade, mesma hierarquia, nada cortado, toques confortáveis, texto legível, valores todos dentro do DNA (auditoria). Entregue com o resumo de regras mobile adotadas, componentes novos ou alterados e decisões para revisar.
