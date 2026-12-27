/* ================= MUNDO 3: push/fold heads-up ================= */
const hk=h=>{const a=RNK.indexOf(h[0]),b=RNK.indexOf(h[1]);if(a===b)return a*13+a;return h[2]==="s"?a*13+b:b*13+a};
/* maior stack (a partir de 3) em que a ação ainda é +EV de forma contínua */
function maxS(sp,h){const k=hk(h),mx=MAXS[sp.table];let s=3,last=0;for(;s<=mx;s++){if(spotDiff({...sp,S:s},k)>0)last=s;else break}return last}
function thrTable(sp,hands,act){
  return `<table class="t"><tr><th>Mão</th><th>${act} até</th></tr>${hands.map(h=>{const m=maxS(sp,h);return `<tr><td>${h}</td><td>${m===0?"nunca (fold já com 3 bb)":m>=MAXS[sp.table]?"sempre (até "+MAXS[sp.table]+" bb ou mais)":m+" bb"}</td></tr>`}).join("")}</table>`;
}
const huRow=ss=>`<table class="t"><tr><th>Stack</th><th>SB shove</th><th>BB call</th><th>BB precisa de</th></tr>${ss.map(s=>`<tr><td>${s} bb</td><td>${f1(DATA.hu.S[s].pp[0])}%</td><td>${f1(DATA.hu.S[s].cp["0,1"])}%</td><td>${Math.round((s-1)/(2*s)*100)}%</td></tr>`).join("")}</table>`;
const SBP={table:"hu",t:"push",i:0},BBC={table:"hu",t:"call",i:0,j:1};

LES.w3l1={chapters:[
{t:"Por que push/fold",h:()=>`
<p>Com stack curto, o poker vira um jogo de uma decisão: <b>all-in ou fold</b>. Abrir com raise e foldar a um re-raise desperdiça uma parte grande do stack, e pagar para ver flop com 6 bb quase sempre termina em all-in de qualquer forma.</p>
<p>Quando cada jogador só tem duas opções (shove ou fold para quem age primeiro; call ou fold para quem responde), dá para calcular a estratégia perfeita. Essa estratégia é o <b>equilíbrio de Nash</b>: o par de ranges em que nenhum dos dois ganha mudando sozinho. É o mesmo princípio que o GTO Wizard e os outros solvers usam; aqui ele é resolvido exatamente para o push/fold heads-up.</p>
<p>Os números deste mundo são <b>chip EV</b>: supõem que cada ficha vale o mesmo. É a base de todo o push/fold. O ICM (Mundo 5) aperta esses ranges perto da bolha e da mesa final.</p>`},
{t:"Como o SB pensa",h:()=>`
<p>Com a ação foldada até o SB, ele tem 0,5 bb no pote, o BB tem 1 bb. Foldar custa 0,5 bb. Dar shove tem dois resultados:</p>
<ol><li><b>O BB folda:</b> o SB ganha 1 bb (o blind dele).</li><li><b>O BB paga:</b> vira um all-in em que o SB tem a equity da mão contra o range de call do BB.</li></ol>
<div class="formula">EV(shove) = P(fold) × 1 + P(call) × (equity × 2S − S)</div>
${ex("Exemplo resolvido: K9o com 5 bb",`<p>Com 5 bb o BB paga ${f1(DATA.hu.S[5].cp["0,1"])}% das mãos. Ele folda os outros ${f1(100-DATA.hu.S[5].cp["0,1"])}%, e o SB ganha 1 bb nessas vezes.</p><p>Quando é pago, o K9o tem cerca de ${(()=>{const fc=DATA.hu.S[5].cp["0,1"]/100,ev=DATA.hu.S[5].pe[0][hk("K9o")]/1000;return Math.round(((ev-(1-fc))/fc+5)/10*100)})()}% contra o range de call. Ganhar dá +5 bb, perder dá −5.</p><p>O resultado: o shove vale ${sg(spotDiff({...SBP,S:5},hk("K9o")))} bb a mais que o fold. Shove.</p>`)}
<p>Mãos piores que essa, que ficam atrás quando são pagas, também podem dar lucro, porque a fold equity ajuda a pagar a conta. É o efeito mostrado no Mundo 1.</p>`},
{t:"Os ranges de 3 a 8 bb",h:()=>`
${huRow([3,4,5,6,7,8])}
<p>Com 3 a 8 bb, o SB empurra a <b>maioria das mãos</b>. Até onde vai cada tipo de mão:</p>
${thrTable(SBP,["A2o","K2o","Q5o","J7o","T8o","96s","54s","72o","32o"],"Shove")}
<p>Padrões que você deve tirar da tabela:</p>
<ul><li><b>Qualquer Ás e qualquer par</b> são shove em todos os stacks deste mundo.</li><li><b>Qualquer Rei</b> é shove até stacks bem curtos e médios.</li><li><b>Suited</b> sempre vai mais longe que a offsuit da mesma altura.</li><li><b>Cartas conectadas</b> (T9, 87) valem mais que desconectadas (T5, 83), porque fazem mais sequências.</li></ul>`},
{t:"Ajustes explorativos e resumo",h:()=>`
<p>O equilíbrio supõe que o BB paga corretamente. Contra rivais reais:</p>
<ul><li><b>BB que paga pouco (nit):</b> dê shove com ainda mais mãos. A fold equity sobe.</li><li><b>BB que paga demais (calling station):</b> aperte o shove com mãos que vão mal quando pagas (offsuit baixas e desconectadas) e mantenha Ases, pares e Reis.</li></ul>
${warn(`<p>Limpar com 5 bb “para ver o flop barato”. O limp abre mão da fold equity e deixa o BB dar all-in com o range inteiro. Com menos de 10 bb no SB, push/fold é o padrão.</p>`)}
${pro(`<p>Os regs não decoram 169 mãos por stack. Eles decoram categorias (“todo Ás, todo par, todo Rei até 10 bb, suited conectadas até X”) e usam o trainer para ajustar as fronteiras. É o que as perguntas desta fase treinam.</p>`)}
${mesa(["Quantas bb efetivas?","Minha mão é Ás, par, Rei ou suited conectada?","Com 3–6 bb: shove quase tudo.","Rival paga pouco? Mais largo. Paga muito? Menos lixo."])}`}
],refs:[REF.rl("push fold"),REF.gtwapp],ex:()=>({table:"hu",t:"push",i:0,lo:6,hi:6})};

LES.w3l2={chapters:[
{t:"O lado de quem paga",h:()=>`
<p>O BB enfrenta um shove de S bb. Ele já pôs 1 bb. Pagar custa S − 1 e o pote final é 2S. A equity necessária é:</p>
<div class="formula">equity necessária = (S − 1) / 2S</div>
${huRow([3,4,5,6,7,8])}
<p>Com 3 bb você só precisa de 33%. Mesmo a pior mão do baralho (32o) tem cerca de 30% contra um range largo. Por isso o BB paga quase tudo nos stacks menores.</p>`},
{t:"O conceito do gap",h:()=>`
<p>Repare que, a partir de uns 5 bb, a BB paga <b>menos mãos</b> do que a SB empurra. É o <b>gap concept</b> (David Sklansky): é preciso uma mão melhor para pagar um all-in do que para dar all-in, porque quem paga não tem fold equity.</p>
${ex("Exemplo resolvido: Q7o com 6 bb",`<p>A SB empurra ${f1(DATA.hu.S[6].pp[0])}% das mãos com 6 bb. Q7o tem cerca de ${Math.round((DATA.hu.S[6].ce["0,1"][hk("Q7o")]/1000+6)/12*100)}% contra esse range.</p><p>Equity necessária: (6 − 1) / 12 = 42%.</p><p>Call vale ${sg(spotDiff({...BBC,S:6},hk("Q7o")))} bb em relação ao fold.</p>`)}
${thrTable(BBC,["A2o","K5o","Q7o","J8o","T9s","87s","65s","22","94o"],"Call")}`},
{t:"Ajustes e resumo",h:()=>`
<ul><li><b>SB que empurra largo demais:</b> pague mais largo; cartas altas ganham valor.</li><li><b>SB que só empurra mãos fortes:</b> aperte. Contra um range forte, Reis e Damas offsuit perdem muito valor.</li></ul>
${warn(`<p>Foldar um Ás fraco contra um shove de 4 bb “porque ele pode ter um Ás maior”. Com 4 bb você precisa de 37,5% e A2o tem mais de 50% contra o range de shove largo.</p>`)}
${pro(`<p>Contra um shove muito curto, os regs perguntam “tenho alguma razão para foldar?” em vez de “tenho razão para pagar?”. O preço manda.</p>`)}
${mesa(["Equity necessária = (S − 1) / 2S.","Pague menos que o SB empurra (gap concept).","Ases e pares pagam quase sempre até 8 bb.","Ajuste à largura real do shove."])}`}
],refs:[REF.rl("calling ranges all in"),REF.gtwapp],ex:()=>({table:"hu",t:"call",i:0,j:1,lo:6,hi:6})};

LES.w3l3={chapters:[
{t:"De 9 a 15 bb",h:()=>`
${huRow([9,10,12,15])}
<p>Com mais fichas, o shove arrisca mais para ganhar o mesmo 1 bb, e o BB precisa de mais equity para pagar (45% a 47%). As duas coisas fecham os ranges, e as mãos de fronteira passam a pesar.</p>
${thrTable(SBP,["K5o","Q8o","J9o","T8s","86s","54s","A2o","22"],"Shove")}`},
{t:"Por que mãos médias viram fold",h:()=>`
<p>Com 12 bb, uma mão como J7o perde fold equity (o BB paga ${f1(DATA.hu.S[12].cp["0,1"])}%) e, quando é paga, enfrenta um range com muitos Ases, Reis e pares: equity baixa. O shove fica negativo.</p>
<p>Pares pequenos e Ases continuam: eles têm equity razoável mesmo quando pagos (um par baixo tem cerca de 50% contra duas cartas altas).</p>
${ex("Exemplo resolvido: 76s com 12 bb",`<p>${explainSpot({...SBP,S:12},hk("76s"))}</p>`)}`},
{t:"Do lado do BB e resumo",h:()=>`
${thrTable(BBC,["A7o","KTo","QJo","JTs","55","K9s"],"Call")}
<p>Acima de 12 bb, a estratégia real deixa de ser só shove: o SB também mistura limp e min-raise, e o BB pode responder com raise. Os ranges de shove continuam sendo a sua estratégia de base e um ótimo piso.</p>
${pro(`<p>Com 10–15 bb os regs pensam em quanto a mão sofre quando paga. A5s é shove confortável; K7o é shove em alguns stacks, mas é das primeiras a sair quando o rival paga muito.</p>`)}
${mesa(["SB ~ 45–60% das mãos.","BB paga ~ 30–40%.","Ás, par e Rei bom: shove.","Offsuit baixa desconectada: fold."])}`}
],refs:[REF.rl("short stack 10bb"),REF.gtwapp],ex:()=>({table:"hu",t:"push",i:0,lo:12,hi:12})};

LES.w3l4={chapters:[
{t:"De 16 a 25 bb",h:()=>`
${huRow([16,18,20,25])}
<p>Com 25 bb a SB ainda empurra ${f1(DATA.hu.S[25].pp[0])}% das mãos e a BB paga só ${f1(DATA.hu.S[25].cp["0,1"])}%. Mesmo com stack maior, a fold equity sustenta o shove de um terço das mãos.</p>
<p>Atenção: aqui o shove é um <b>teto</b>, não o melhor plano. Com esse stack os solvers combinam open pequeno, limp e shove, porque arriscar 25 bb para ganhar 1 bb é ineficiente com mãos que podem jogar pós-flop.</p>`},
{t:"Mãos que mais sofrem",h:()=>`
${thrTable(SBP,["A5o","K9o","QTo","JTs","98s","66"],"Shove")}
<p>Repare que um Rei médio offsuit para de ser shove perto de 19 bb, enquanto pares, ases e suited conectadas continuam lucrativos até 25 bb: ou têm boa equity quando pagos, ou bloqueiam e jogam bem contra o range de call.</p>
${ex("Exemplo resolvido: BB com ATo contra shove de 20 bb",`<p>${explainSpot({...BBC,S:20},hk("ATo"))}</p>`)}`},
{t:"Resumo do mundo",h:()=>`
<table class="t"><tr><th>Stack</th><th>SB empurra</th><th>BB paga</th></tr>${[3,5,8,10,12,15,20,25].map(s=>`<tr><td>${s} bb</td><td>${f1(DATA.hu.S[s].pp[0])}%</td><td>${f1(DATA.hu.S[s].cp["0,1"])}%</td></tr>`).join("")}</table>
${mesa(["Fold equity é a razão do shove.","Equity necessária é a razão do call.","O shove fica mais fechado a cada bb.","Acima de 15 bb, o shove é base; o jogo real mistura opens."])}`}
],refs:[REF.rl("heads up push fold"),REF.gtwapp],ex:()=>({table:"hu",t:"call",i:0,j:1,lo:20,hi:20})};

LES.w3b={chapters:[{t:"Revisão do Mundo 3",h:()=>`
<p>Dez spots heads-up de 3 a 25 bb, nas duas posições. Lembre:</p>
${huRow([3,5,10,15,20,25])}
<p>SB: pense em fold equity. BB: pense em equity necessária.</p>`}],refs:[REF.gtwapp]};

/* ================= MUNDO 4: mesa cheia ================= */
const nineRow=ss=>`<table class="t"><tr><th>Posição</th>${ss.map(s=>`<th>${s} bb</th>`).join("")}</tr>${POS.nine.slice(0,8).map((p,i)=>`<tr><td>${p}</td>${ss.map(s=>`<td>${f1(DATA.nine.S[s].pp[i])}%</td>`).join("")}</tr>`).join("")}</table>`;
const sixRow=ss=>`<table class="t"><tr><th>Posição</th>${ss.map(s=>`<th>${s} bb</th>`).join("")}</tr>${POS.six.slice(0,5).map((p,i)=>`<tr><td>${p}</td>${ss.map(s=>`<td>${f1(DATA.six.S[s].pp[i])}%</td>`).join("")}</tr>`).join("")}</table>`;
function allFold(t,S,i){const d=DATA[t];let p=1;for(let j=i+1;j<d.N;j++)p*=1-d.S[S].cp[i+","+j]/100;return p}

LES.w4l1={chapters:[
{t:"Mais gente para acordar",h:()=>`
<p>Em mesa cheia, quem dá shove precisa passar por <b>todos os jogadores atrás</b>. Cada um tem uma chance de acordar com uma mão que paga. A chance de todos foldarem é o produto das chances individuais.</p>
${ex("Exemplo resolvido: BTN com 10 bb em 9-max",`<p>Atrás do BTN só estão o SB e o BB. Pelo solver, todos foldam ao shove do BTN em <b>${pc0(allFold("nine",10,6))}</b> das vezes. Do CO, que tem também o BTN atrás, cai para ${pc0(allFold("nine",10,5))}. Do UTG, com 8 jogadores atrás, para ${pc0(allFold("nine",10,0))}.</p>`)}
<p>As mesas de 6-max e 9-max deste app usam <b>ante de 0,1 bb por jogador</b>. Com 9 jogadores, isso soma 0,9 bb ao pote: há 2,4 bb de dinheiro morto para roubar.</p>
${nineRow([5,8,10,15,20])}`},
{t:"BTN e CO",h:()=>`
<p>O BTN e o CO são as posições de roubo. Com 10 bb, o BTN empurra cerca de ${f1(DATA.nine.S[10].pp[6])}% e o CO ${f1(DATA.nine.S[10].pp[5])}%.</p>
${thrTable({table:"nine",t:"push",i:6},["K7o","Q9o","J9s","T8s","A2o","22","K2s"],"BTN shove")}
${thrTable({table:"nine",t:"push",i:5},["K9o","QTo","J9s","A4o","33"],"CO shove")}
${warn(`<p>Usar o range heads-up no BTN. Com dois jogadores atrás, o range do BTN é bem mais fechado que o da SB heads-up no mesmo stack.</p>`)}`},
{t:"Limites do modelo e resumo",h:()=>`
<p>Este solver usa a <b>aproximação de chamador único</b>: só o primeiro a pagar entra na conta, sem overcalls e sem remoção de cartas. Os ranges reais de mesa cheia ficam um pouco mais fechados, e o ICM aperta mais na bolha. Use os números como base, não como lei.</p>
${pro(`<p>Os regs olham para os stacks atrás antes de dar shove no BTN. Um BB com 60 bb que paga leve corta o seu range; um BB com 8 bb que está desesperado também. Stacks entre 15 e 30 bb que tendem a foldar aumentam a fold equity.</p>`)}
${mesa(["Quantos jogadores atrás?","BTN ~ 2x o range do UTG ou mais.","Ante = mais dinheiro morto.","Olhe os stacks e o perfil dos blinds."])}`}
],refs:[REF.rl("shove botao"),REF.gtwapp],ex:()=>({table:"nine",t:"push",i:6,lo:10,hi:10})};

LES.w4l2={chapters:[
{t:"Posições iniciais",h:()=>`
<p>Com 10 bb o UTG empurra só ${f1(DATA.nine.S[10].pp[0])}% das mãos. Com 8 jogadores atrás, a fold equity cai muito (todos foldam ${pc0(allFold("nine",10,0))} das vezes) e o range de quem paga é forte.</p>
${thrTable({table:"nine",t:"push",i:0},["ATo","KQo","KJs","QJs","A5s","66","44"],"UTG shove")}
<p>Repare que mãos como KQo, abertas sem dúvida com 40 bb do UTG, ficam exatamente na fronteira com 10 bb (ganho de ${sg(spotDiff({table:"nine",t:"push",i:0,S:10},hk("KQo")))} bb): quando são pagas, enfrentam muitos Ases e pares.</p>`},
{t:"Por que ainda vale abrir",h:()=>`
<p>Mesmo com range fechado, o UTG não pode esperar demais: os blinds e antes custam 2,4 bb por rodada em 9-max, ou 24% de um stack de 10 bb. Foldar tudo por várias rodadas te leva para a zona vermelha.</p>
${ex("Exemplo resolvido: UTG com A9o e 10 bb, uma mão que muita gente empurra",`<p>${explainSpot({table:"nine",t:"push",i:0,S:10},hk("A9o"))}</p>`)}
${mesa(["UTG com 10 bb: cerca de 12–15%.","Pares e Ases bons; nada de lixo suited.","Quanto mais à esquerda, mais largo.","Não espere AA: o blind leva 24% do stack por rodada."])}`}
],refs:[REF.rl("UTG short stack"),REF.gtwapp],ex:()=>({table:"nine",t:"push",i:0,lo:10,hi:10})};

LES.w4l3={chapters:[
{t:"SB contra BB",h:()=>`
<p>Quando todos foldam até o SB, só resta o BB. É a situação mais parecida com o heads-up, mas há ante no pote, então o roubo vale mais.</p>
${thrTable({table:"nine",t:"push",i:7},["K2o","Q5o","J6o","T7o","85s","63s","92o"],"SB shove")}
<p>Com 8 bb o SB empurra ${f1(DATA.nine.S[8].pp[7])}% das mãos em 9-max.</p>`},
{t:"Comparação com o heads-up",h:()=>`
<table class="t"><tr><th>Stack</th><th>SB 9-max (com ante)</th><th>SB heads-up (sem ante)</th></tr>${[5,8,10,15,20].map(s=>`<tr><td>${s} bb</td><td>${f1(DATA.nine.S[s].pp[7])}%</td><td>${f1(DATA.hu.S[s].pp[0])}%</td></tr>`).join("")}</table>
<p>O ante deixa o roubo do SB ainda mais largo que no heads-up. A lição: <b>o dinheiro morto dita a largura do shove</b>.</p>
${ex("Exemplo resolvido",`<p>${explainSpot({table:"nine",t:"push",i:7,S:8},hk("J5o"))}</p>`)}
${mesa(["Só o BB atrás: o range mais largo da mesa.","Ante aumenta o prêmio.","Contra BB que paga muito, tire as piores offsuit."])}`}
],refs:[REF.rl("blind vs blind"),REF.gtwapp],ex:()=>({table:"nine",t:"push",i:7,lo:8,hi:8})};

LES.w4l4={chapters:[
{t:"BB contra o shove de cada posição",h:()=>`
<p>O BB precisa ajustar a quem deu shove. Contra o BTN o range é largo; contra o UTG, estreito.</p>
<table class="t"><tr><th>Shove de 10 bb do</th><th>Range do shove</th><th>BB paga</th></tr>${[0,3,5,6,7].map(i=>`<tr><td>${POS.nine[i]}</td><td>${f1(DATA.nine.S[10].pp[i])}%</td><td>${f1(DATA.nine.S[10].cp[i+",8"])}%</td></tr>`).join("")}</table>
<p>O preço é praticamente o mesmo em todas as linhas. O que muda é a equity das suas mãos contra cada range.</p>`},
{t:"Exemplos resolvidos",h:()=>`
${ex("KJo contra shove do BTN (10 bb)",`<p>${explainSpot({table:"nine",t:"call",i:6,j:8,S:10},hk("KJo"))}</p>`)}
${ex("KJo contra shove do UTG (10 bb)",`<p>${explainSpot({table:"nine",t:"call",i:0,j:8,S:10},hk("KJo"))}</p>`)}
${warn(`<p>Pagar shove do UTG com Ás fraco “porque o preço é bom”. Contra um range de 12%, A8o está dominado com frequência.</p>`)}
${mesa(["Quem deu shove? Estime o range.","Preço ≈ (S − 1,1) / (2S + morto).","Equity da mão contra esse range.","UTG: aperte muito. BTN/SB: pague largo."])}`}
],refs:[REF.rl("call all in big blind"),REF.gtwapp],ex:()=>({table:"nine",t:"call",i:6,j:8,lo:10,hi:10})};

LES.w4l5={chapters:[
{t:"6-max",h:()=>`
<p>Em 6-max há menos jogadores atrás em cada posição, então todos os ranges ficam mais largos que no 9-max. O UTG do 6-max equivale mais ou menos ao LJ do 9-max.</p>
${sixRow([5,8,10,15,20])}`},
{t:"Comparação e resumo",h:()=>`
<table class="t"><tr><th>10 bb</th><th>9-max</th><th>6-max</th></tr>
<tr><td>UTG</td><td>${f1(DATA.nine.S[10].pp[0])}%</td><td>${f1(DATA.six.S[10].pp[0])}%</td></tr>
<tr><td>CO</td><td>${f1(DATA.nine.S[10].pp[5])}%</td><td>${f1(DATA.six.S[10].pp[2])}%</td></tr>
<tr><td>BTN</td><td>${f1(DATA.nine.S[10].pp[6])}%</td><td>${f1(DATA.six.S[10].pp[3])}%</td></tr>
<tr><td>SB</td><td>${f1(DATA.nine.S[10].pp[7])}%</td><td>${f1(DATA.six.S[10].pp[4])}%</td></tr></table>
<p>Nas posições do fim (CO, BTN, SB) a diferença é pequena, porque os jogadores atrás são os mesmos. A diferença maior está nas primeiras posições.</p>
${ex("Exemplo resolvido",`<p>${explainSpot({table:"six",t:"push",i:1,S:10},hk("K9s"))}</p>`)}
${mesa(["Conte os jogadores atrás, não o nome da posição.","6-max: tudo mais largo no início.","No fim da mesa, 6-max ≈ 9-max."])}`}
],refs:[REF.rl("6 max torneio"),REF.gtwapp],ex:()=>({table:"six",t:"push",i:1,lo:10,hi:10})};

LES.w4b={chapters:[{t:"Revisão do Mundo 4",h:()=>`
${nineRow([5,10,15])}
<p>Spots de 6-max e 9-max, de 4 a 15 bb, em todas as posições. Quanto mais jogadores atrás, mais apertado o shove; quanto mais forte o range de quem deu shove, mais apertado o call.</p>`}],refs:[REF.gtwapp]};
