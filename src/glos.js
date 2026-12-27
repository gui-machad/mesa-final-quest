/* ---------- dicionário e modo simples (v4) ---------- */
const isS=()=>G.mode!=="full";
const GLOS=[
["all-in","Apostar todas as fichas que você tem.","Você tem 5.000 fichas e empurra as 5.000 pro meio.","all in"],
["shove","É dar all-in: empurrar todas as fichas de uma vez.","“Shove de 8 bb” = all-in com 8 big blinds."],
["reshove","Alguém aumentou antes de você e você responde com all-in.","O CO aumenta pra 2 bb e você, no botão, vai all-in de 15 bb."],
["fold","Desistir da mão e jogar as cartas fora.","Você não paga mais nada, mas perde o que já colocou.","foldar|folda|foldam|foldarem"],
["call","Pagar a aposta do rival, sem aumentar.","Ele aposta 100, você coloca 100."],
["check","Passar a vez sem apostar. Só pode se ninguém apostou.","Você bate na mesa e a ação segue."],
["raise","Aumentar a aposta.","O BB é 100 e você coloca 220."],
["open","Ser o primeiro a aumentar na mão.","Todo mundo desistiu e você aumenta pra 2,2 bb."],
["limp","Só pagar o big blind, sem aumentar.","Costuma ser fraco: ninguém desiste por causa de um limp."],
["3-bet","Aumentar em cima de quem já aumentou.","Ele aumenta pra 2 bb, você aumenta pra 7 bb."],
["4-bet","Aumentar em cima de um 3-bet. Quase sempre é mão muito forte.","Ele 2 bb, você 7 bb, ele 18 bb."],
["c-bet","Apostar no flop depois de ter aumentado antes do flop.","Você aumentou, o BB pagou, veio o flop e você aposta de novo."],
["check-raise","Passar a vez e, quando o rival aposta, aumentar.","Você dá check, ele aposta 3 bb, você faz 9 bb."],
["overbet","Aposta maior que o pote.","Pote de 100 e aposta de 150."],
["blind","Aposta obrigatória que dois jogadores colocam antes das cartas.","Blinds 100/200: um paga 100, o outro 200.","blinds"],
["bb","Big blind: a maior das duas apostas obrigatórias. Também é a unidade pra medir fichas.","Com blinds 100/200, 4.000 fichas são 20 bb.","big blind|big blinds"],
["ante","Ficha obrigatória extra pra engordar o pote. Hoje, em geral, o BB paga 1 bb pela mesa toda.","Blinds 100/200 com ante 200: o pote já começa com 500.","antes de 1 bb"],
["stack","As suas fichas.","Stack de 20 bb = fichas pra 20 big blinds.","stacks"],
["stack efetivo","O menor stack entre os jogadores da mão. É o máximo que dá pra perder ou ganhar ali.","Você tem 50 bb, ele tem 12 bb: o stack efetivo é 12 bb."],
["short","Jogador com poucas fichas.","Com 8 bb você está short.","shorts|short stack"],
["pote","Todas as fichas que estão no meio da mesa, em disputa.",""],
["flop","As três primeiras cartas abertas na mesa.",""],
["turn","A quarta carta aberta na mesa.",""],
["river","A quinta e última carta aberta. Depois dela não vem mais nada.",""],
["board","As cartas abertas na mesa, que valem pra todo mundo.",""],
["showdown","Quando a mão acaba e os jogadores mostram as cartas.",""],
["pré-flop","A parte da mão antes de abrir cartas na mesa.",""],
["pós-flop","A parte da mão depois que o flop abre.",""],
["range","Todas as mãos que um jogador poderia ter ali.","Se ele só dá all-in com par alto e AK, o range dele é {pares altos, AK}.","ranges"],
["equity","Sua chance de ganhar o pote se todas as cartas forem abertas.","AA contra KK: 82% de equity. Ganha 82 de cada 100 vezes."],
["EV","Quanto a jogada rende em média se você repetir muitas vezes.","Uma jogada de +1 bb rende, na média, 1 big blind por vez."],
["pot odds","Comparar o que você paga com o que pode ganhar.","Pagar 50 pra disputar um pote final de 200 = 25%."],
["fold equity","O que você ganha porque o rival pode desistir.","Você aposta com nada, ele desiste, o pote é seu."],
["outs","As cartas que ainda podem sair e te deixar na frente.","Faltando uma pro flush, você tem 9 outs."],
["draw","Mão que ainda não está pronta, mas pode ficar com mais uma carta.","Quatro cartas de copas esperando a quinta.","draws"],
["flush draw","Quatro cartas do mesmo naipe, faltando uma pro flush.","São 9 outs."],
["gutshot","Falta uma carta no meio da sequência.","Você tem 9-8 e abre Q-J-2: só o 10 completa. São 4 outs."],
["open-ended","Sequência aberta: completa pelos dois lados.","Você tem 9-8 e abre 7-6-2: serve 10 ou 5. São 8 outs."],
["overcards","Suas cartas são maiores que todas as da mesa.","Você tem AK e abre 9-6-2."],
["kicker","A carta que desempata quando dois jogadores têm o mesmo par.","AK ganha de AQ quando sai um Ás.",""],
["suited","Duas cartas do mesmo naipe. Escreve com “s”.","K♠9♠ = K9s."],
["offsuit","Duas cartas de naipes diferentes. Escreve com “o”.","K♠9♥ = K9o."],
["combos","Os jeitos diferentes de receber a mesma mão.","AA pode vir de 6 jeitos. AK pode vir de 16.","combo"],
["blocker","Carta na sua mão que o rival, por isso, não pode ter.","Você tem um Ás: fica mais difícil ele ter AA.","blockers"],
["dominada","Quando as duas mãos têm uma carta igual e a sua outra carta é menor.","AQ está dominada por AK: ganha só 1 em cada 4 vezes.","dominado|dominação"],
["nuts","A melhor mão possível naquela mesa.",""],
["blefe","Apostar com mão fraca pra fazer o rival desistir.","","blefar|blefes|blefa"],
["semi-blefe","Apostar com uma mão que ainda pode melhorar.","Você aposta com quatro cartas de copas."],
["valor","Apostar querendo ser pago, porque sua mão está na frente.","Você tem trinca e aposta pra ele pagar com par."],
["bluff catcher","Mão que só ganha se o rival estiver blefando.",""],
["MDF","De todas as suas mãos, a parte que você precisa continuar jogando pra ele não lucrar blefando sempre.","Contra uma aposta do tamanho do pote: 50%."],
["SPR","Seu stack dividido pelo pote. Mostra quanto ainda dá pra apostar.","Pote 6 bb e stack 18 bb: SPR 3."],
["M","Quantas voltas da mesa você aguenta só pagando blinds e ante.","M 5 = suas fichas acabam em 5 voltas."],
["UTG","O primeiro a falar antes do flop. A posição mais difícil.",""],
["CO","Cutoff: senta logo antes do botão.",""],
["BTN","O botão (dealer): o último a falar depois do flop. A melhor posição.","","botão"],
["SB","Small blind: paga a metade do big blind e fala primeiro depois do flop.","","small blind"],
["posição","A ordem de falar. “Ter posição” é falar por último.","Quem fala por último já viu o que o outro fez."],
["heads-up","Só dois jogadores na disputa.",""],
["multiway","Pote com três ou mais jogadores.",""],
["bolha","O momento em que falta pouca gente cair pra todos ganharem prêmio.","Pagam 100 e restam 101 jogadores.",""],
["ICM","Jeito de calcular quanto suas fichas valem em dinheiro.","Ter o dobro de fichas não vale o dobro de dinheiro."],
["risk premium","A chance extra de ganhar que você precisa por ter medo de cair do torneio.","Normal: 48%. Na bolha: 61%. O extra são 13 pontos."],
["chip EV","Fazer a conta só com fichas, sem pensar no prêmio em dinheiro.",""],
["satélite","Torneio que paga vagas pra um torneio maior. Todas as vagas valem igual.",""],
["PKO","Torneio em que você ganha dinheiro na hora por eliminar alguém.",""],
["bounty","O prêmio pela cabeça de um jogador.","Bounty de $50: você recebe $25 na hora e $25 vão pra sua cabeça.","bounties"],
["bounty power","Quantas fichas cada dólar vale naquele momento.",""],
["cobre","Ter mais fichas que o rival. Só quem cobre pode eliminar.","Você 20 bb, ele 12 bb: você cobre.","cobrir"],
["Nash","Estratégia em que nenhum dos dois melhora mudando sozinho. É a base segura.",""],
["GTO","Jogar de um jeito equilibrado que ninguém consegue explorar.",""],
["bankroll","O dinheiro separado só pra jogar poker.",""],
["buy-in","O preço de entrada do torneio.","","buy-ins"],
["tilt","Jogar mal por raiva, pressa ou frustração.",""],
["variância","A parte da sorte: os altos e baixos normais.",""],
["ROI","Seu lucro em relação ao que gastou em entradas.","Gastou $100 e voltou $120: ROI de 20%."],
["leak","Um erro que você repete e que custa dinheiro.",""],
["dinheiro morto","Fichas que já estão no pote e não são mais de ninguém.","Blinds e ante antes da ação."]
];
const GMAP={};GLOS.forEach(g=>{[g[0],...(g[3]?g[3].split("|"):[])].forEach(w=>{if(w&&w!=="antes de 1 bb")GMAP[w.toLowerCase()]=g})});
const GCASE=new Set(["ev","m","co","sb","icm","mdf","spr","gto","roi","bb","utg","btn","pko"]);
const GRE=new RegExp("(?<![\\p{L}\\p{N}-])("+Object.keys(GMAP).sort((a,b)=>b.length-a.length).join("|")+")(?![\\p{L}\\p{N}-])","giu");
function linkTerms(root){
  if(!root)return;const seen=new Set();
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];
  while(w.nextNode()){const n=w.currentNode;if(!n.parentElement.closest("button,a,summary,h1,h2,h3,.formula,.lbl,.grid,svg,th,.cards,.pill"))L.push(n)}
  for(const n of L){
    const s=n.nodeValue;let out=null,last=0;GRE.lastIndex=0;let m;
    while((m=GRE.exec(s))){
      const lw=m[1].toLowerCase(),g=GMAP[lw];
      if(!g||seen.has(g[0]))continue;
      if(GCASE.has(lw)&&(lw==="bb"?false:m[1]!==m[1].toUpperCase()))continue;
      seen.add(g[0]);out=out||document.createDocumentFragment();
      out.append(s.slice(last,m.index));
      const b=document.createElement("button");b.type="button";b.className="gl";b.textContent=m[1];b.dataset.g=g[0];out.append(b);last=m.index+m[1].length;
    }
    if(out){out.append(s.slice(last));n.replaceWith(out)}
  }
}
function showTerm(t,from){
  const g=GLOS.find(x=>x[0]===t);if(!g)return;let p=$("gpop");
  p.innerHTML=`<b>${esc(g[0])}</b><p>${esc(g[1])}</p>${g[2]?`<p class="ge">Exemplo: ${esc(g[2])}</p>`:""}<button class="btn alt" type="button">Entendi</button>`;
  p.hidden=false;const b=p.querySelector("button");b.onclick=()=>{p.hidden=true;if(from&&from.isConnected)from.focus({preventScroll:true})};b.focus({preventScroll:true});
}
document.addEventListener("click",e=>{const b=e.target.closest(".gl");if(b){e.preventDefault();showTerm(b.dataset.g,b)}else if(!$("gpop").hidden&&!e.target.closest("#gpop"))$("gpop").hidden=true});
document.addEventListener("keydown",e=>{if(!$("gpop").hidden){if(e.key==="Escape")$("gpop").hidden=true;if(e.key==="Escape"||e.key==="Enter"||e.key===" ")e.stopPropagation()}},true);
const PNAME={UTG:"UTG (primeiro a falar)","UTG+1":"UTG+1 (segundo a falar)",MP:"MP (meio da mesa)",LJ:"LJ (meio da mesa)",HJ:"HJ (duas antes do botão)",CO:"CO (logo antes do botão)",BTN:"BTN (botão)",SB:"SB (small blind)",BB:"BB (big blind)"};
/* força da mão: em que fatia das melhores ela está */
let RANKP=null;
function topPct(k){
  if(!RANKP){const v=[];for(let a=0;a<169;a++){let s=0;for(let b=0;b<169;b++)s+=W(b)*EQ(a,b);v.push([a,s])}v.sort((x,y)=>y[1]-x[1]);RANKP=[];let c=0;for(const[a]of v){c+=W(a);RANKP[a]=c/1326}}
  return RANKP[k];
}
const vezes=p=>{const n=Math.round(p*10);return n<=0?"quase nunca":n>=10?"quase sempre":`umas ${n} em cada 10 vezes`};
const explainFull=explainSpot;
function explainEasy(sp,k){
  const d=DATA[sp.table],st=d.S[sp.S],S=sp.S,nm=POS[sp.table],h=hn(k);
  const det=`<details class="chk"><summary>Ver a conta completa</summary>${explainFull(sp,k)}</details>`;
  if(sp.t==="push"){
    const i=sp.i,df=pushDiff(sp.table,S,i,k);let pf=1;for(let j=i+1;j<d.N;j++)pf*=1-st.cp[i+","+j]/100;
    const left=d.N-1-i;
    return `<p><b>${df>0?`Com ${h} aqui, vai all-in.`:`Com ${h} aqui, desiste.`}</b> ${left===1?"Só falta 1 jogador falar":`Ainda faltam ${left} jogadores falarem`}, e todo mundo desiste ${vezes(pf)}. Quando isso acontece, você leva o pote sem mostrar as cartas.</p>
    <p>${df>0?`Somando isso com as vezes em que alguém paga e você ganha, o all-in rende <b>${f2(df)} bb a mais</b> que desistir.`:`Só que, quando alguém paga, ${h} perde vezes demais. Na média, o all-in rende <b>${f2(-df)} bb a menos</b> que desistir.`}${Math.abs(df)<=.1?" É uma mão de limite: as duas jogadas dão quase no mesmo.":""}</p>${det}`;
  }
  const i=sp.i,j=sp.j,pj=posted(sp.table,j),D=d.N*d.a+1.5-posted(sp.table,i)-pj,need=(S-pj)/(2*S+D),have=(st.ce[i+","+j][k]/1000+S)/(2*S+D),df=callDiff(sp.table,S,i,j,k);
  return `<p><b>${df>0?`Com ${h} aqui, paga.`:`Com ${h} aqui, desiste.`}</b></p><table class="brk"><tr><td>Chance que você <b>precisa</b> ter</td><td>${Math.round(need*100)}%</td></tr><tr><td>Chance que ${h} <b>tem</b> contra as mãos dele</td><td>${Math.round(have*100)}%</td></tr></table>
  <p>${df>0?"Você tem mais chance do que precisa, então pagar dá lucro na média.":"Você tem menos chance do que precisa, então pagar perde fichas na média."} O ${nm[i]} faz esse all-in com umas ${Math.round(st.pp[i])} de cada 100 mãos.${Math.abs(df)<=.1?" É uma mão de limite: as duas jogadas dão quase no mesmo.":""}</p>${det}`;
}
explainSpot=(sp,k)=>isS()?explainEasy(sp,k):explainFull(sp,k);
function spotHint(q){
  const sp=q.sp,st=DATA[sp.table].S[sp.S];
  const tp=Math.max(1,Math.round(topPct(q.k)*100));
  if(sp.t==="push")return `Nesta posição e com ${sp.S} bb, dá pra ir all-in com umas <b>${Math.round(st.pp[sp.i])} de cada 100 mãos</b>. A sua está mais ou menos entre as <b>${tp} melhores de cada 100</b>. Cartas do mesmo naipe ou seguidas valem um pouco mais.`;
  const pj=posted(sp.table,sp.j),D=DATA[sp.table].N*DATA[sp.table].a+1.5-posted(sp.table,sp.i)-pj;
  return `Você paga ${f1(sp.S-pj)} bb pra disputar um pote final de ${f1(2*sp.S+D)} bb, então precisa ganhar pelo menos <b>${Math.round((sp.S-pj)/(2*sp.S+D)*100)}%</b> das vezes. Ele faz esse all-in com umas <b>${Math.round(st.pp[sp.i])} de cada 100 mãos</b>. A sua está entre as <b>${tp} melhores de cada 100</b>.`;
}
window.BANK_FULL=BANK;
