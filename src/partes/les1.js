/* ---------- lições: referências ---------- */
const LES={};
const REF={
  rl:q=>({t:`RegLife no YouTube: vídeos sobre “${q}”`,u:`https://www.youtube.com/@RegLife/search?query=${encodeURIComponent(q)}`}),
  rlc:{t:"Canal RegLife no YouTube",u:"https://www.youtube.com/@RegLife"},
  gtw:{t:"Blog do GTO Wizard (artigos de teoria)",u:"https://blog.gtowizard.com/"},
  gtwapp:{t:"GTO Wizard (solver e trainer)",u:"https://gtowizard.com/"},
  gg:{t:"GGPoker (torneios PKO e MTT online)",u:"https://ggpoker.com/"},
  icmtips:{t:"PokerNews: 5 dicas de ICM do GTO Wizard (risk premium)",u:"https://www.pokernews.com/strategy/crush-poker-tournaments-this-year-with-these-5-icm-tips-46532.htm"},
  icmboost:{t:"PokerNews: como o ICM protege seu equity de torneio",u:"https://www.pokernews.com/strategy/icm-boosts-tournament-equity-minimizes-risk-46536.htm"},
  rp:{t:"PokerStrategy: o conceito de risk premium",u:"https://www.pokerstrategy.com/strategy/sit-and-go/chip-value-risk-premium-concept/1/"},
  bubble:{t:"PokerNews: GTO Wizard, roubar na bolha com stack curto",u:"https://www.pokernews.com/strategy/how-to-steal-on-the-bubble-with-a-short-stack-gto-wizard-49314.htm"},
  pko1:{t:"PokerNews: guia do GTO Wizard para PKO",u:"https://www.pokernews.com/strategy/understanding-how-to-play-knockout-poker-tournaments-46530.htm"},
  pko2:{t:"PokerNews: formatos knockout e bounty power (GTO Wizard)",u:"https://www.pokernews.com/strategy/your-guide-to-knockout-poker-formats-47675.htm"},
  pko3:{t:"PokerListings: ICM contra bounties no PKO",u:"https://www.pokerlistings.com/poker-strategies/icm-vs-bounties-two-opposite-forces-in-pko-strategy"},
  pko4:{t:"PokerListings: modelo prático de valor do bounty",u:"https://www.pokerlistings.com/poker-strategies/calculating-bounty-value-in-pko-tournaments-a-practical-pko-model"},
  bbw:{t:"PokerNews: defesa do BB com ranges largos",u:"https://www.pokernews.com/strategy/getting-comfortable-with-wider-ranges-big-blind-play-29349.htm"},
  gto:{t:"PokerNews: o que é GTO, fundamentos pelo GTO Wizard",u:"https://www.pokernews.com/strategy/what-is-gto-poker-gto-wizard-breaks-down-the-fundamentals-52001.htm"}
};
const ex=(t,b)=>`<div class="ex"><p class="lbl">${t}</p>${b}</div>`;
const warn=b=>`<div class="warn"><p class="lbl">Erro comum</p>${b}</div>`;
const pro=b=>`<div class="pro"><p class="lbl">Como os pros pensam</p>${b}</div>`;
const chk=(q,a)=>`<details class="chk"><summary>Teste rápido: ${q}</summary><p>${a}</p></details>`;
const mesa=items=>`<div class="mesa"><p class="lbl">Na mesa, em 10 segundos</p><ol>${items.map(x=>`<li>${x}</li>`).join("")}</ol></div>`;

/* ================= MUNDO 1 ================= */
LES.w1l1={chapters:[
{t:"Por que contar combos",h:`
<p>Quando um rival aposta, ele não tem “uma mão”: ele tem um <b>range</b>, o conjunto de todas as mãos que ele jogaria daquele jeito. Pensar em ranges é a primeira grande mudança entre o jogador recreativo e o profissional. O recreativo pergunta “ele tem AA?”. O profissional pergunta “de todas as mãos que ele joga assim, quantas me ganham e quantas eu ganho?”.</p>
<p>Para responder isso, você precisa saber quantas vezes cada mão aparece. Essa contagem se chama <b>combos</b> (combinações). Não basta saber que o rival “pode ter AA ou AK”: AK aparece quase três vezes mais que AA no baralho, e isso muda completamente a decisão.</p>
<p>Um baralho tem 52 cartas. O número de mãos iniciais diferentes de duas cartas é 52 × 51 / 2 = <b>1.326 combos</b>. A grade 13×13 que você vê no Laboratório agrupa esses 1.326 combos em 169 “tipos” de mão: 13 pares, 78 suited e 78 offsuit.</p>`},
{t:"As três contas que você precisa decorar",h:`
<p><b>Par (ex.: 99):</b> você escolhe 2 naipes entre 4. São 4 × 3 / 2 = <b>6 combos</b>: ♠♥, ♠♦, ♠♣, ♥♦, ♥♣, ♦♣.</p>
<p><b>Suited (ex.: KQs):</b> as duas cartas do mesmo naipe. Há 4 naipes, então <b>4 combos</b>.</p>
<p><b>Offsuit (ex.: KQo):</b> naipes diferentes. O K pode ter 4 naipes e a Q 3 naipes diferentes do K: 4 × 3 = <b>12 combos</b>.</p>
<p>Somando suited e offsuit, qualquer mão sem par tem <b>16 combos</b>. Guarde a proporção: <b>par 6, suited 4, offsuit 12</b>.</p>
${ex("Exemplo resolvido",`<p>O rival dá all-in e você acha que ele tem {AA, KK, AK}. Quantas vezes cada mão aparece?</p><table class="t"><tr><th>Mão</th><th>Combos</th><th>Fatia do range</th></tr><tr><td>AA</td><td>6</td><td>21%</td></tr><tr><td>KK</td><td>6</td><td>21%</td></tr><tr><td>AK</td><td>16</td><td>57%</td></tr><tr><td><b>Total</b></td><td>28</td><td>100%</td></tr></table><p>Mais da metade do range é AK. Com QQ você está atrás de AA e KK (cerca de 18% de equity) mas na frente de AK (cerca de 57%). Contra o range inteiro, a QQ tem cerca de 40%: bem mais do que o “ele sempre tem AA” da intuição sugere.</p>`)}
${chk("quantos combos tem o range {TT+, AQs+}?","TT, JJ, QQ, KK, AA = 5 pares × 6 = 30. AKs e AQs = 2 × 4 = 8. Total: 38 combos.")}`},
{t:"Blockers: as suas cartas mudam o range dele",h:`
<p>As cartas que estão na sua mão (e no board) não podem estar na mão do rival. Isso se chama <b>remoção de cartas</b> ou efeito <b>blocker</b>.</p>
<p>Com um Ás na mão, restam 3 Ases no baralho. O rival só pode ter AA de 3 × 2 / 2 = <b>3 combos</b> (eram 6). AK passa de 16 para 3 × 4 = <b>12</b>. Se você tem A e K, o AK dele cai para 3 × 3 = <b>9</b> e o AA e o KK para 3 cada.</p>
${ex("Por que A5s é um blefe famoso",`<p>Você dá 3-bet com A♠5♠. O rival continua com {AA, KK, AK}. Sem blocker seriam 28 combos; com o seu Ás, AA cai para 3 e AK para 12: 3 + 6 + 12 = <b>21 combos</b>. Você removeu 25% das mãos que te pagam ou te dão 4-bet. Além disso, quando é pago, o A5s ainda faz flush e sequência baixa (wheel). Por isso ele aparece tanto nos ranges de 3-bet e de reshove.</p>`)}
${warn(`<p>Contar blockers de forma isolada e esquecer o range todo. Um blocker muda alguns combos; ele não transforma uma decisão ruim em boa. Use como critério de desempate entre mãos parecidas.</p>`)}
${pro(`<p>No river, antes de blefar, o reg pergunta: “minha mão bloqueia as mãos com que ele vai pagar, ou as mãos com que ele vai foldar?”. O blefe ideal bloqueia os calls (ex.: segurar um coração quando o flush é a mão que paga) e não bloqueia os folds.</p>`)}`},
{t:"Resumo para levar",h:`
${mesa(["Pense no range, não numa mão.","Par 6, suited 4, offsuit 12; AK inteiro 16.","Cada carta que você segura tira combos do rival: um Ás tira metade dos AA (6 → 3).","Use blockers para escolher blefes e para desempatar decisões parecidas."])}
<p>Na prática, nas perguntas desta fase você vai contar combos de mãos, de ranges e com blockers. Faça a conta de cabeça antes de escolher: é exatamente o cálculo que você fará na mesa.</p>`}
],refs:[REF.rl("combos blockers"),REF.gtw]};

LES.w1l2={chapters:[
{t:"O que é equity",h:`
<p><b>Equity</b> é a parte do pote que é “sua” em média, se todas as cartas forem distribuídas até o river. Se você tem 60% de equity num pote de 100, a sua parte esperada é 60. Você nem sempre ganha 60: ganha 100 em 60% das vezes e 0 em 40%. A média de longo prazo é 60.</p>
<p>No pré-flop, toda decisão de all-in é uma comparação entre a sua equity contra o range do rival e a equity que o preço exige. Por isso o profissional precisa ter de cabeça os confrontos típicos.</p>`},
{t:"Os confrontos que você precisa saber",h:`
<p>Números calculados pelo próprio app (simulação de 20 mil boards por par de mãos):</p>
<table class="t"><tr><th>Confronto</th><th>Equity aproximada</th><th>Nome</th></tr>
<tr><td>AA contra KK</td><td>82% contra 18%</td><td>Par maior contra par menor</td></tr>
<tr><td>JJ contra T9s</td><td>82% contra 18%</td><td>Par contra duas cartas menores</td></tr>
<tr><td>QQ contra AKo</td><td>57% contra 43%</td><td>“Coin flip”</td></tr>
<tr><td>22 contra AKs</td><td>50% contra 50%</td><td>Par baixo contra overcards suited</td></tr>
<tr><td>AKo contra AQo</td><td>74% contra 26%</td><td>Dominação (mesma carta, kicker melhor)</td></tr>
<tr><td>AKo contra KQo</td><td>75% contra 25%</td><td>Dominação</td></tr>
<tr><td>ATo contra KJo</td><td>60% contra 40%</td><td>Uma carta alta contra duas médias</td></tr>
<tr><td>AA contra AKo</td><td>93% contra 7%</td><td>Par dominando</td></tr></table>
<p>Três regras práticas saem dessa tabela:</p>
<ol><li><b>Par contra par:</b> o maior tem cerca de 80%.</li><li><b>Par contra duas cartas maiores:</b> é quase cara ou coroa (50% a 57% para o par).</li><li><b>Dominação</b> é o pior cenário: a mão dominada fica com 25% a 30%.</li></ol>`},
{t:"Equity contra um range",h:`
<p>Na mesa você nunca enfrenta uma mão só. A equity contra um range é a <b>média ponderada pelos combos</b> das equities contra cada mão do range.</p>
${ex("Exemplo resolvido",`<p>Você tem 88 e o rival dá shove com {AA, KK, QQ, AK, AQ}. Combos: pares 3 × 6 = 18; AK 16; AQ 16. Total 50.</p><p>88 tem cerca de 19% contra os pares maiores e cerca de 55% contra AK e AQ.</p><p>Equity = (18 × 19% + 32 × 55%) / 50 = (3,4 + 17,6) / 50 ≈ <b>42%</b>.</p><p>Se o rival tivesse um range mais largo, com A9, KQ e 77, a equity do 88 subiria bastante. É assim que o Laboratório calcula a equity de cada mão contra o range de Nash.</p>`)}
${pro(`<p>O reg não tenta adivinhar a mão exata. Ele estima o range a partir da posição, do stack e do perfil do rival e pergunta: “a minha mão está na frente ou atrás da média desse range?”. Essa estimativa melhora com volume e revisão.</p>`)}
${warn(`<p>Pensar “ele sempre tem AK quando dá all-in”. Ranges de shove com 10 bb no BTN têm mais de 40% das mãos, incluindo K8o e 54s. Subestimar a largura do range é o erro número um ao pagar all-ins.</p>`)}`},
{t:"Equity bruta e equity realizada",h:`
<p>A equity da tabela supõe que a mão vai até o river sem mais apostas. Com stacks fundos isso não acontece: você pode foldar no flop com uma mão que teria ganho. A parte da equity que você realmente leva se chama <b>equity realizada</b>.</p>
<ul><li>Em posição você realiza mais que a sua equity bruta.</li><li>Fora de posição você realiza menos.</li><li>Mãos suited e conectadas realizam melhor que offsuit desconectadas.</li></ul>
<p>Em all-in pré-flop não há decisões futuras, então equity bruta e realizada são iguais. É por isso que o push/fold é a parte do poker mais próxima de ser “resolvida” e a melhor para começar a estudar.</p>
${mesa(["Par contra par: 80/20.","Par contra overcards: cerca de 50/50.","Dominado: 25–30%.","Contra range, faça a média pelos combos."])}`}
],refs:[REF.rl("equity poker"),REF.gtw]};

LES.w1l3={chapters:[
{t:"Pot odds: o preço do call",h:`
<p>Quando alguém aposta, você recebe um preço. <b>Pot odds</b> é a relação entre o que você paga e o que pode ganhar. A forma mais útil para a mesa é transformar isso direto em <b>equity necessária</b>:</p>
<div class="formula">equity necessária = valor do call / pote final (incluindo o seu call)</div>
${ex("Exemplo resolvido",`<p>Pote de 100, o rival aposta 50. Você paga 50. O pote final é 100 + 50 + 50 = 200. Equity necessária = 50 / 200 = <b>25%</b>.</p><p>Se você tem mais de 25% de chance de ganhar, pagar dá lucro no longo prazo.</p>`)}
<p>Atalhos que os regs usam (sempre com o pote antes da aposta):</p>
<table class="t"><tr><th>Aposta do rival</th><th>Equity necessária</th></tr><tr><td>25% do pote</td><td>16,7%</td></tr><tr><td>33% do pote</td><td>20%</td></tr><tr><td>50% do pote</td><td>25%</td></tr><tr><td>75% do pote</td><td>30%</td></tr><tr><td>100% do pote</td><td>33%</td></tr><tr><td>150% do pote</td><td>37,5%</td></tr><tr><td>200% do pote</td><td>40%</td></tr></table>
${warn(`<p>Esquecer o seu próprio call no pote final. Com pote 100 e aposta 50, fazer 50 / 150 = 33% está errado; o certo é 50 / 200 = 25%.</p>`)}`},
{t:"Valor esperado (EV)",h:`
<p>O <b>EV</b> é o lucro médio de uma decisão se você repetisse a mesma situação infinitas vezes. Toda decisão boa de poker é a de maior EV.</p>
<div class="formula">EV do call = (equity × o que você ganha) − (1 − equity) × o que você perde</div>
${ex("Exemplo resolvido",`<p>Pote 100, aposta 50, você tem 30% de equity.</p><p>Ganhando, você leva 150 (100 do pote + 50 do rival). Perdendo, perde os 50 do call.</p><p>EV = 0,30 × 150 − 0,70 × 50 = 45 − 35 = <b>+10</b>.</p><p>Em mil repetições você ganharia cerca de 10.000 fichas com esse call, mesmo perdendo 700 das mil mãos.</p>`)}
<p>A equity necessária é exatamente o ponto em que o EV é zero. Com 25% no exemplo acima: 0,25 × 150 − 0,75 × 50 = 37,5 − 37,5 = 0.</p>
${pro(`<p>Os profissionais não ficam felizes por ganhar a mão nem tristes por perder. Eles medem se a decisão tinha EV positivo. É a base de todo o resto: GTO Wizard, solvers e ICM só calculam EV de formas mais sofisticadas.</p>`)}`},
{t:"Pot odds em torneio: o preço do all-in",h:`
<p>No push/fold a conta é a mesma. O rival dá all-in de S bb, você está no BB com 1 bb posto:</p>
<div class="formula">equity necessária = (S − 1) / (2S + dinheiro morto)</div>
<table class="t"><tr><th>Shove do SB (heads-up, sem ante)</th><th>Equity para o BB pagar</th></tr><tr><td>3 bb</td><td>33%</td></tr><tr><td>5 bb</td><td>40%</td></tr><tr><td>10 bb</td><td>45%</td></tr><tr><td>15 bb</td><td>47%</td></tr><tr><td>25 bb</td><td>48%</td></tr></table>
<p>Quanto menor o shove, mais barato é pagar. Com 3 bb você precisa de apenas 33%: quase qualquer mão serve, porque até 72o tem cerca de 30% contra um range largo.</p>
${chk("pote de 30, aposta de 30. Quanto de equity você precisa?","30 / (30 + 30 + 30) = 30 / 90 = 33%.")}
${mesa(["Equity necessária = call / pote final com o seu call.","Meio pote: 25%. Pote: 33%.","EV = equity × ganho − (1 − equity) × perda.","No all-in: (S − 1) / (2S + morto)."])}`}
],refs:[REF.rl("pot odds"),REF.gtw]};

LES.w1l4={chapters:[
{t:"Outs",h:`
<p><b>Outs</b> são as cartas que transformam a sua mão na mais forte. Com um flush draw (4 cartas do mesmo naipe), restam 13 − 4 = <b>9 outs</b>.</p>
<table class="t"><tr><th>Draw</th><th>Outs</th></tr><tr><td>Flush draw</td><td>9</td></tr><tr><td>Open-ended (sequência aberta dos dois lados, ex.: 8-7 em 6-5-x)</td><td>8</td></tr><tr><td>Gutshot (sequência por dentro)</td><td>4</td></tr><tr><td>Duas overcards</td><td>6</td></tr><tr><td>Flush draw + open-ended</td><td>15</td></tr><tr><td>Flush draw + gutshot</td><td>12</td></tr><tr><td>Par → trinca</td><td>2</td></tr></table>
${warn(`<p>Contar outs “sujos”. Se você tem open-ended mas duas das cartas da sequência também completam um flush para o rival, esses outs não valem 100%. Desconte as cartas que completam a mão dele.</p>`)}`},
{t:"Regra do 4 e do 2",h:`
<p>Para converter outs em equity sem calculadora:</p>
<div class="formula">Flop (2 cartas por vir): outs × 4 &nbsp;·&nbsp; Turn (1 carta por vir): outs × 2</div>
<table class="t"><tr><th>Outs</th><th>Flop → river (regra)</th><th>Real</th><th>Turn → river (regra)</th><th>Real</th></tr>
<tr><td>4</td><td>16%</td><td>16,5%</td><td>8%</td><td>8,7%</td></tr>
<tr><td>8</td><td>32%</td><td>31,5%</td><td>16%</td><td>17,4%</td></tr>
<tr><td>9</td><td>36%</td><td>35,0%</td><td>18%</td><td>19,6%</td></tr>
<tr><td>12</td><td>48%</td><td>45,0%</td><td>24%</td><td>26,1%</td></tr>
<tr><td>15</td><td>60%</td><td>54,1%</td><td>30%</td><td>32,6%</td></tr></table>
<p>Com muitos outs a regra do 4 exagera. Para 12 ou mais outs, use “outs × 4 − (outs − 8)”: 15 outs viram 60 − 7 = 53%.</p>
${warn(`<p>Usar a regra do 4 quando o rival vai apostar de novo no turn. Os 35% do flush draw só valem se você vir as duas cartas. Se o rival vai apostar no turn e você vai pagar, conte o preço das duas apostas.</p>`)}`},
{t:"Implied odds e reverse implied odds",h:`
<p><b>Implied odds</b> são as fichas que você espera ganhar depois de completar o draw. Elas permitem pagar mesmo sem as pot odds diretas.</p>
${ex("Exemplo resolvido",`<p>No turn, pote 100, aposta 50. Você tem flush draw com 9 outs: cerca de 20% de equity. O preço exige 25%. Pelas pot odds, fold.</p><p>Mas se você acertar e o rival pagar mais uma aposta de 50 no river, você ganha 150 + 50 = 200 ao acertar. EV = 0,2 × 200 − 0,8 × 50 = 40 − 40 = 0. Com mais de 50 de implied odds, o call passa a ser lucrativo.</p>`)}
<p><b>Reverse implied odds</b> são o oposto: você completa a mão e perde mais. Exemplo: completar um flush baixo quando o rival tem flush maior. Mãos como K2s e conectores pequenos offsuit sofrem muito com isso.</p>
${pro(`<p>Em torneio, implied odds dependem do stack efetivo. Com 20 bb há pouco para ganhar depois, então draws devem ser jogados agressivamente (semi-blefe) ou foldados. Com 100 bb, o call com draw ganha valor.</p>`)}
${mesa(["Conte os outs limpos.","Flop × 4, turn × 2.","Compare com a equity necessária.","Falta pouco? Pense nas implied odds e no stack efetivo."])}`}
],refs:[REF.rl("outs implied odds"),REF.gtw]};

LES.w1l5={chapters:[
{t:"Fold equity: a segunda forma de ganhar",h:`
<p>Quem aposta tem duas formas de ganhar: o rival folda (<b>fold equity</b>) ou você ganha no showdown (equity). Quem paga só tem a segunda. Essa assimetria explica por que agressão rende mais que passividade.</p>
<div class="formula">EV da aposta = P(fold) × pote + P(call) × (equity × pote final − aposta)</div><p>O pote final inclui a sua aposta e o call do rival.</p>
<p>A forma mais fácil de usar é o <b>blefe puro</b>: se você não tem equity nenhuma, a aposta só ganha quando o rival folda.</p>
<div class="formula">fold necessário (alpha) = aposta / (pote + aposta)</div>
${ex("Exemplo resolvido",`<p>Pote de 100. Você blefa 50. Alpha = 50 / 150 = <b>33%</b>. Se o rival folda mais que 1 vez a cada 3, o blefe dá lucro mesmo que nunca ganhe no showdown.</p><p>Com aposta de 100 (pote), alpha = 100 / 200 = 50%. Apostar maior exige mais fold.</p>`)}`},
{t:"MDF: o outro lado da moeda",h:`
<p>Se o rival consegue blefar com lucro quando você folda demais, quanto você precisa defender? É a <b>Minimum Defense Frequency (MDF)</b>:</p>
<div class="formula">MDF = pote / (pote + aposta) = 1 − alpha</div>
<table class="t"><tr><th>Aposta</th><th>Alpha (fold que o blefe precisa)</th><th>MDF (quanto você defende)</th></tr><tr><td>33% do pote</td><td>25%</td><td>75%</td></tr><tr><td>50%</td><td>33%</td><td>67%</td></tr><tr><td>75%</td><td>43%</td><td>57%</td></tr><tr><td>100%</td><td>50%</td><td>50%</td></tr><tr><td>200%</td><td>67%</td><td>33%</td></tr></table>
${warn(`<p>Seguir o MDF cegamente. O MDF supõe que o rival blefa com frequência equilibrada. Contra quem quase nunca blefa, foldar mais que o MDF é o certo; contra quem blefa demais, defenda mais. O MDF também ignora que algumas mãos do seu range simplesmente não têm equity para continuar.</p>`)}`},
{t:"Semi-blefe e push/fold",h:`
<p>O <b>semi-blefe</b> junta as duas formas de ganhar: você aposta com um draw. Se o rival folda, ganha na hora; se paga, ainda tem os seus outs.</p>
${ex("Exemplo resolvido",`<p>Flop, pote 20, stacks de 30. Você tem flush draw (35%). Dá all-in de 30. O rival folda 40% das vezes e, quando paga, você tem 35%.</p><p>EV = 0,4 × 20 + 0,6 × (0,35 × 80 − 30) = 8 + 0,6 × (28 − 30) = 8 − 1,2 = <b>+6,8</b>. Mesmo atrás quando pago, a fold equity torna o shove lucrativo.</p>`)}
<p>O push/fold do Mundo 3 é exatamente isso: o shove da SB com 10 bb ganha quando a BB folda (cerca de 63% das vezes) e ainda tem equity quando ela paga. Por isso mãos como K9o são shove com 10 bb, mesmo estando atrás do range de call.</p>
${pro(`<p>Os regs de torneio dizem “seja quem aposta, não quem paga”. É a fold equity: com stacks curtos, o primeiro a ir all-in tem a vantagem.</p>`)}
${mesa(["Blefe puro precisa de fold = aposta / (pote + aposta).","Defenda cerca de pote / (pote + aposta), ajustando ao rival.","Semi-blefe: fold equity + outs.","Stack curto: quem dá shove primeiro tem vantagem."])}`}
],refs:[REF.rl("fold equity"),REF.gtw,REF.gto]};

LES.w1b={chapters:[{t:"Revisão do Mundo 1",h:`
<p>O chefe mistura todos os temas do mundo. Antes de começar, confira as fórmulas:</p>
<table class="t"><tr><th>Conceito</th><th>Fórmula</th></tr>
<tr><td>Combos</td><td>Par 6, suited 4, offsuit 12; com um blocker o par cai para 3</td></tr>
<tr><td>Equity necessária</td><td>call / pote final com o seu call</td></tr>
<tr><td>EV do call</td><td>equity × ganho − (1 − equity) × call</td></tr>
<tr><td>Outs</td><td>flop × 4, turn × 2</td></tr>
<tr><td>Blefe puro (alpha)</td><td>aposta / (pote + aposta)</td></tr>
<tr><td>MDF</td><td>pote / (pote + aposta)</td></tr></table>
<p>Faça cada conta de cabeça antes de olhar as opções.</p>`}],refs:[REF.rlc]};

/* ================= MUNDO 2 ================= */
LES.w2l1={chapters:[
{t:"Torneio não é cash game",h:`
<p>No cash game as fichas são dinheiro e os blinds nunca mudam. No torneio:</p>
<ol><li><b>Os blinds sobem.</b> Um stack de 100 bb vira 20 bb em algumas horas se você não ganhar potes.</li><li><b>As fichas não são dinheiro.</b> Ganhar fichas não aumenta o seu prêmio na mesma proporção (tema do Mundo 5, ICM).</li><li><b>Você não pode recomprar</b> (a partir do fim do registro). Ser eliminado custa todo o valor futuro do torneio.</li></ol>
<p>Por isso a estratégia muda com a <b>profundidade do stack</b> e com a <b>fase do torneio</b>. Um profissional de torneio é um especialista em adaptar a estratégia a essas duas variáveis.</p>`},
{t:"Fases do torneio",h:`
<table class="t"><tr><th>Fase</th><th>Stacks típicos</th><th>Foco</th></tr>
<tr><td>Início</td><td>100 bb ou mais</td><td>Jogo pós-flop, explorar jogadores fracos, sem riscos desnecessários</td></tr>
<tr><td>Meio</td><td>25–60 bb</td><td>Abrir e roubar blinds, 3-bet, reshove; os antes deixam o pote maior</td></tr>
<tr><td>Pré-bolha e bolha</td><td>10–40 bb</td><td>ICM: stacks grandes pressionam, médios se protegem</td></tr>
<tr><td>Pós-bolha (ITM)</td><td>Variados</td><td>Onda de all-ins dos shorts; acumular para a mesa final</td></tr>
<tr><td>Mesa final</td><td>Variados</td><td>ICM máximo em cada salto de prêmio</td></tr>
<tr><td>Heads-up</td><td>Variados</td><td>Agressão máxima, ICM quase some</td></tr></table>
${pro(`<p>Os regs de MTT dizem que o torneio se ganha no meio e no fim, mas se perde no início. Sem riscos idiotas com 100 bb, e máxima atenção quando os stacks ficam entre 10 e 40 bb, onde está a maior parte das decisões de alto valor.</p>`)}`},
{t:"Stack em bb, M e ante",h:`
<p>Conte o stack sempre em big blinds. 30.000 fichas com blinds 500/1.000 são <b>30 bb</b>.</p>
<p><b>M de Harrington</b> mede quantas rodadas você sobrevive sem jogar:</p>
<div class="formula">M = stack / (SB + BB + total de antes)</div>
<p>Com <b>BB ante</b> (o formato padrão hoje: o BB paga um ante do tamanho do big blind para a mesa toda), uma rodada custa 0,5 + 1 + 1 = 2,5 bb. Então <b>M = bb / 2,5</b>. Com 25 bb, M = 10.</p>
<table class="t"><tr><th>Zona</th><th>M</th><th>Estratégia</th></tr><tr><td>Verde</td><td>20 ou mais</td><td>Jogo completo: abrir, pagar, 3-bet, pós-flop</td></tr><tr><td>Amarela</td><td>10 a 20</td><td>Menos especulação, mais reshove</td></tr><tr><td>Laranja</td><td>6 a 10</td><td>Open-shove e reshove, quase nada de pós-flop</td></tr><tr><td>Vermelha</td><td>abaixo de 6</td><td>Push/fold puro e largo</td></tr></table>
${ex("Exemplo resolvido",`<p>Blinds 1.000/2.000, ante de 250 em 9 jogadores. Seu stack: 36.000.</p><p>Custo da rodada = 1.000 + 2.000 + 9 × 250 = 5.250. M = 36.000 / 5.250 = <b>6,9</b>, zona laranja. Em bb: 18 bb. Você está no limite entre abrir pequeno e dar shove.</p>`)}
${warn(`<p>Pensar que o M baixo pede esperar AA. É o contrário: com M baixo cada rodada leva uma parte grande do stack, então você precisa usar a fold equity antes que ela acabe.</p>`)}
${mesa(["Converta tudo para bb.","Com BB ante, M ≈ bb / 2,5.","Abaixo de 10–12 bb: shove ou fold.","Ante = mais dinheiro morto = roubar mais."])}`}
],refs:[REF.rl("estrutura de torneio"),REF.rlc]};

LES.w2l2={chapters:[
{t:"Por que abrir com raise",h:`
<p>Ser o primeiro a entrar no pote com raise (<b>RFI</b>, raise first in) dá duas formas de ganhar: todos foldam e você leva o dinheiro morto, ou você joga o pote com a iniciativa. O <b>limp</b> (só pagar o BB) abre mão da fold equity e deixa o BB ver flop de graça, por isso quase não é usado fora do SB.</p>
<p>Com BB ante, o pote começa com 2,5 bb. Um open de 2,2 bb do BTN arrisca 2,2 para ganhar 2,5. Ele só precisa funcionar 2,2 / 4,7 = <b>47%</b> das vezes para lucrar só com o fold, sem contar o pós-flop.</p>`},
{t:"Ranges por posição",h:`
<p>A posição define o range por dois motivos: quantos jogadores ainda vão agir (risco de alguém ter mão forte) e se você terá posição no pós-flop.</p>
<table class="t"><tr><th>Posição (9-max, ante, 40 bb+)</th><th>Range aproximado de abertura</th><th>Exemplos de mãos de fronteira</th></tr>
<tr><td>UTG / UTG+1</td><td>cerca de 15–18%</td><td>A9s, KTs, QJs, 66, AJo</td></tr>
<tr><td>MP / LJ</td><td>cerca de 18–24%</td><td>A5s–A2s, K9s, T9s, 55, ATo, KQo</td></tr>
<tr><td>HJ</td><td>cerca de 24–28%</td><td>Q9s, 98s, 44, A9o, KJo</td></tr>
<tr><td>CO</td><td>cerca de 28–35%</td><td>K8s, 87s, 33, A8o, QJo</td></tr>
<tr><td>BTN</td><td>cerca de 40–55%</td><td>Kxs inteiro, 65s, 22, A2o, K9o, J9o</td></tr></table>
<p>Os valores exatos variam com o tamanho do ante, o stack e o solver usado. O formato é sempre o mesmo: o range dobra ou triplica do UTG para o BTN.</p>
${warn(`<p>Abrir ases offsuit fracos (A7o, A5o) das primeiras posições. Contra quem continua, eles são dominados (AJ, AQ, AK). Uma suited conectada como 98s ganha potes maiores quando acerta e perde menos quando erra.</p>`)}`},
{t:"Tamanho do open",h:`
<ul><li><b>Online com ante:</b> 2,0 a 2,3 bb em quase todas as posições.</li><li><b>Ao vivo:</b> 2,5 a 3 bb é comum, porque os rivais pagam mais.</li><li><b>SB contra BB:</b> raise maior (2,5 a 3,5 bb) ou limp com parte do range, porque o SB joga fora de posição.</li><li><b>Stacks entre 15 e 25 bb:</b> opens menores (2 bb ou min-raise) e parte do range vira shove direto.</li></ul>
${pro(`<p>Os regs abrem pequeno porque o objetivo principal é o dinheiro morto. Arriscar 2 bb ou 3 bb para ganhar os mesmos 2,5 bb muda muito o break-even: 2 / 4,5 = 44% contra 3 / 5,5 = 55%.</p>`)}
${ex("Exemplo resolvido",`<p>Você está no CO com 40 bb e K9s. Folda até você. Com 5 jogadores já fora, só restam BTN, SB e BB. K9s está dentro do range de CO (cerca de 30%). Open de 2,2 bb.</p><p>Mesma mão no UTG: fold. Com 8 jogadores atrás, K9s fica dominado por KQ, KJ, KT e AK com frequência.</p>`)}`},
{t:"Ajustes explorativos",h:`
<p>Os ranges acima são a base. Os ajustes vêm dos jogadores atrás de você:</p>
<ul><li><b>Blinds que foldam muito:</b> abra mais do BTN e do CO.</li><li><b>BB que defende tudo e joga mal:</b> abra mãos com boa jogabilidade e aposte valor no pós-flop.</li><li><b>Jogador agressivo que dá muito 3-bet atrás:</b> abra menos lixo e prepare 4-bets com mãos fortes e alguns blefes com blockers (A5s).</li><li><b>Short stack atrás que dá reshove muito:</b> evite abrir mãos que não aguentam pagar o all-in dele.</li></ul>
${mesa(["Quantos jogadores ainda falam?","Terei posição no pós-flop?","Quem está nos blinds e como joga?","Open de 2–2,3 bb; com 20 bb, pense em shove."])}`}
],refs:[REF.rl("ranges de abertura MTT"),REF.gtw]};

LES.w2l3={chapters:[
{t:"O preço do BB",h:`
<p>O BB é a única posição que já colocou 1 bb (e muitas vezes o ante). Contra um roubo, ele recebe o melhor preço da mesa.</p>
${ex("Exemplo resolvido",`<p>Blinds 0,5/1 com BB ante (1 bb). O BTN abre 2,2 bb e o SB folda.</p><p>Você paga 2,2 − 1 = <b>1,2 bb</b>. O pote final fica 0,5 + 2,2 + 2,2 + 1 = <b>5,9 bb</b>. Equity necessária = 1,2 / 5,9 = <b>20%</b>.</p><p>Contra um range de BTN de 45%, até mãos como 94s, T6o e 53s têm mais de 30% de equity. O preço permite defender cerca de 60% ou mais das mãos.</p>`)}
<table class="t"><tr><th>Open (com BB ante)</th><th>Call</th><th>Pote final</th><th>Equity necessária</th></tr><tr><td>2 bb</td><td>1</td><td>5,5</td><td>18%</td></tr><tr><td>2,2 bb</td><td>1,2</td><td>5,9</td><td>20%</td></tr><tr><td>2,5 bb</td><td>1,5</td><td>6,5</td><td>23%</td></tr><tr><td>3 bb</td><td>2</td><td>7,5</td><td>27%</td></tr></table>`},
{t:"Equity bruta não é tudo",h:`
<p>O BB joga <b>fora de posição</b> em todo o pós-flop. Isso significa realizar menos equity que a bruta. Uma mão com 35% de equity pode realizar só 25% porque você terá de foldar no flop várias vezes em que ainda estaria na frente.</p>
<ul><li><b>Suited</b> realiza bem: faz flush draws que continuam em várias ruas.</li><li><b>Conectadas</b> fazem sequências e draws.</li><li><b>Offsuit desconectadas</b> (T3o, 84o) realizam muito mal e foldam mesmo com preço bom.</li><li><b>Cartas altas offsuit</b> (K7o, Q8o) defendem contra posições tardias, mas sofrem dominação contra UTG.</li></ul>
${warn(`<p>Defender o BB contra o UTG como se fosse contra o BTN. O preço é parecido, mas a sua equity contra um range de 15% é bem menor.</p>`)}`},
{t:"Quando 3-betar do BB",h:`
<p>Uma parte da defesa vira <b>3-bet</b>:</p>
<ul><li><b>Por valor:</b> AA–TT, AK, AQ e mãos fortes que querem pote grande.</li><li><b>Como blefe:</b> mãos com blockers e jogabilidade, como A5s–A2s, K9s, Q9s, J9s. Elas tiram combos de continuação do rival e têm equity quando pagas.</li><li><b>Com 20–30 bb:</b> o 3-bet muitas vezes é all-in (reshove), tema da próxima fase.</li></ul>
${pro(`<p>O BB é o “xerife” da mesa: se ele defende pouco, todos roubam com qualquer mão. Os regs defendem muito e fazem a sua parte para que o roubo tenha custo.</p>`)}
${mesa(["Call = open − 1; pote = 0,5 + 2 × open + ante.","Contra roubo de BTN com BB ante, defenda muito.","Suited e conectadas primeiro; offsuit desconectadas foldam.","Contra o UTG, aperte bastante."])}`}
],refs:[REF.bbw,REF.rl("defesa do big blind")]};

LES.w2l4={chapters:[
{t:"3-bet e 4-bet",h:`
<p>O <b>3-bet</b> é o re-raise sobre um open. O <b>4-bet</b> é o re-raise sobre o 3-bet. Cada nível representa um range mais forte.</p>
<ul><li><b>Tamanho:</b> em posição cerca de 3× o open; fora de posição cerca de 4× (BB contra BTN: 9–11 bb contra open de 2,2–2,5).</li><li><b>Linear (merged):</b> as melhores mãos até um ponto (AQ, AJs, KQs, TT). Bom contra quem paga muito.</li><li><b>Polarizado:</b> mãos muito fortes e blefes, pagando com as médias. Bom contra quem folda ou dá 4-bet muito.</li></ul>
${ex("Exemplo resolvido",`<p>BTN abre 2,2 e você tem A4s no SB com 50 bb. A4s é fraco para pagar fora de posição, mas bom para 3-bet: bloqueia AA, AK, AQ e tem equity quando pago. 3-bet para cerca de 9,5 bb. Se o BTN der 4-bet, fold.</p>`)}`},
{t:"Reshove: a arma dos 12 aos 25 bb",h:`
<p>Entre 12 e 25 bb, o 3-bet normal compromete grande parte do stack. Então a resposta padrão a um open vira <b>all-in</b> ou <b>fold</b>.</p>
<p>O reshove funciona porque o abridor já colocou fichas e tem um range largo (especialmente no CO e no BTN). Ele precisa pagar o all-in com uma parte pequena desse range e folda o resto.</p>
${ex("Exemplo resolvido",`<p>O CO abre 2,2 bb. Você está no BTN com 18 bb. Dinheiro morto: SB 0,5 + BB 1 + ante 1 + 2,2 = 4,7 bb.</p><p>Como blefe puro, você precisa de fold = 18 / (18 + 4,7) = <b>79%</b>.</p><p>O CO abre cerca de 30% e paga um all-in de 18 bb com algo como 77+, ATs+, AJo+, KQs: 104 combos, cerca de 8% das mãos. Ele folda 1 − 8/30 = 73% do range de open. Um pouco abaixo do break-even sem equity; com a equity quando pago (A5s contra AJ tem cerca de 30%), o shove fica lucrativo.</p>`)}
<table class="t"><tr><th>Seu stack</th><th>Fold necessário (blefe puro, 4,7 bb mortos)</th></tr><tr><td>12 bb</td><td>72%</td></tr><tr><td>15 bb</td><td>76%</td></tr><tr><td>20 bb</td><td>81%</td></tr><tr><td>25 bb</td><td>84%</td></tr></table>`},
{t:"Que mãos reshovar",h:`
<ul><li><b>Por valor:</b> pares médios e altos (77+), AQ+, AJs. Querem ser pagos.</li><li><b>As melhores mãos de reshove de fronteira:</b> Ax suited (A5s, A8s), KQ, KJs, QJs, pares pequenos com 12–15 bb. Elas bloqueiam ou têm equity razoável.</li><li><b>Evite reshove com</b> mãos muito fracas e sem blockers (J7o, 96s) e com stacks acima de 25 bb, onde o risco é grande demais para o dinheiro morto.</li><li><b>Contra o UTG</b> o range é forte e folda pouco: reshove só por valor.</li></ul>
${warn(`<p>Pagar o open com 15 bb fora de posição (flat) e depois foldar no flop. Com stack curto, o flat queima fichas e desperdiça fold equity. O reshove é quase sempre melhor que o flat abaixo de 20 bb.</p>`)}
${pro(`<p>Os regs observam a frequência de open do rival. Contra quem abre 50% no BTN, o reshove fica muito mais largo. Contra quem abre 20% (nit), ele aperta.</p>`)}
${mesa(["Quem abriu e com que range?","Dinheiro morto + seu stack: qual fold preciso?","Minha mão bloqueia o range de call?","Acima de 25 bb: 3-bet normal, não shove."])}`}
],refs:[REF.rl("reshove 3bet shove"),REF.gtw]};

LES.w2b={chapters:[{t:"Revisão do Mundo 2",h:`
<table class="t"><tr><th>Tema</th><th>O que lembrar</th></tr>
<tr><td>Estrutura</td><td>Tudo em bb; M ≈ bb / 2,5 com BB ante</td></tr>
<tr><td>Open</td><td>Range cresce do UTG (cerca de 15%) ao BTN (40%+); tamanho 2–2,3 bb</td></tr>
<tr><td>Defesa do BB</td><td>(open − 1) / (0,5 + 2 × open + ante): contra 2,2 é 20%</td></tr>
<tr><td>3-bet</td><td>3× em posição, 4× fora; linear contra quem paga, polarizado contra quem folda</td></tr>
<tr><td>Reshove</td><td>12–25 bb; fold necessário = stack / (stack + dinheiro morto)</td></tr></table>`}],refs:[REF.rlc]};
