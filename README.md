# Mesa Final Quest (v5)

Curso de poker de torneio em formato de jogo: 46 fases, cada uma com lição e 10 perguntas.

## Instalar no celular pelo GitHub Pages
1. Crie um repositório novo (ex.: `mesa-final-quest`).
2. Suba o **conteúdo da pasta `app/`** na raiz do repositório (inclusive `sw.js`, `fonts/` e `icons/`).
3. Em Settings > Pages, escolha a branch `main` e a pasta `/ (root)`.
4. Abra o endereço no celular, com internet, e espere o aviso "App salvo".
5. Android/Chrome: menu > Instalar app. iPhone/Safari: Compartilhar > Adicionar à Tela de Início. Abra uma vez pelo ícone ainda com internet.

O modo offline precisa de https (o GitHub Pages já tem) ou de localhost.
Teste local: `cd app && python3 -m http.server 8000` e abra http://localhost:8000

## Atualizar
Edite em `src/`, rode `python3 src/build.py` e suba a pasta `app/` de novo. O build troca a versão do cache sozinho;
quem já instalou baixa a versão nova ao abrir com internet e a vê na abertura seguinte.

## Pastas
- `app/`: versão instalável. `artifact.html`: página única, usada no link do Claude (sem instalação).
- `src/les_s*.js`: lições simples. `src/les1-4.js`: lições detalhadas. `src/glos.js`: dicionário e explicações simples.
- `src/les_z.js`: Mundo 0. `src/mac.js`: macetes, mãos contadas e dúvidas. `src/gens5.js`: situações sorteadas com cartas.
- `src/bank_s.js` / `banks2.js`: perguntas simples / detalhadas. `src/gens3.js`: perguntas com conta. `src/eng5.js`: motor.
- `src/eq.c`, `src/solve2.py`, `data/`: equity e ranges calculados.

## Limites do modelo
Ranges em fichas (chip EV), só all-in ou fold. Mesa cheia considera um pagador por vez, sem overcall. Acima de 12-15 bb o
all-in puro não é a melhor estratégia. Ranges de abertura do Mundo 2 são aproximados. Pós-flop é conceito, não solver.
