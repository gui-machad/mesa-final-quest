/* ---------- lições em linguagem simples (v4) ---------- */
const LESS={};
const cx=s=>`<div class="cards" style="justify-content:flex-start;margin:8px 0">${s.split(" ").map(c=>cardHTML([c[0],SUITS.find(x=>x[0]===c[1])],true)).join("")}</div>`;
const vs2=(a,b,t)=>`<div class="vs2"><div>${cx(a)}</div><b>contra</b><div>${cx(b)}</div><span>${t}</span></div>`;
const conta=(...l)=>`<div class="conta">${l.map((x,i)=>`<div><b>${i+1}</b><span>${x}</span></div>`).join("")}</div>`;
const bolso=b=>`<div class="mesa"><p class="lbl">Guarde isto</p>${b}</div>`;
const cad=(t,b)=>ex("Exemplo: "+t,b);
const L=(id,...ch)=>{LESS[id]={chapters:ch.map(([t,h])=>({t,h})),refs:LES[id].refs,ex:LES[id].ex}};
const pp=(t,S,i)=>Math.round(DATA[t].S[S].pp[i]),cp=(t,S,key)=>Math.round(DATA[t].S[S].cp[key]);

L("w1l1",
["O rival não tem uma mão, tem várias",`<p>Quando alguém aposta, dá vontade de adivinhar: “ele tem ases”. Quase nunca dá pra saber. O jeito certo é pensar em <b>todas as mãos que ele pode ter</b> naquela situação. Esse grupo de mãos se chama <b>range</b>.</p><p>É como tentar adivinhar o que tem numa sacola. Você não sabe a bola que vai sair, mas se sabe que tem 16 azuis e 6 vermelhas, já sabe qual é mais provável.</p><p>Nesta lição você vai aprender a contar essas bolas.</p>`],
["Contando os jeitos de cada mão",`<p>Cada jeito diferente de receber uma mão se chama <b>combo</b>. São só três números pra decorar.</p>
<p><b>Par: 6 jeitos.</b> Existem 4 noves no baralho. Juntando de dois em dois, dá pra formar 6 pares de nove.</p>${cx("9s 9h 9d 9c")}
<p><b>Mesmo naipe: 4 jeitos.</b> Rei e Dama do mesmo naipe: um de espadas, um de copas, um de ouros e um de paus.</p>${cx("Ks Qs")}
<p><b>Naipes diferentes: 12 jeitos.</b> São 4 reis, e cada um combina com as 3 damas dos outros naipes. 4 × 3 = 12.</p>${cx("Ks Qh")}
<p>Nas tabelas, <b>KQs</b> é mesmo naipe (o “s” vem de suited) e <b>KQo</b> é naipe diferente (o “o” vem de offsuit). Somando os dois, KQ vem de 16 jeitos.</p>`],
["Por que isso muda sua decisão",`${cad("ele só vai all-in com AA ou AK",`<p>AA vem de 6 jeitos. AK vem de 16 jeitos. São 22 no total.</p><p>Então, a cada 22 vezes, ele tem AK em 16 e AA em só 6. Quem fica com medo de AA toda vez está errando na maior parte delas.</p>`)}
<p>Por isso, com um par de damas, você não precisa ter tanto medo: contra AK, as damas ganham umas 57 em cada 100 vezes.</p>${vs2("Qs Qh","As Kd","damas ganham 57%")}`],
["As suas cartas atrapalham as dele",`<p>Se um Ás está na sua mão, ele não está na mão do rival. Parece bobo, mas muda a conta.</p>
${cad("você tem um Ás",`${cx("As 5s")}<p>Sobraram 3 ases no baralho. Pra ele ter AA, agora só existem 3 jeitos, em vez de 6. Caiu pela metade.</p>`)}
<p>Uma carta sua que diminui as mãos boas dele se chama <b>blocker</b>. É por isso que um Ás é bom até pra blefar.</p>
${warn("<p>Achar que o blocker resolve tudo. Ele só ajuda a desempatar quando você está em dúvida.</p>")}
${bolso("<ul><li>Par: <b>6</b> jeitos</li><li>Mesmo naipe: <b>4</b></li><li>Naipes diferentes: <b>12</b></li><li>Com um Ás na sua mão, AA cai de 6 pra 3</li></ul>")}`]);

L("w1l2",
["O que é equity",`<p><b>Equity</b> é a sua chance de ganhar se todas as cartas forem abertas. Só isso.</p><p>Se você tem 80% de equity e joga a mesma mão 100 vezes, ganha umas 80 e perde umas 20. Perder uma dessas 20 não quer dizer que você jogou mal.</p>${vs2("As Ah","Ks Kh","ases ganham 82%")}<p>Mesmo com ases, os reis ganham quase 1 em cada 5 vezes. Acontece.</p>`],
["As quatro situações mais comuns",`<p>Não precisa decorar dezenas de números. Quase tudo cai em uma destas quatro:</p>
<p><b>1. Par contra par menor.</b> O maior ganha umas 8 em cada 10.</p>${vs2("Ts Th","5s 5d","dez ganha 81%")}
<p><b>2. Par contra duas cartas maiores.</b> Quase cara ou coroa.</p>${vs2("9s 9h","Ks Qd","nove ganha 55%")}
<p><b>3. As duas têm uma carta igual.</b> Quem tem a outra carta maior ganha umas 7 em cada 10. A mão pior está <b>dominada</b>.</p>${vs2("As Kh","Ad Qc","AK ganha 74%")}
<p><b>4. Nenhuma tem par e nenhuma carta é igual.</b> A carta mais alta na frente, mas por pouco: perto de 6 em cada 10.</p>${vs2("As Th","Kd Jc","A10 ganha 60%")}`],
["Contra várias mãos ao mesmo tempo",`<p>Na mesa você não vê as cartas dele. Então a conta é uma média.</p>${cad("você tem 88 e ele foi all-in",`${cx("8s 8h")}<p>Você acha que ele tem um par maior (AA, KK, QQ) ou AK, AQ.</p>${conta("Contra os pares maiores (18 jeitos), 88 ganha umas 19 em 100.","Contra AK e AQ (32 jeitos), ganha umas 55 em 100.","Como AK e AQ aparecem mais, a média fica perto de <b>42 em 100</b>.")}<p>Não é ótimo, mas é bem melhor do que parece quando a gente só imagina AA.</p>`)}`],
["Erro comum e resumo",`${warn("<p>Pagar all-in com A7 porque “tenho um Ás”. Se ele tiver AK, AQ, AJ ou A10, você ganha só umas 3 em cada 10 vezes. Ás com carta baixa é uma mão que engana iniciante.</p>")}
${bolso("<ul><li>Par contra par menor: <b>80 / 20</b></li><li>Par contra duas maiores: <b>55 / 45</b></li><li>Carta igual: <b>70 a 75 / 25 a 30</b> pra quem tem a outra maior</li><li>Sem par e sem carta igual: <b>60 / 40</b> pra carta mais alta</li></ul>")}`]);

L("w1l3",
["Quando vale a pena pagar",`<p>Imagine que um amigo propõe: você coloca R$ 10 e, se ganhar, leva um total de R$ 40. Você precisa ganhar toda vez? Não. Ganhando 1 em cada 4, já empata.</p><p>No poker é igual. Você não precisa ser o favorito pra pagar. Só precisa ganhar <b>vezes suficientes pelo preço</b>.</p><p>Comparar o preço com o prêmio se chama <b>pot odds</b>.</p>`],
["A conta em três passos",`${cad("pote de 100, ele aposta 50",conta("Quanto eu pago? <b>50</b>.","Quanto vai ter no meio depois? 100 + 50 dele + 50 meus = <b>200</b>.","Divido: 50 ÷ 200 = <b>25%</b>.")+"<p>Se você ganha mais de 25 em cada 100 vezes, pague. Se ganha menos, desista.</p>")}
<p>Pra não fazer conta na mesa, decore estes três:</p><table class="t"><tr><th>Ele aposta</th><th>Você precisa ganhar</th></tr><tr><td>Um terço do pote</td><td>20 em 100</td></tr><tr><td>Metade do pote</td><td>25 em 100</td></tr><tr><td>O pote inteiro</td><td>33 em 100</td></tr></table>
${warn("<p>Esquecer de somar o seu próprio pagamento. No exemplo, 50 ÷ 150 dá 33% e está errado. O certo é 50 ÷ 200.</p>")}`],
["Quanto a jogada rende: EV",`<p><b>EV</b> é quanto você ganha ou perde <b>em média</b> por vez, se repetir a mesma jogada muitas vezes.</p>${cad("mesmo pote, e você ganha 3 em cada 10",conta("Ganhando, você leva os 150 que já estavam lá. 3 vezes × 150 = <b>450</b>.","Perdendo, perde os 50 que pagou. 7 vezes × 50 = <b>350</b>.","450 − 350 = 100 em 10 mãos, ou <b>+10 por mão</b>.")+"<p>Você perdeu 7 das 10 mãos e mesmo assim saiu ganhando. Isso é jogar bem.</p>")}
<p>EV positivo: faça. EV negativo: não faça. É a regra que decide tudo no poker.</p>`],
["Usando isso num all-in",`<p>No all-in é a mesma conta.</p>${cad("ele vai all-in de 10 bb e você está no big blind",conta("Você já colocou 1 bb. Falta pagar <b>9 bb</b>.","O pote final fica 10 dele + 10 seus = <b>20 bb</b>.","9 ÷ 20 = <b>45%</b>.")+`<p>Você precisa ganhar 45 em cada 100. Com menos fichas fica mais barato: contra um all-in de 3 bb, só 33 em 100.</p>`)}
${bolso("<ul><li>O que pago ÷ pote final (com o meu dinheiro junto)</li><li>Metade do pote: 25%. Pote inteiro: 33%</li><li>Tenho mais chance que isso? Pago.</li></ul>")}`]);

L("w1l4",
["Cartas que te salvam",`<p>Às vezes sua mão ainda não é nada, mas está quase. As cartas que faltam pra ela ficar boa se chamam <b>outs</b>. Uma mão assim, esperando carta, se chama <b>draw</b>.</p>${cad("falta uma de copas",`<p>Sua mão:</p>${cx("Ah 7h")}<p>Na mesa:</p>${cx("Kh 9h 2s")}<p>O baralho tem 13 copas. Você já vê 4. Sobram <b>9</b> que te dão o flush. São 9 outs.</p>`)}`],
["Contando os draws mais comuns",`<p><b>Quatro do mesmo naipe (flush draw): 9 outs.</b> É o exemplo que você acabou de ver.</p><p><b>Sequência aberta dos dois lados: 8 outs.</b> Você tem 9-8 e a mesa tem 7-6. Serve qualquer 10 ou qualquer 5.</p>${cx("9s 8d 7h 6c")}
<p><b>Sequência com buraco no meio (gutshot): 4 outs.</b> Você tem 9-8 e a mesa tem Q-J. Só o 10 serve.</p>${cx("9s 8d Qh Jc")}
<p><b>Duas cartas maiores que a mesa: 6 outs.</b> Você tem AK e a mesa é 9-6-2. Serve um Ás (3) ou um Rei (3) pra fazer par.</p>`],
["De outs para porcentagem",`<p>Tem um truque que todo mundo usa:</p><ul><li><b>No flop</b>, ainda vêm 2 cartas: outs <b>× 4</b></li><li><b>No turn</b>, só vem 1 carta: outs <b>× 2</b></li></ul>
${cad("flush draw no flop",conta("São 9 outs.","9 × 4 = <b>36%</b>. (O valor exato é 35%.)","No turn, seria 9 × 2 = <b>18%</b>."))}
${warn("<p>Usar o × 4 quando ele ainda pode apostar no turn. Esses 36% só valem se você vir as duas cartas. Se vai ter que pagar outra aposta, faça a conta de uma carta: × 2.</p>")}`],
["Juntando com o preço",`${cad("vale pagar?",`<p>Você está no turn com flush draw. O pote tem 100 e ele aposta 50.</p>${conta("Preço: 50 ÷ 200 = preciso de <b>25%</b>.","Minha chance: 9 × 2 = <b>18%</b>.","18 é menor que 25: em princípio, <b>desista</b>.")}`)}
<p>Tem uma exceção: se você acertar e ele ainda pagar mais uma aposta no river, o prêmio fica maior. Essas fichas que você espera ganhar depois se chamam <b>implied odds</b>. No exemplo, você precisaria ganhar mais uns 75 no river pra valer a pena.</p>
<p>Isso só funciona quando os dois ainda têm bastante ficha. Com 15 bb, quase não sobra nada pra ganhar depois.</p>
${bolso("<ul><li>Flush draw 9, sequência aberta 8, gutshot 4</li><li>Flop × 4, turn × 2</li><li>Compare com o preço da aposta</li></ul>")}`]);

L("w1l5",
["Dois jeitos de ganhar um pote",`<p>Quem <b>paga</b> só ganha de um jeito: tendo a melhor mão no final.</p><p>Quem <b>aposta</b> ganha de dois jeitos: tendo a melhor mão, ou fazendo o outro desistir.</p><p>Essa segunda forma se chama <b>fold equity</b>. É por isso que bons jogadores preferem apostar a pagar.</p>${cad("você não tem nada",`${cx("7s 5s")}<p>Você aposta, ele desiste, você leva o pote. Ninguém viu suas cartas. O seu 7-5 ganhou de uma mão melhor.</p>`)}`],
["Quando um blefe dá lucro",`<p>Um blefe não precisa funcionar sempre. Precisa funcionar <b>vezes suficientes</b>.</p>${cad("pote de 100, você blefa 50",conta("Você arrisca <b>50</b> pra ganhar <b>100</b>.","50 ÷ (100 + 50) = <b>33%</b>.","Se ele desiste mais de 1 em cada 3 vezes, você lucra."))}
<table class="t"><tr><th>Você aposta</th><th>Ele precisa desistir</th></tr><tr><td>Um terço do pote</td><td>1 em cada 4 vezes</td></tr><tr><td>Metade do pote</td><td>1 em cada 3</td></tr><tr><td>O pote inteiro</td><td>1 em cada 2</td></tr></table><p>Quanto maior o blefe, mais vezes ele precisa funcionar.</p>`],
["Não desistir demais",`<p>Agora vire o jogo: é ele que aposta. Se você desiste toda vez que não tem mão forte, ele percebe e começa a apostar com qualquer coisa.</p><p>Existe um número que diz quanto do seu jogo você precisa defender. O nome é <b>MDF</b>.</p>${cad("ele aposta 50 num pote de 100",conta("Pote ÷ (pote + aposta) = 100 ÷ 150 = <b>67%</b>.","De cada 100 mãos que você poderia ter ali, continue com as 67 melhores.","Desista das 33 piores."))}
${warn("<p>Seguir esse número contra todo mundo. Ele serve contra quem blefa bastante. No começo, a maioria dos rivais blefa pouco em aposta grande. Contra eles, pode desistir mais.</p>")}`],
["Blefar com chance de melhorar",`<p>O melhor blefe é aquele que ainda pode virar mão boa. Chama <b>semi-blefe</b>.</p>${cad("flush draw e aposta",`<p>Sua mão e a mesa:</p>${cx("Ah 7h Kh 9h 2s")}<p>Você aposta. Se ele desiste, ganhou. Se ele paga, você ainda completa o flush umas 35 em 100 vezes. São duas chances em uma jogada só.</p>`)}
<p>O all-in com poucas fichas, que você vai treinar no Mundo 3, usa a mesma ideia: ou ele desiste, ou você ainda tem chance.</p>
${bolso("<ul><li>Quem aposta tem dois jeitos de ganhar</li><li>Blefe de metade do pote: precisa funcionar 1 em 3</li><li>Prefira blefar com mão que ainda pode melhorar</li></ul>")}`]);

L("w1b",["O que cai no chefe",`<p>Aqui entra um pouco de tudo do Mundo 1. Se travar em alguma pergunta, use o botão <b>Dica</b>.</p><table class="t"><tr><th>Pergunta</th><th>Como resolver</th></tr><tr><td>De quantos jeitos vem a mão?</td><td>Par 6, mesmo naipe 4, naipes diferentes 12</td></tr><tr><td>Quem ganha o all-in?</td><td>Par contra maiores 55/45, carta igual 70/30, par contra par 80/20</td></tr><tr><td>Vale pagar?</td><td>O que pago ÷ pote final</td></tr><tr><td>Qual a chance do draw?</td><td>Flop × 4, turn × 2</td></tr><tr><td>O blefe dá lucro?</td><td>Aposta ÷ (pote + aposta)</td></tr><tr><td>Quanto eu defendo?</td><td>Pote ÷ (pote + aposta)</td></tr></table>`]);

/* ===== mundo 2 ===== */
L("w2l1",
["O que torna o torneio diferente",`<p>Num torneio você paga uma entrada e recebe fichas. Quando elas acabam, você sai. Isso muda tudo por três motivos:</p><ol><li><b>Os blinds sobem.</b> Suas fichas perdem força mesmo se você não jogar nada.</li><li><b>Fichas não são dinheiro.</b> O prêmio depende da sua colocação.</li><li><b>Quando a recompra acaba, não tem volta.</b> Perdeu tudo, acabou.</li></ol><p>Então o objetivo não é jogar todas as mãos. É sobreviver e crescer na hora certa.</p>`],
["Conte sempre em big blinds",`<p>Um stack de 10.000 fichas é bom? Depende do blind.</p>${cad("as mesmas 10.000 fichas",conta("Blinds 50/100: 10.000 ÷ 100 = <b>100 bb</b>. Você está tranquilo.","Blinds 250/500: 10.000 ÷ 500 = <b>20 bb</b>. Hora de prestar atenção.","Blinds 500/1.000: 10.000 ÷ 1.000 = <b>10 bb</b>. Hora de agir."))}
<p>Antes de cada mão, faça essa divisão. É o hábito mais importante deste curso.</p>`],
["Quanto tempo você ainda tem",`<p>A cada volta da mesa você paga o small blind, o big blind e o ante. Some os três e veja quantas voltas suas fichas aguentam. Esse número se chama <b>M</b>.</p>${cad("blinds 500/1.000, ante 1.000 e 15.000 fichas",conta("Uma volta custa 500 + 1.000 + 1.000 = <b>2.500</b>.","15.000 ÷ 2.500 = <b>6 voltas</b>.","Você está na zona laranja: tem pouco tempo."))}
<table class="t"><tr><th>Voltas (M)</th><th>Zona</th><th>O que fazer</th></tr><tr><td>20 ou mais</td><td>Verde</td><td>Jogar com calma</td></tr><tr><td>10 a 20</td><td>Amarela</td><td>Cortar as jogadas arriscadas</td></tr><tr><td>6 a 10</td><td>Laranja</td><td>Quase só all-in ou desistir</td></tr><tr><td>Menos de 6</td><td>Vermelha</td><td>Achar logo uma mão razoável e ir all-in</td></tr></table>`],
["As fases do torneio",`<ul><li><b>Começo:</b> muita ficha, sem pressa. Jogue mãos boas e evite perder tudo com um par só.</li><li><b>Meio:</b> os blinds já doem. Comece a roubar mais.</li><li><b>Bolha:</b> falta pouco pro prêmio. Muita gente joga com medo.</li><li><b>Mesa final:</b> cada jogador que cai aumenta o seu prêmio.</li></ul>
${warn("<p>Com poucas fichas, sentar e esperar AA. Um par de ases vem 1 vez a cada 221 mãos. Suas fichas acabam bem antes.</p>")}
${bolso("<ul><li>Fichas ÷ big blind = quantos bb você tem</li><li>Mais de 40 bb: jogo normal</li><li>Menos de 10 bb: all-in ou desistir</li></ul>")}`]);

L("w2l2",
["Por que aumentar em vez de só pagar",`<p>Abrir o pote é ser o primeiro a aumentar. Quando você aumenta, pode ganhar na hora, porque todos podem desistir. Quando só paga o big blind (o <b>limp</b>), ninguém desiste.</p>${cad("aumento de 2,2 bb no botão",conta("No meio já tem 0,5 + 1 + 1 de ante = <b>2,5 bb</b>.","Você arrisca <b>2,2 bb</b> pra ganhar isso.","2,2 ÷ (2,2 + 2,5) = 47%. Se os dois desistirem um pouco menos que metade das vezes, já empata.")+"<p>E quando pagam, você ainda pode ganhar depois.</p>")}`],
["A cadeira onde você senta importa",`<p>Quem fala primeiro tem muita gente depois. Alguém pode ter mão boa. Quem está no botão só tem dois jogadores depois, e ainda fala por último no resto da mão.</p>
<table class="t"><tr><th>Lugar</th><th>De cada 100 mãos, abra</th><th>Exemplos que ainda entram</th></tr><tr><td>Primeiros a falar (UTG)</td><td>umas 15</td><td>A10 do mesmo naipe, KQ, par de 7</td></tr><tr><td>Meio da mesa</td><td>umas 20</td><td>K10 do mesmo naipe, AJ, par de 5</td></tr><tr><td>Logo antes do botão (CO)</td><td>umas 30</td><td>K9 do mesmo naipe, A10, 9-8 do mesmo naipe</td></tr><tr><td>Botão (BTN)</td><td>umas 45</td><td>Qualquer Ás, qualquer par, K10, 7-6 do mesmo naipe</td></tr></table><p>São números aproximados, pra quem tem 40 bb ou mais. Repare: no botão você joga <b>três vezes mais mãos</b> do que sendo o primeiro.</p>`],
["A mesma mão, duas decisões",`${cx("Ks 9s")}<p><b>Primeiro a falar, mesa de 9:</b> desista. São 8 jogadores depois de você. Alguém pode ter KQ, KJ ou AK, e aí o seu Rei está dominado.</p><p><b>No botão, todos desistiram:</b> aumente pra uns 2,2 bb. Só faltam dois jogadores.</p>
<p>Por que cartas do mesmo naipe e seguidas valem mais? Porque viram flush e sequência, e com isso ganham potes grandes.</p>
${warn("<p>Jogar qualquer Ás de qualquer lugar. A♦7♣ nas primeiras posições é cilada: quem continua costuma ter um Ás melhor.</p>")}`],
["Tamanho e ajustes",`<p>Aumente sempre do mesmo tamanho, entre <b>2 e 2,5 bb</b>. Se você aumenta mais só com mão boa, os outros percebem.</p><p>Depois olhe quem está nos blinds:</p><ul><li><b>Eles desistem muito?</b> Roube com mais mãos.</li><li><b>Eles pagam tudo?</b> Jogue mãos melhores e aposte quando acertar.</li><li><b>Tem alguém com poucas fichas doido pra ir all-in?</b> Evite abrir com mão que você não quer pagar depois.</li></ul>
${bolso("<ul><li>Primeiro a falar: poucas mãos</li><li>Botão: quase metade das mãos</li><li>Aumente 2 a 2,5 bb, nunca só pague</li></ul>")}`]);

L("w2l3",
["O big blind tem desconto",`<p>No big blind você já colocou 1 bb antes de ver as cartas. Quando alguém aumenta, você só completa a diferença.</p>${cad("o botão aumenta pra 2 bb",conta("Falta colocar 2 − 1 = <b>1 bb</b>.","O pote final fica 2 + 2 + 0,5 + 1 de ante = <b>5,5 bb</b>.","1 ÷ 5,5 = <b>18%</b>. Só precisa ganhar 18 em cada 100 vezes."))}<p>É muito barato. Por isso o big blind joga mãos que ninguém jogaria em outro lugar.</p>`],
["Mas cuidado: você fala primeiro",`<p>Depois do flop, você decide antes do botão, sem saber o que ele vai fazer. Isso faz você desistir em mãos que até ganharia.</p><p>Então, na dúvida, prefira mãos que <b>conseguem continuar</b> depois do flop:</p><p><b>Boas pra pagar:</b> seguidas ou do mesmo naipe.</p>${cx("8s 7s")}<p><b>Ruins, mesmo com desconto:</b> separadas e de naipes diferentes.</p>${cx("Jd 3c")}`],
["Quem aumentou?",`<p>O preço é parecido, mas a força do rival muda muito.</p><ul><li><b>Contra o botão:</b> ele aumenta com quase metade das mãos. Pague bastante.</li><li><b>Contra o primeiro a falar:</b> ele só aumenta com mão boa. Pague com bem menos.</li></ul>${cad("K♦8♣ no big blind",`${cx("Kd 8c")}<p>Contra o botão com aumento de 2 bb: pode pagar. Contra o primeiro a falar: desista, porque ele muitas vezes tem um Rei melhor.</p>`)}
<p>E olhe o tamanho. Contra 2 bb você precisa de 18%. Contra 3 bb, de 27%. Quanto maior o aumento, menos mãos você paga.</p>`],
["Às vezes é melhor aumentar",`<p>Com mão muito boa (par de 10 pra cima, AK, AQ), não só pague: <b>aumente em cima</b>. Isso se chama <b>3-bet</b> e é o assunto da próxima fase.</p>
${warn("<p>Pagar por orgulho: “é o meu blind, não vou deixar”. Aquele 1 bb já não é seu, está no pote. Pague porque a conta fecha, não pra defender a honra.</p>")}
${bolso("<ul><li>Falta pagar = aumento − 1</li><li>Contra o botão: pague bastante</li><li>Contra os primeiros a falar: aperte</li><li>Mesmo naipe e seguidas primeiro</li></ul>")}`]);

L("w2l4",
["O que é 3-bet",`<p>É aumentar em cima de quem já aumentou. O nome vem da contagem: o big blind é a primeira aposta, o aumento é a segunda, o seu é a <b>terceira</b>.</p>${cad("com 50 bb",`<p>O CO aumenta pra 2 bb. Você está no botão:</p>${cx("Ah Qh")}<p>Você aumenta pra uns 6 bb. Ou ele desiste e você ganha na hora, ou o pote cresce com a sua mão boa.</p>`)}<p>Tamanho fácil de lembrar: <b>3 vezes</b> o aumento dele se você fala por último, <b>4 vezes</b> se você fala primeiro.</p>`],
["Com 12 a 25 bb: all-in direto",`<p>Com menos fichas, um 3-bet normal já gasta metade do stack. Aí não faz sentido aumentar e desistir depois. A jogada vira <b>all-in ou nada</b>. Esse all-in em cima do aumento se chama <b>reshove</b>.</p><p>Ele funciona porque muita gente aumenta com mão mediana e não quer arriscar o torneio com ela.</p>${cad("você tem 15 bb no botão",`<p>O CO aumenta pra 2 bb. No meio já tem 2 + 0,5 + 1 + 1 = <b>4,5 bb</b>.</p>${cx("As 5s")}<p>Você vai all-in. Se ele desistir, você ganha 4,5 bb: suas fichas crescem 30% sem ver uma carta. Se ele pagar com AJ, você ainda ganha 1 em cada 3 vezes.</p>`)}`],
["Com quais mãos e contra quem",`<ul><li><b>Sempre boas:</b> par de 7 pra cima, AK, AQ, AJ.</li><li><b>Boas contra quem aumenta demais:</b> Ás com carta baixa do mesmo naipe, KQ, KJ do mesmo naipe.</li><li><b>Ruins:</b> J7, 9-6 e parecidas. Se ele pagar, você está perdido.</li></ul>
<p>Mais importante que as suas cartas é <b>quem aumentou</b>:</p><ul><li>Botão ou CO que aumenta toda hora: alvo perfeito.</li><li>Primeiro a falar: ele tem mão forte. Só vá com mão forte também.</li><li>Alguém que nunca desiste: só com mão boa.</li></ul>`],
["Erro comum e resumo",`${warn("<p>Com 15 bb, só pagar o aumento “pra ver o flop”. Você só acerta um par ou melhor em cerca de 1 em cada 3 flops. Nas outras, joga fora 2 bb, e isso faz falta.</p>")}
<p>E com 60 bb ou mais? Não vá all-in: é ficha demais pra ganhar 4,5 bb. Faça o 3-bet normal.</p>
${bolso("<ul><li>Mais de 25 bb: 3-bet de 3 ou 4 vezes</li><li>12 a 25 bb: all-in ou desistir</li><li>Escolha rivais que aumentam muito</li><li>Um Ás na mão ajuda, porque atrapalha AA e AK dele</li></ul>")}`]);

L("w2b",["O que cai no chefe",`<table class="t"><tr><th>Assunto</th><th>Lembrete</th></tr><tr><td>Quantos bb eu tenho?</td><td>Fichas ÷ big blind</td></tr><tr><td>Quantas voltas aguento?</td><td>Fichas ÷ (small + big + ante)</td></tr><tr><td>Abrir o pote</td><td>Poucas mãos no começo da mesa, quase metade no botão</td></tr><tr><td>Big blind</td><td>Só falta pagar aumento − 1</td></tr><tr><td>All-in em cima do aumento</td><td>Entre 12 e 25 bb, contra quem aumenta muito</td></tr></table>`]);
