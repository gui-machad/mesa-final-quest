# Mesa Final Quest

App de estudo de poker de torneio em formato de jogo (mapa de mundos, fases, XP, vidas, estrelas, chefes, conquistas).
É um único `index.html`, sem servidor: abra no navegador (funciona offline, exceto as fontes do Google).
O progresso fica no localStorage do navegador.

## Estrutura
- `index.html`: o app pronto.
- `src/template.html`: código do app (HTML, CSS e JS) com marcadores `__HU__`, `__SIX__`, `__NINE__`, `__EQ__`.
- `src/build.py`: junta template + dados em `index.html` (`python3 src/build.py`).
- `src/eq.c`: matriz de equity 169x169 por Monte Carlo (`gcc -O2 -fopenmp -o eq src/eq.c && ./eq 20000`, gera `eq.bin`).
- `src/solve2.py`: solver de Nash push/fold (`python3 src/solve2.py hu|six|nine 4000`, lê `eq.bin`, gera `data_*.json`). Precisa de numpy.
- `data/`: `eq.bin`, `eq.b64` (equity em bytes, base64), e os ranges prontos de HU (3–25 bb), 6-max e 9-max (3–20 bb).

## O que o modelo faz
- Chip EV, blinds 0,5/1, ante 0,1 bb por jogador em 6-max e 9-max (HU sem ante).
- Aproximação de chamador único: só o primeiro a pagar entra no cálculo, sem overcalls e sem remoção de cartas.
- ICM de bolha, mesa final e satélite: Malmuth-Harville exato, contra o range de Nash heads-up do vilão.
- Pós-flop e conceitos: perguntas escritas à mão, não vêm de solver.
