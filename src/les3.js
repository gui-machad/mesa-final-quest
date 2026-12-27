/* ================= MUNDO 5: ICM ================= */
const icmTab=(st,pay,names)=>{const e=icm(st,pay),tot=st.reduce((a,b)=>a+b,0);return `<table class="t"><tr><th>Jogador</th><th>Fichas</th><th>% das fichas</th><th>Valor ICM (% do prêmio)</th></tr>${st.map((s,i)=>`<tr><td>${names[i]}</td><td>${s}</td><td>${f1(s/tot*100)}%</td><td>${f1(e[i])}%</td></tr>`).join("")}</table>`};
function bubbleEx(){
  const st=[25,24,31,26],pay=[50,30,20,0],E=24;
  const f=icm([24,25,31,26],pay)[0],w=icm([49,0,31,26],pay)[0],l=icm([1,48,31,26],pay)[0];
  const need=(f-l)/(w-l),needC=(E-1)/(2*E);
  return{f,w,l,need,needC};
}
LES.w5l1={chapters:[
{t:"Fichas não são dinheiro",h:()=>`
<p>No cash game, dobrar as fichas dobra o dinheiro. No torneio, não. Imagine três jogadores com prêmios de 50%, 30% e 20%. Se você tiver <b>todas</b> as fichas, ganha 50% do prêmio, não 100%. Logo, a última ficha que você ganha vale muito menos que a primeira.</p>
<p>O <b>ICM</b> (Independent Chip Model) converte fichas em valor esperado de prêmio. O modelo mais usado é o de <b>Malmuth-Harville</b>: a chance de cada jogador terminar em 1º é proporcional às fichas; depois, entre os que sobram, a chance de 2º também, e assim por diante.</p>`},
{t:"Calculando passo a passo",h:()=>`
${ex("Três jogadores, prêmios 50/30/20, stacks 50/30/20",`<p><b>Chance de 1º:</b> A 50%, B 30%, C 20% (proporcional às fichas).</p><p><b>Chance de 2º para A:</b> se B ganhar (30%), A tem 50/70 de ser 2º; se C ganhar (20%), A tem 50/80. Total: 0,3 × 0,714 + 0,2 × 0,625 = 0,339.</p><p><b>Chance de 3º para A:</b> 1 − 0,5 − 0,339 = 0,161.</p><p><b>Valor de A</b> = 0,5 × 50 + 0,339 × 30 + 0,161 × 20 = 25 + 10,2 + 3,2 = <b>38,4%</b> do prêmio, com 50% das fichas.</p>`)}
${icmTab([50,30,20],[50,30,20],["A","B","C"])}
<p>Os números confirmam a regra geral: <b>quem tem mais fichas vale menos dinheiro do que a sua fatia de fichas; quem tem menos vale mais</b>. O short C tem 20% das fichas e vale ${f1(icm([50,30,20],[50,30,20])[2])}% do prêmio, porque já tem os 20% do 3º lugar quase garantidos.</p>`},
{t:"A consequência: perder dói mais que ganhar",h:()=>`
<p>Como o valor das fichas é côncavo, perder X fichas tira mais dinheiro do que ganhar X fichas acrescenta. Exemplo com os mesmos prêmios:</p>
${(()=>{const a=icm([50,30,20],[50,30,20])[1],w=icm([30,50,20],[50,30,20])[0+1]?icm([30,50,20],[50,30,20])[1]:0,l=icm([70,10,20],[50,30,20])[1];return `<p>B tem 30 fichas e vale ${f1(a)}%. Se ganhar 20 fichas de A, passa a valer ${f1(icm([30,50,20],[50,30,20])[1])}% (+${f1(icm([30,50,20],[50,30,20])[1]-a)}). Se perder 20 para A, cai para ${f1(l)}% (−${f1(a-l)}).</p>`})()}
<p>Por isso, num all-in com 50% de equity, B perde dinheiro no ICM mesmo empatando em fichas. Para pagar, ele precisa de <b>mais</b> equity que o chip EV pede. Esse extra é o <b>risk premium</b>, tema da próxima fase.</p>
${pro(`<p>Os regs de torneio dizem que o ICM “pune quem paga e premia quem empurra”. Quem dá shove ainda tem fold equity; quem paga arrisca o stack sem a compensação proporcional.</p>`)}
${mesa(["Fichas extras valem menos que as fichas que você já tem.","Big stack vale menos que a fatia de fichas; short vale mais.","Para pagar all-in no ICM, peça mais equity que no chip EV."])}`}
],refs:[REF.icmboost,REF.rl("ICM"),REF.gtwapp]};

LES.w5l2={chapters:[
{t:"Risk premium e bubble factor",h:()=>`
<p><b>Risk premium</b> é a equity extra, acima do chip EV, que o ICM exige para pagar um all-in. O <b>bubble factor</b> mede o mesmo de outro jeito: quanto o dinheiro perdido pesa em relação ao dinheiro ganho.</p>
<div class="formula">equity necessária no ICM = ($ se foldar − $ se perder) / ($ se ganhar − $ se perder)</div>
<p>Os solvers modernos (GTO Wizard, HoldemResources, ICMIZER) mostram o risk premium em cada spot. Ele <b>é diferente contra cada jogador</b>: depende de quem cobre quem.</p>`},
{t:"Exemplo resolvido na bolha",h:()=>{const b=bubbleEx();return `
<p>Bolha de 4 jogadores, 3 pagos (50/30/20). Stacks: você (BB) 25 bb, vilão (SB) 24 bb, outros 31 e 26. O vilão dá shove de 24 bb.</p>
<table class="t"><tr><th>Resultado</th><th>Seu valor (% do prêmio)</th></tr><tr><td>Fold (você perde 1 bb)</td><td>${f2(b.f)}%</td></tr><tr><td>Call e ganha (49 bb)</td><td>${f2(b.w)}%</td></tr><tr><td>Call e perde (1 bb)</td><td>${f2(b.l)}%</td></tr></table>
<p>Equity necessária no ICM = (${f2(b.f)} − ${f2(b.l)}) / (${f2(b.w)} − ${f2(b.l)}) = <b>${pc0(b.need)}</b>.</p>
<p>No chip EV seria (24 − 1) / 48 = ${pc0(b.needC)}. O <b>risk premium</b> é de cerca de <b>${Math.round(b.need*100)-Math.round(b.needC*100)} pontos</b>. AQo contra o range de shove do vilão fica perto dessa fronteira: um call óbvio no chip EV que vira uma decisão difícil na bolha.</p>`}},
{t:"Quem pressiona quem",h:()=>`
<ul><li><b>O chip leader</b> tem risk premium baixo contra os outros: perder um all-in não o elimina. Ele pode abrir e dar shove muito largo.</li><li><b>Os stacks médios</b> têm o risk premium mais alto, principalmente contra quem os cobre. Eles devem evitar confronto com o big stack.</li><li><b>O short</b> tem pouco a perder em fichas e muito a ganhar, mas já está perto do prêmio; o seu risk premium também é alto contra quem o cobre.</li><li><b>Quem é coberto</b> sofre mais pressão que quem cobre.</li></ul>
${pro(`<p>Segundo o GTO Wizard, quando ambos os jogadores têm risk premium alto, o jogo fica cauteloso; quando só um tem, o outro pode ser muito agressivo. Na bolha, o big stack ataca os médios, e os médios evitam um ao outro.</p>`)}
${warn(`<p>Ficar “apertado na bolha” com o chip leader. É o momento de abrir mais. Quem deve apertar são os médios que enfrentam o big stack.</p>`)}
${mesa(["Quem cobre quem?","Se eu perder, sou eliminado ou fico short?","Equity no ICM > chip EV: peça alguns pontos a mais.","Big stack: ataque. Médio: evite o big stack."])}`}
],refs:[REF.icmtips,REF.rp,REF.bubble,REF.rl("bolha ICM")]};

LES.w5l3={chapters:[
{t:"Saltos de prêmio",h:()=>`
<p>Na mesa final, cada eliminação aumenta o prêmio de todos que ficam. Com prêmios 30/22/16/12/10/10 (6 jogadores), quem é eliminado em 6º leva 10% e quem passa para o 5º leva os mesmos 10%: o salto é pequeno. Já do 3º (16%) para o 2º (22%) e o 1º (30%) os saltos crescem.</p>
${icmTab([40,25,20,15,10,10],[30,22,16,12,10,10],["Chip leader","2º","3º","4º","Short A","Short B"])}
<p>Repare que o chip leader com 33% das fichas vale bem menos que 33% do prêmio, e os shorts com 8% das fichas valem mais de 10%.</p>`},
{t:"Estratégia por stack",h:()=>`
<ul><li><b>Chip leader:</b> pressione os stacks médios, que não podem pagar leve. Evite all-ins desnecessários com o 2º maior stack, que pode tirar a sua liderança.</li><li><b>Stacks médios:</b> o risk premium mais alto da mesa. Fold com mãos que pagariam no chip EV quando os shorts estão perto de cair.</li><li><b>Shorts:</b> ainda precisam usar fold equity. Push/fold, mas um pouco mais fechado quando outro short está em situação pior.</li></ul>
${ex("Exemplo resolvido",`<p>Mesa de 6, você é stack médio com 20 bb. Dois shorts com 5 bb cada vão pagar os próximos blinds. O chip leader dá shove no seu BB. Mesmo com A9o (mão que pagaria no chip EV), o fold costuma ser certo: a chance de subir dois degraus de prêmio sem arriscar nada é grande.</p>`)}`},
{t:"Heads-up e resumo",h:()=>`
<p>Com dois jogadores, o ICM praticamente desaparece: sobra só a diferença entre o 1º e o 2º prêmio, e a estratégia volta ao push/fold heads-up do Mundo 3.</p>
${pro(`<p>Os regs negociam acordos (deals) com base no ICM. Saber o seu valor ICM permite decidir se um acordo é bom. Quem acha que fichas são dinheiro aceita acordos ruins.</p>`)}
${mesa(["Quanto falta para o próximo salto de prêmio?","Há shorts que vão cair antes de mim?","Médio contra big stack: fold leve.","Heads-up: volte ao chip EV."])}`}
],refs:[REF.icmtips,REF.rl("mesa final ICM"),REF.gtwapp]};

LES.w5l4={chapters:[
{t:"O ICM mais extremo",h:()=>`
<p>Num satélite, várias posições ganham o <b>mesmo prêmio</b> (a vaga para o torneio maior). Com 4 jogadores e 3 vagas, o 4º não ganha nada e os outros três ganham o mesmo.</p>
${(()=>{const e=icm([45,30,15,10],[1,1,1,0]);return `<table class="t"><tr><th>Jogador</th><th>% das fichas</th><th>Chance de ganhar a vaga</th></tr>${[45,30,15,10].map((s,i)=>`<tr><td>${"ABCD"[i]}</td><td>${s}%</td><td>${Math.round(e[i]*100)}%</td></tr>`).join("")}</table>`})()}
<p>Repare que A tem 50% mais fichas que B, mas a chance de vaga dos dois é quase a mesma: fichas além do suficiente quase não valem nada.</p>`},
{t:"Consequências",h:()=>`
<ul><li><b>Fichas extras valem zero.</b> Com a vaga garantida, o melhor é foldar praticamente tudo.</li><li><b>Pagar all-in exige equity enorme.</b> Em alguns spots, até AA folda, porque o fold garante a vaga e o call arrisca tudo por nada a mais.</li><li><b>Os shorts são pressionados ao máximo:</b> eles precisam dar shove, mas quem pode pagar quase nunca paga, então o shove ganha muitas vezes.</li></ul>
${ex("Exemplo resolvido",`<p>Bolha do satélite, 4 jogadores, 3 vagas. Você tem 40% das fichas, o short tem 5%. O stack médio dá shove em você. Pagar e perder pode te deixar como o novo short; ganhar não muda o seu prêmio. Fold com quase tudo.</p>`)}
${warn(`<p>Jogar o satélite como um MTT comum e “acumular fichas”. Não há prêmio para o chip leader.</p>`)}
${mesa(["Com a vaga garantida, fold.","Pagar exige equity muito alta.","Short: empurre; quem tem a vaga não paga."])}`}
],refs:[REF.rl("satelite"),REF.icmboost]};

LES.w5b={chapters:[{t:"Revisão do Mundo 5",h:()=>`
<table class="t"><tr><th>Tema</th><th>Lembre</th></tr><tr><td>ICM</td><td>Big stack vale menos que a fatia de fichas; short vale mais</td></tr><tr><td>Risk premium</td><td>Equity extra que o ICM exige para pagar</td></tr><tr><td>Fórmula</td><td>($ fold − $ perde) / ($ ganha − $ perde)</td></tr><tr><td>Bolha</td><td>Big stack ataca; médios evitam o big stack</td></tr><tr><td>Satélite</td><td>Fichas extras valem zero</td></tr></table>`}],refs:[REF.icmtips]};

/* ================= MUNDO 6: PKO ================= */
LES.w6l1={chapters:[
{t:"Como funciona o PKO",h:()=>`
<p>No <b>Progressive Knockout (PKO)</b>, parte do buy-in vira bounty, uma recompensa pela cabeça de cada jogador. No formato mais comum (50%): num PKO de $100, $50 vão para o prize pool e $50 viram o seu bounty inicial.</p>
<p>Quando você elimina alguém, recebe <b>metade do bounty dele em dinheiro na hora</b> e a <b>outra metade soma ao seu próprio bounty</b>. Por isso os bounties crescem ao longo do torneio e quem elimina muita gente vira um alvo valioso.</p>
<p>O PKO é o formato mais jogado em sites como o GGPoker, então dominá-lo é obrigatório para quem quer viver de torneio online.</p>`},
{t:"Bounty power: transformando dólares em fichas",h:()=>`
<p>Para usar o bounty numa decisão, você precisa convertê-lo em fichas ou bb. A ferramenta é o <b>bounty power</b>, usado pelo GTO Wizard:</p>
<div class="formula">bounty power = fichas em jogo / (prize pool restante + bounties restantes)</div>
<p>Ele diz quantas fichas vale cada dólar naquele momento do torneio.</p>
${ex("Exemplo resolvido: início do torneio",`<p>PKO de $100, stack inicial 20.000. Em jogo: N × 20.000 fichas e N × $100. Bounty power = 20.000 / 100 = 200 fichas por dólar.</p><p>O bounty inicial de cada rival é $50. Você recebe metade na hora: $25 × 200 = <b>5.000 fichas</b>, ou 25% de um stack inicial. Com blinds 100/200, isso são 25 bb.</p>`)}
<p>Ao longo do torneio, o dinheiro sai (bounties são pagos) mas as fichas continuam. O bounty power sobe: cada dólar passa a valer mais fichas.</p>
${warn(`<p>Contar o bounty inteiro em vez da metade direta. A metade que vai para a sua cabeça também tem valor, mas bem menor e mais incerto; para decisões de mão, comece pela metade direta.</p>`)}`},
{t:"Resumo",h:()=>`
${mesa(["Metade do bounty é sua na hora; metade vai para a sua cabeça.","Bounty power = fichas / dinheiro restante.","No início, a parte direta vale ~25% de um stack inicial.","Bounties maiores = mais fichas de valor = calls mais leves."])}
${pro(`<p>Os regs de PKO convertem o bounty em bb mentalmente antes de cada decisão de all-in: “o bounty dele vale uns 6 bb para mim”. Depois disso, a conta é pot odds normal.</p>`)}`}
],refs:[REF.pko1,REF.pko2,REF.pko4,REF.gg]};

LES.w6l2={chapters:[
{t:"Pot odds com bounty",h:()=>`
<p>Quando você cobre o rival e paga o all-in dele, ganhar a mão dá o pote <b>e</b> o bounty. O bounty entra como prêmio extra:</p>
<div class="formula">equity necessária = call / (pote final + bounty em bb)</div>
${ex("Exemplo resolvido",`<p>Você está no BB (BB ante 1 bb) e cobre o SB, que dá shove de 12 bb. O bounty dele vale 5 bb para você.</p><p>Call = 12 − 1 = 11 bb. Pote final = 12 + 12 + 1 = 25 bb.</p><p>Sem bounty: 11 / 25 = <b>44%</b>. Com bounty: 11 / 30 = <b>37%</b>.</p><p>Sete pontos a menos: contra o range de shove heads-up de 12 bb, mãos como T9o e J8o (42% a 43% de equity), que foldariam num MTT normal, viram call.</p>`)}`},
{t:"Quem cobre quem",h:()=>`
<ul><li><b>Você cobre o rival:</b> ganhar a mão elimina o rival e dá o bounty. Pague mais leve.</li><li><b>O rival cobre você:</b> ganhar só dobra o seu stack. Sem bounty, a conta é a normal (com ICM, se houver).</li><li><b>Stacks iguais:</b> só quem tiver mais fichas no fim leva o bounty; na prática, considere o bounty com cuidado.</li></ul>
${warn(`<p>Pagar leve um all-in de quem cobre você “por causa do bounty”. Não há bounty para você nessa mão.</p>`)}
${mesa(["Eu cubro o rival?","Bounty em bb (metade direta × bounty power / bb).","Some ao pote e recalcule a equity necessária.","Não cubro? Ignore o bounty."])}`}
],refs:[REF.pko4,REF.pko3,REF.rl("PKO bounty")]};

LES.w6l3={chapters:[
{t:"Ajustes de estratégia",h:()=>`
<ul><li><b>Quem cobre joga mais solto</b> contra stacks menores: abre mais, paga mais shoves e isola mais.</li><li><b>Quem é coberto joga mais apertado:</b> como os stacks maiores pagam leve, a fold equity do short cai. Ele deve dar shove com mãos que vão bem quando pagas (pares, Ases, Broadways) e menos lixo.</li><li><b>Potes multiway são mais comuns:</b> vários jogadores querem o bounty do short.</li><li><b>Os shorts com bounty grande são alvos:</b> recebem calls muito leves.</li></ul>`},
{t:"ICM contra bounty",h:()=>`
<p>São forças opostas: o ICM pede cautela (perder dói mais que ganhar), o bounty pede agressão (prêmio extra por eliminar). Na bolha de um PKO, quem cobre e tem um short com bounty grande pela frente ainda pode pagar largo; quem é coberto sofre as duas pressões ao mesmo tempo.</p>
<p>Na <b>mesa final</b>, os saltos de prêmio ficam enormes e o ICM volta a pesar mais. Mesmo assim, bounties grandes continuam alterando os ranges.</p>
${pro(`<p>Os regs de PKO escolhem as mesas e os spots pelo tamanho dos bounties e pela cobertura de stack. Um bounty de $500 na cabeça de um short com 6 bb muda totalmente a estratégia de quem o cobre.</p>`)}
${mesa(["Cobrir = soltar; ser coberto = apertar.","Short com bounty grande recebe call leve.","Na bolha, ICM e bounty brigam.","Na mesa final, o ICM pesa mais."])}`}
],refs:[REF.pko1,REF.pko3,REF.gg]};

LES.w6b={chapters:[{t:"Revisão do Mundo 6",h:()=>`<table class="t"><tr><th>Tema</th><th>Lembre</th></tr><tr><td>Bounty direto</td><td>Metade do bounty, na hora</td></tr><tr><td>Bounty power</td><td>fichas / (prize pool + bounties restantes)</td></tr><tr><td>Equity necessária</td><td>call / (pote + bounty em bb)</td></tr><tr><td>Cobertura</td><td>Só vale bounty se você cobre o rival</td></tr></table>`}],refs:[REF.pko2]};
