# Mesa Final Quest (v3, curso em níveis)

Curso de poker de torneio em formato de jogo. Cada fase tem uma lição longa em capítulos
(exemplos resolvidos, erros comuns, "como os pros pensam", teste rápido e links para aprofundar)
e depois 10 perguntas com XP, vidas e estrelas. Um único `index.html`, sem servidor; o progresso fica no localStorage.

## Conteúdo
9 mundos, 40 fases: matemática do poker, torneio e pré-flop, push/fold heads-up, mesa cheia (6-max e 9-max),
ICM (bolha, mesa final, satélite), PKO e bounty power, pós-flop, mente e carreira, e o Torneio Final.
Abas: Jornada, Curso (todas as lições para ler), Laboratório (ranges), Treino livre, Perfil.

## Estrutura
- `index.html`: app pronto.
- `src/template.html`: código completo com marcadores `__HU__`, `__SIX__`, `__NINE__`, `__EQ__`.
- `src/build.py`: junta template + dados (`python3 src/build.py`).
- `src/partes/`: cópias dos blocos de script (gens2 = geradores, banks2 = perguntas, les1–4 = lições, eng3 = motor).
- `src/eq.c` e `src/solve2.py`: matriz de equity e solver de Nash push/fold.
- `data/`: equity e ranges prontos.

## Modelo
Chip EV, blinds 0,5/1, ante 0,1 bb por jogador em 6-max e 9-max; aproximação de chamador único;
ICM Malmuth-Harville exato contra o range de Nash heads-up do vilão. Lições e perguntas conceituais foram
escritas à mão a partir de teoria consolidada; os links apontam para RegLife, GTO Wizard e artigos de referência.
