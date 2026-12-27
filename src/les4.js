/* ================= MUNDO 7: pós-flop ================= */
LES.w7l1={chapters:[
{t:"SPR: o tamanho do jogo que resta",h:`
<p><b>SPR</b> (stack-to-pot ratio) é o stack efetivo dividido pelo pote no flop. Ele diz quantas apostas cabem até o all-in e, por isso, quanto a sua mão precisa valer para ir até o fim.</p>
<div class="formula">SPR = stack efetivo / pote no flop</div>
${ex("Exemplo resolvido",`<p>Torneio, 25 bb efetivos. O BTN abre 2,2 e o BB paga, com BB ante. Pote no flop: 0,5 + 2,2 + 2,2 + 1 = 5,9 bb. Stack restante: 25 − 2,2 = 22,8 bb. SPR = 22,8 / 5,9 = <b>3,9</b>.</p><p>Com 100 bb efetivos, o mesmo pote dá SPR de 97,8 / 5,9 = 16,6.</p>`)}
<table class="t"><tr><th>SPR</th><th>O que acontece</th></tr><tr><td>Abaixo de 4</td><td>Top pair bom ou overpair já pode ir all-in. Uma aposta no flop e outra no turn colocam tudo.</td></tr><tr><td>4 a 10</td><td>Top pair forte joga por stacks com cuidado; contra muita ação, pense duas vezes.</td></tr><tr><td>Acima de 10</td><td>Pares simples perdem valor. Sets, sequências, flushes e draws fortes ganham.</td></tr></table>`},
{t:"Por que isso importa em torneio",h:`
<p>Em torneio, a maior parte dos potes pós-flop acontece com 15 a 40 bb. Isso dá SPRs baixos e médios, muito diferentes do cash game de 100 bb. Consequências:</p>
<ul><li><b>Overpairs e top pair forte</b> raramente foldam com SPR baixo.</li><li><b>Draws</b> devem ser jogados agressivamente (semi-blefe), porque não há implied odds para pagar e esperar.</li><li><b>3-bet pots</b> com 25–40 bb já começam com SPR perto de 1–2: quase toda mão razoável vai all-in no flop.</li><li><b>Set mining</b> (pagar com par pequeno para acertar trinca) só funciona com SPR alto.</li></ul>
${warn(`<p>Foldar top pair com SPR 2 depois de apostar no flop. Com tão pouco atrás, você já está comprometido: o pote paga o call contra qualquer range razoável.</p>`)}
${pro(`<p>Os regs planejam o SPR antes do flop: o tamanho do 3-bet e o stack efetivo já dizem se a mão vai ser “all-in com top pair” ou “jogo de várias ruas”.</p>`)}
${mesa(["Calcule SPR no flop.","SPR baixo: comprometa com top pair bom.","SPR alto: valorize mãos nutridas e draws.","Em 3-bet pot curto: plano de all-in."])}`}
],refs:[REF.rl("SPR"),REF.gtw]};

LES.w7l2={chapters:[
{t:"Vantagem de range e de nuts",h:`
<p>No flop, os dois jogadores chegam com ranges diferentes. Quem abriu do UTG tem muito AA, KK, AK; quem defendeu o BB tem muitas mãos médias e baixas.</p>
<ul><li><b>Vantagem de range:</b> o seu range inteiro tem mais equity que o do rival naquele board. Ela permite apostar com <b>frequência</b>.</li><li><b>Vantagem de nuts:</b> você tem mais combinações das mãos mais fortes possíveis. Ela permite apostar <b>grande</b> (pote, overbet).</li></ul>
${ex("Três flops para o BTN que abriu contra a defesa do BB",`<p><b>A♣8♦3♥:</b> o BTN tem mais Ases fortes, e o BB tem poucos draws. Vantagem de range: c-bet pequena (25–33%) com quase tudo.</p><p><b>K♠K♦7♣:</b> board pareado e seco, pouco muda. C-bet pequena e frequente.</p><p><b>7♥6♥5♦:</b> o BB tem 98, 43, 76, 65, 75 e muitos draws. A vantagem passa para o BB. O BTN checa mais e aposta menos vezes.</p>`)}`},
{t:"Tamanho da aposta",h:`
<ul><li><b>Aposta pequena (25–33%):</b> boards secos onde você tem vantagem de range. Arrisca pouco, faz o rival foldar muita equity pequena e é paga por mãos piores.</li><li><b>Aposta média (50–75%):</b> boards com draws, onde você quer cobrar caro e proteger.</li><li><b>Aposta grande ou overbet:</b> quando você tem vantagem de nuts e o range está polarizado.</li><li><b>Check:</b> boards que acertam o range do rival, ou com mãos médias que querem controlar o pote.</li></ul>
${warn(`<p>Apostar sempre 2/3 do pote em todo flop. O tamanho deve depender da textura e da vantagem de range, não do hábito.</p>`)}`},
{t:"Multiway, proteção e check-raise",h:`
<ul><li><b>Multiway:</b> com 3 ou mais no pote, blefe muito menos e aposte mais por valor. O blefe precisa passar por todos.</li><li><b>Proteção (equity denial):</b> mãos boas mas vulneráveis apostam para negar equity a overcards e draws.</li><li><b>Check-raise do BB:</b> normalmente polarizado: mãos muito fortes e draws/blefes. Mãos médias pagam.</li><li><b>Delay c-bet:</b> checar o flop e apostar o turn quando o turn melhora o seu range ou o rival mostra fraqueza.</li></ul>
${pro(`<p>Os regs começam pela pergunta “de quem é este board?”. Depois escolhem frequência e tamanho. A mão exata vem por último.</p>`)}
${mesa(["De quem é o board (range e nuts)?","Seco e favorável: aposta pequena frequente.","Molhado ou favorável ao rival: check mais.","Multiway: menos blefe."])}`}
],refs:[REF.rl("c-bet"),REF.gtw]};

LES.w7l3={chapters:[
{t:"Responder a uma aposta",h:`
<p>Diante de uma aposta, você tem três ferramentas do Mundo 1:</p>
<ol><li><b>Pot odds:</b> a sua mão tem a equity que o preço pede?</li><li><b>MDF:</b> quanto do seu range você precisa defender para o rival não lucrar blefando com qualquer coisa?</li><li><b>Outs:</b> com draw, quantas cartas te salvam?</li></ol>
<table class="t"><tr><th>Aposta</th><th>Equity para pagar</th><th>MDF</th></tr><tr><td>33% do pote</td><td>20%</td><td>75%</td></tr><tr><td>50%</td><td>25%</td><td>67%</td></tr><tr><td>75%</td><td>30%</td><td>57%</td></tr><tr><td>Pote</td><td>33%</td><td>50%</td></tr><tr><td>2× o pote</td><td>40%</td><td>33%</td></tr></table>`},
{t:"Juntando tudo",h:`
${ex("Exemplo resolvido",`<p>Flop K♠9♠4♦. Você está no BB com Q♠J♠ (flush draw + gutshot, 12 outs). O BTN aposta 3 bb num pote de 6.</p><p>Preço: 3 / 12 = <b>25%</b>. Equity até o river: 12 × 4 − 4 ≈ 45%. Muito acima do preço. Call é bom; check-raise de semi-blefe também, porque adiciona fold equity.</p>`)}
${ex("Exemplo resolvido 2",`<p>River, pote 20. O rival aposta 20 (pote). Você tem um bluff catcher. Precisa de 33% e deve defender cerca de 50% do range. Se o rival é um jogador que quase não blefa no river, foldar é o ajuste certo, mesmo abaixo do MDF.</p>`)}
${warn(`<p>Confundir MDF com regra para cada mão. O MDF é sobre o seu range inteiro, e supõe um rival equilibrado.</p>`)}
${mesa(["Preço: aposta / pote final.","Draw: outs × 4 ou × 2.","Range: defenda perto do MDF, ajustando ao rival.","Draw forte com fold equity: considere raise."])}`}
],refs:[REF.rl("MDF pot odds"),REF.gtw]};

LES.w7l4={chapters:[
{t:"Valor e blefe no river",h:`
<p>No river não há mais cartas. Toda aposta é <b>valor</b> (você quer ser paga por pior) ou <b>blefe</b> (você quer que melhor folde). Mãos médias geralmente checam.</p>
<p>Quando você aposta, o rival recebe pot odds. Para deixá-lo indiferente entre pagar e foldar, a sua proporção de blefes deve igualar a equity que ele precisa:</p>
<table class="t"><tr><th>Aposta</th><th>Pot odds do rival</th><th>Blefes no seu range</th></tr><tr><td>50% do pote</td><td>25%</td><td>1 blefe para 3 valor</td></tr><tr><td>75%</td><td>30%</td><td>3 para 7</td></tr><tr><td>Pote</td><td>33%</td><td>1 para 2</td></tr><tr><td>2× pote</td><td>40%</td><td>2 para 3</td></tr></table>`},
{t:"Escolhendo blefes e valor",h:`
<ul><li><b>Bons blefes</b> bloqueiam o range de call do rival e não bloqueiam o range de fold. Ex.: num board com flush possível, segurar a carta do naipe sem ter o flush.</li><li><b>Valor fino:</b> mão boa mas não forte, esperando ser paga por pior. Rende mais contra quem paga demais.</li><li><b>Bluff catcher:</b> mão que só ganha de blefes. Pagar depende de quantos blefes o rival tem.</li><li><b>Polarizado</b> (nuts ou ar): aposte grande. <b>Merged</b> (muitas mãos médias-fortes): aposte menor.</li></ul>
${pro(`<p>Contra jogadores de buy-in baixo, os regs fazem dois ajustes clássicos: apostam valor mais fino (o rival paga demais) e blefam menos no river (o rival não folda). Contra regs equilibrados, voltam às proporções da tabela.</p>`)}
${mesa(["Valor, blefe ou check?","Blefe: bloqueio os calls?","Tamanho grande com range polarizado.","Contra calling station: valor fino, menos blefe."])}`}
],refs:[REF.rl("river blefe valor"),REF.gtw]};

LES.w7b={chapters:[{t:"Revisão do Mundo 7",h:`<table class="t"><tr><th>Tema</th><th>Lembre</th></tr><tr><td>SPR</td><td>stack / pote; baixo compromete top pair</td></tr><tr><td>C-bet</td><td>Vantagem de range: pequena e frequente</td></tr><tr><td>Defesa</td><td>Pot odds, MDF e outs</td></tr><tr><td>River</td><td>Pote = 1 blefe para 2 valor</td></tr></table>`}],refs:[REF.gtw]};

/* ================= MUNDO 8: mente e carreira ================= */
LES.w8l1={chapters:[
{t:"Variância em MTT",h:`
<p>Torneios têm a maior variância do poker. Mesmo um jogador muito vencedor passa longos períodos sem lucro, porque a maior parte do dinheiro vem de poucos resultados grandes (mesas finais).</p>
<ul><li>Um bom reg entra no dinheiro em algo como 15% a 20% dos torneios e chega a mesas finais raramente.</li><li><b>Sequências de 100 ou mais torneios sem um resultado grande</b> são normais para quem é vencedor.</li><li>O ROI real só aparece depois de milhares de torneios.</li></ul>
${warn(`<p>Mudar de estratégia por causa de uma semana ruim. Avalie a qualidade das decisões, não o saldo de curto prazo.</p>`)}`},
{t:"Bankroll e tilt",h:`
<p><b>Bankroll</b> é o dinheiro separado só para jogar. Recomendações comuns para MTT: <b>100 a 300 buy-ins</b> do torneio médio que você joga. Field grande e formatos turbo pedem o lado alto.</p>
<p><b>Tilt</b> é jogar pior por causa de emoção: raiva após um bad beat, desespero após uma sequência ruim, excesso de confiança após uma vitória. O livro <i>The Mental Game of Poker</i>, de Jared Tendler, é a referência mais citada sobre o assunto.</p>
<ul><li>Defina um <b>stop-loss</b> e um horário de parada antes de começar.</li><li>Faça <b>pausas</b> entre níveis e depois de mãos muito emocionais.</li><li>Separe <b>resultado</b> de <b>decisão</b>: uma decisão +EV que perdeu foi uma boa decisão.</li></ul>
${pro(`<p>Os pros tratam o poker como uma empresa: bankroll é capital de giro, o estudo é investimento e o volume é o que transforma vantagem em lucro.</p>`)}
${mesa(["100+ buy-ins de bankroll.","Stop-loss definido antes da sessão.","Decisão boa que perdeu = decisão boa.","Pausa após mão emocional."])}`}
],refs:[REF.rl("bankroll"),REF.rl("mental game"),REF.rlc]};

LES.w8l2={chapters:[
{t:"Como os pros estudam",h:`
<ol><li><b>Revisão de mãos:</b> marque spots duvidosos durante a sessão e revise com calma. Revise vitórias também.</li><li><b>Drills:</b> treine spots frequentes até a resposta virar automática (é o que este app faz). O GTO Wizard tem um trainer para isso.</li><li><b>Estudo temático:</b> um tema por semana (ex.: defesa do BB contra BTN).</li><li><b>Conteúdo de pros:</b> vídeos e streams, como os do RegLife. Pause antes da decisão, decida e depois compare.</li></ol>
${pro(`<p>Estudar o porquê vale mais que decorar a ação. Fold equity, equity necessária, vantagem de range e risk premium resolvem spots que você nunca viu.</p>`)}`},
{t:"GTO e jogo explorativo",h:`
<p><b>GTO</b> é a estratégia de equilíbrio: nenhum lado melhora mudando sozinho. Ela não pode ser explorada, mas não é a que mais ganha contra rivais com erros. O <b>jogo explorativo</b> desvia do GTO para punir erros específicos.</p>
<ul><li>Sem informação sobre o rival: comece pelo GTO.</li><li>Com informação confiável (ex.: ele folda 70% contra 3-bet): desvie para explorar.</li><li>Ferramentas de ajuda em tempo real são proibidas na maioria dos sites; o estudo é fora da mesa.</li></ul>
${mesa(["Revise as mãos marcadas.","Treine os spots mais frequentes.","Um tema por semana.","GTO como base; explore com informação."])}`}
],refs:[REF.gto,REF.gtwapp,REF.rlc]};

LES.w8b={chapters:[{t:"Revisão do Mundo 8",h:`<p>Perguntas sobre variância, bankroll, tilt, estudo e GTO. A parte mental decide se você chega ao longo prazo em que a vantagem técnica aparece.</p>`}],refs:[REF.rlc]};

LES.fin={chapters:[{t:"O Torneio Final",h:`<p>Dez perguntas misturando tudo: matemática, push/fold heads-up e de mesa cheia, ICM, PKO e conceitos. Sem dicas além da lição que você já estudou. Boa sorte.</p>`}],refs:[REF.rlc,REF.gtwapp]};
