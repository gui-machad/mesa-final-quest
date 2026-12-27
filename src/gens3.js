/* ---------- geradores com enunciado simples e dica (v4) ---------- */
const pc0=x=>Math.round(x*100)+"%";
function numOpts(correct,cands,fmt){
  const seen=new Set([fmt(correct)]),w=[];
  for(const c of cands){const s=fmt(c);if(!seen.has(s)&&isFinite(c)){seen.add(s);w.push(s)}}
  return mcOpts(fmt(correct),w);
}
/* opções em %: sempre a pelo menos 6 pontos uma da outra */
function pctOpts(c,cands){
  const ok=[Math.round(c*100)];
  for(const x of [...cands,c+.1,c-.1,c+.2,c-.2,c+.3,c-.3]){const v=Math.round(x*100);if(v>1&&v<99&&ok.every(o=>Math.abs(o-v)>=6))ok.push(v)}
  return mcOpts(ok[0]+"%",ok.slice(1,4).map(v=>v+"%"));
}
const nb=x=>(Math.round(x*10)/10).toLocaleString("pt-BR");
const RNK="AKQJT98765432";
gEq=function(){
  let a,b,e;do{a=ri(0,168);b=ri(0,168);e=EQ(a,b)}while(a===b||e<.18||e>.84);
  let ca,cb,ok=false;for(let n=0;n<60&&!ok;n++){ca=dealCards(a);cb=dealCards(b);ok=new Set([...ca,...cb].map(c=>c[0]+c[1])).size===4}
  const c=Math.round(e*20)*5,wr=shuffle([c+15,c-15,c+30,c-30,c+45,c-45].filter(x=>x>=5&&x<=95)).slice(0,3);
  const ha=hn(a),hb=hn(b),pa=ha.length===2,pb=hb.length===2,sh=ha[0]===hb[0]||ha[1]===hb[1]||ha[0]===hb[1]||ha[1]===hb[0];
  const V=x=>RNK.indexOf(x);
  let why;
  if(pa&&pb)why="São dois pares: o maior ganha umas 8 em cada 10 vezes.";
  else if(pa||pb){const P=pa?ha:hb,O=pa?hb:ha,up=[O[0],O[1]].filter(x=>V(x)<V(P[0])).length;
    why=[O[0],O[1]].includes(P[0])?"O par já usa a mesma carta do outro, então sobra pouca coisa pra ajudar a mão sem par.":up===2?"Par contra duas cartas maiores: quase cara ou coroa, com o par um pouco na frente.":up===1?"Par contra uma carta maior e uma menor: o par ganha umas 7 em cada 10.":"Par contra duas cartas menores: o par ganha umas 8 em cada 10."}
  else if(sh)why="As duas mãos têm uma carta de mesmo valor. Quem tem a outra carta maior leva boa vantagem.";
  else why="Nenhuma tem par. A mão com a carta mais alta costuma ficar na frente, mas cartas do mesmo naipe ou seguidas ajudam a outra.";
  return{kind:"mc",prompt:`Os dois foram all-in antes do flop. Mais ou menos quantas vezes em 100 a primeira mão (<b>${ha}</b>) ganha da segunda (<b>${hb}</b>)?`,cards:[ca,cb],opts:mcOpts(c+"%",wr.map(x=>x+"%")),
    hint:"Olhe nesta ordem: alguém tem par? As cartas da outra mão são maiores que o par? As duas mãos têm uma carta igual? Dois pares = 80/20. Par contra duas maiores = perto de 55/45. Carta igual = quem tem a outra maior fica perto de 70/30.",
    exp:`${ha} ganha cerca de <b>${Math.round(e*100)}</b> de cada 100 vezes, e ${hb} cerca de ${Math.round((1-e)*100)}. ${why}`};
};
gPot=function(){
  const P=pickA([30,60,90,120,150,300]),f=pickA([[1,3],[1,2],[2,3],[1,1],[3,2]]),B=P*f[0]/f[1],T=P+2*B,need=B/T;
  return{kind:"mc",prompt:`O pote tem <b>${P}</b> e o rival aposta <b>${B}</b>. Você precisa ganhar pelo menos quantas vezes em 100 pra valer a pena pagar?`,
    opts:pctOpts(need,[B/(P+B),B/P]),hint:"Some tudo que vai ficar no meio se você pagar: o pote, a aposta dele e o seu pagamento. Depois divida o que você paga por esse total.",
    exp:`<b>1.</b> Você paga ${B}. <b>2.</b> O pote final fica ${P} + ${B} (dele) + ${B} (seu) = ${T}. <b>3.</b> ${B} ÷ ${T} = <b>${pc0(need)}</b>. Se sua chance de ganhar for maior que isso, pagar dá lucro na média. Essa conta se chama pot odds.`};
};
gEV=function(){
  const e=pickA([.2,.3,.4,.5]),P0=pickA([100,200]),B=P0*pickA([.5,1]),P=P0+B,g=Math.round(e*10),l=10-g,tot=g*P-l*B,ev=tot/10;
  const f=x=>(x>=0?"+":"−")+Math.abs(Math.round(x));
  return{kind:"mc",prompt:`O pote tinha <b>${P0}</b>, o rival apostou <b>${B}</b> e você ganha essa mão <b>${g} em cada 10 vezes</b>. Quanto rende pagar, em média, por vez?`,
    opts:numOpts(ev,[ev+B/2,ev-B/2,ev+B,ev-B],f),hint:`Imagine 10 mãos iguais. Em ${g} você ganha o que está no meio (${P}). Em ${l} você perde o que pagou (${B}). Some tudo e divida por 10.`,
    exp:`Em 10 mãos: ganha ${g} × ${P} = ${g*P} e perde ${l} × ${B} = ${l*B}. Sobra ${f(tot)}. Dividindo por 10: <b>${f(ev)} por mão</b>. ${ev>0?"É positivo: pague.":ev<0?"É negativo: desista.":"Dá zero: tanto faz pagar ou desistir."} Essa média se chama EV.`};
};
gOuts=function(){
  const d=pickA([["quatro cartas do mesmo naipe (flush draw)",9,"13 cartas do naipe menos as 4 que você já vê"],["uma sequência aberta dos dois lados (open-ended)",8,"4 cartas de um lado e 4 do outro"],["uma sequência que só fecha com uma carta do meio (gutshot)",4,"as 4 cartas daquele valor"],["quatro do mesmo naipe e também um gutshot",12,"9 do naipe mais 3 da sequência, sem repetir a que é das duas"],["duas cartas maiores que as da mesa (overcards)",6,"3 de cada valor"]]);
  if(rnd()<.35)return{kind:"mc",prompt:`Você tem <b>${d[0]}</b>. Quantas cartas te ajudam (outs)?`,opts:mcOpts(String(d[1]),["4","6","8","9","12","15"].filter(x=>x!==String(d[1])).sort(()=>rnd()-.5)),hint:"Conte só as cartas que ainda não apareceram e que melhoram a sua mão.",exp:`São <b>${d[1]}</b> outs: ${d[2]}.`};
  const flop=rnd()<.6,m=flop?4:2,c=d[1]*m;
  return{kind:"mc",prompt:`Estamos no <b>${flop?"flop (faltam 2 cartas)":"turn (falta 1 carta)"}</b> e você tem <b>${d[0]}</b>: ${d[1]} cartas te ajudam. Qual a sua chance aproximada de melhorar?`,
    opts:pctOpts(c/100,[d[1]*(flop?2:4)/100,d[1]/100]),hint:`Faltam ${flop?"duas cartas: multiplique as outs por 4":"uma carta só: multiplique as outs por 2"}.`,
    exp:`${d[1]} outs × ${m} = <b>${c}%</b>, mais ou menos. ${flop?"No flop a conta é vezes 4 porque ainda vêm duas cartas.":"No turn a conta é vezes 2 porque só vem mais uma carta."}`};
};
const ZN_={Verde:"Verde: tranquilo (20 voltas ou mais)",Amarela:"Amarela: atenção (10 a 20 voltas)",Laranja:"Laranja: perigo (6 a 10 voltas)",Vermelha:"Vermelha: urgente (menos de 6 voltas)"};
gM=function(){
  const bl=pickA([[100,200],[200,400],[500,1000],[1000,2000]]);
  if(rnd()<.45){const n=pickA([6,8,10,12,15,20,25,30,40]),s=n*bl[1];return{kind:"mc",prompt:`Os blinds estão em <b>${bl[0]}/${bl[1]}</b> e você tem <b>${s.toLocaleString("pt-BR")}</b> fichas. Quantos big blinds (bb) você tem?`,opts:numOpts(n,[n*2,n/2,n+10,n*1.5],x=>nb(x)+" bb"),hint:"Divida suas fichas pelo blind maior.",exp:`${s.toLocaleString("pt-BR")} ÷ ${bl[1]} = <b>${n} bb</b>. Faça essa conta em toda mão: é ela que diz como jogar.`}}
  const cost=bl[0]+2*bl[1],M=pickA([3,4,5,7,8,9,12,15,18,22,28]),stack=M*cost,z=ZONES.find(z=>M>=z[1]&&M<z[2]);
  return{kind:"mc",prompt:`Blinds <b>${bl[0]}/${bl[1]}</b> e ante de <b>${bl[1]}</b> pago pelo BB. Você tem <b>${stack.toLocaleString("pt-BR")}</b> fichas. Em que zona você está?`,opts:shuffle(ZONES.map(zz=>({t:ZN_[zz[0]],c:zz[0]===z[0]}))),
    hint:"Some blind menor + blind maior + ante: é quanto custa uma volta da mesa. Depois veja quantas voltas suas fichas pagam.",
    exp:`Uma volta custa ${bl[0]} + ${bl[1]} + ${bl[1]} = <b>${cost}</b>. ${stack.toLocaleString("pt-BR")} ÷ ${cost} = <b>${M} voltas</b>: zona ${z[0].toLowerCase()}. Esse número se chama M.`};
};
gMDF=function(){
  const P=100,B=pickA([33,50,75,100,200]),m=P/(P+B);
  return{kind:"mc",prompt:`O pote tem <b>${P}</b> e o rival aposta <b>${B}</b>. De cada 100 mãos que você poderia ter aqui, quantas precisa continuar jogando pra ele não lucrar blefando com qualquer coisa?`,
    opts:pctOpts(m,[1-m,B/(P+2*B)]).map(o=>({...o,t:o.t.replace("%"," mãos")})),hint:"Divida o pote pelo pote somado à aposta: pote ÷ (pote + aposta).",
    exp:`${P} ÷ (${P} + ${B}) = <b>${Math.round(m*100)} de cada 100</b>. Se você desistir mais que isso, ele ganha fichas apostando com qualquer mão. Esse número se chama MDF. Contra quem quase nunca blefa, pode desistir mais.`};
};
gIcmVal=function(){
  const a=pickA([20,25,30,35,40,45,50,55]),b=ri(15,100-a-15),c=100-a-b,e=icm([a,b,c],[50,30,20]),v=e[0]/100;
  return{kind:"mc",prompt:`Sobraram três jogadores. Os prêmios são <b>$50, $30 e $20</b>. Das fichas da mesa, você tem <b>${a}%</b>, o rival B tem <b>${b}%</b> e o C tem <b>${c}%</b>. Mais ou menos quanto as suas fichas valem hoje?`,
    opts:pctOpts(v,[v+.08,v-.08,v+.16,v-.16]).map(o=>({...o,t:"$"+o.t.replace("%","")})),
    hint:"Ninguém ganha menos de $20 nem mais de $50. Com muitas fichas, o valor fica abaixo da sua fatia. Com poucas, fica acima. Com um terço das fichas, vale uns $33.",
    exp:`Valem cerca de <b>$${Math.round(e[0])}</b> (B: $${Math.round(e[1])}, C: $${Math.round(e[2])}). ${a>34?`Você tem ${a}% das fichas, mas elas valem menos que $${a}, porque o máximo que dá pra ganhar é $50.`:`Você tem ${a}% das fichas, mas elas valem mais que $${a}, porque os $20 do terceiro lugar já estão garantidos.`} Essa conta se chama ICM.`};
};
function gCombo(){
  const t=ri(0,2);
  if(t===0){const [n,c,e]=pickA([["um par, como 9-9",6,"São 4 noves no baralho. Dá pra formar 6 duplas diferentes com eles."],["K-Q do mesmo naipe",4,"Uma pra cada naipe: espadas, copas, ouros e paus."],["K-Q de naipes diferentes",12,"4 reis vezes 3 damas de outro naipe = 12."],["A-K, somando todos os naipes",16,"4 ases vezes 4 reis = 16."]]);
    return{kind:"mc",prompt:`De quantos jeitos diferentes dá pra receber <b>${n}</b>?`,opts:mcOpts(String(c),shuffle(["4","6","12","16"].filter(x=>x!==String(c)))),hint:"Guarde três números: par 6, mesmo naipe 4, naipes diferentes 12.",exp:`<b>${c}</b> jeitos. ${e} Cada jeito é um combo.`}}
  if(t===1){const s=shuffle(SUITS),A=[["A",s[0]],["K",s[1]]],[h,c,e]=pickA([["A-A",3,"Sobraram 3 ases no baralho. Com 3 cartas dá pra formar só 3 duplas (antes eram 6)."],["K-K",3,"Sobraram 3 reis no baralho: só 3 duplas (antes eram 6)."],["A-K",9,"Sobraram 3 ases e 3 reis: 3 × 3 = 9 (antes eram 16)."],["A-Q",12,"Sobraram 3 ases e 4 damas: 3 × 4 = 12 (antes eram 16)."]]);
    return{kind:"mc",prompt:`Você tem estas duas cartas. De quantos jeitos o rival ainda pode ter <b>${h}</b>?`,cards:[A],opts:mcOpts(String(c),shuffle(["3","6","9","12","16"].filter(x=>x!==String(c)))),hint:"As cartas que estão com você não estão com ele. Conte quantas sobraram de cada valor.",exp:`<b>${c}</b>. ${e} Uma carta sua que atrapalha as mãos dele se chama blocker.`}}
  const [x,cx1,y,cy1]=pickA([["A-A",6,"A-K",16],["K-K",6,"A-Q",16],["Q-Q",6,"A-K do mesmo naipe",4],["J-J",6,"K-Q de naipes diferentes",12]]),tot=cx1+cy1;
  return{kind:"mc",prompt:`Você acha que o rival só pode ter <b>${x}</b> ou <b>${y}</b>. Qual das duas ele tem mais vezes?`,opts:shuffle([{t:x,c:cx1>cy1},{t:y,c:cy1>cx1},{t:"As duas por igual",c:false}]),hint:"Par: 6 jeitos. Mesmo naipe: 4. Naipes diferentes: 12. Somando todos os naipes: 16.",exp:`${x} vem de ${cx1} jeitos e ${y} vem de ${cy1}. Então <b>${cx1>cy1?x:y}</b> aparece ${Math.max(cx1,cy1)} em cada ${tot} vezes.`};
}
function gFE(){
  const P=100,B=pickA([25,33,50,75,100,200]),need=B/(P+B);
  return{kind:"mc",prompt:`O pote tem <b>${P}</b>. Você aposta <b>${B}</b> sem nada na mão, só pra ele desistir. Ele precisa desistir quantas vezes em 100 pra você não perder fichas?`,
    opts:pctOpts(need,[B/P,P/(P+B)]),hint:"Você arrisca a aposta pra ganhar o pote. Divida a aposta por (pote + aposta).",
    exp:`${B} ÷ (${P} + ${B}) = <b>${pc0(need)}</b>. Se ele desiste mais que isso, o blefe dá lucro mesmo sem mão. Repare: quanto maior a aposta, mais ele precisa desistir.`};
}
function gBBdef(){
  const r=pickA([2,2.2,2.5,3]),call=r-1,pot=1.5+2*r,need=call/pot,pos=pickA(["BTN","CO","HJ"]);
  return{kind:"mc",prompt:`Você está no big blind e já colocou 1 bb. O ${pos} aumentou pra <b>${nb(r)} bb</b> e o small blind desistiu (deixou 0,5 bb). Tem 1 bb de ante no pote. Quantas vezes em 100 você precisa ganhar pra valer pagar?`,
    opts:pctOpts(need,[r/pot,call/(pot-call)]),hint:`Você já tem 1 bb lá dentro, então só falta colocar ${nb(call)} bb. Some tudo que vai ficar no pote e divida.`,
    exp:`<b>1.</b> Falta colocar ${nb(r)} − 1 = ${nb(call)} bb. <b>2.</b> Pote final: ${nb(r)} dele + ${nb(r)} seus + 0,5 do small blind + 1 de ante = ${nb(pot)} bb. <b>3.</b> ${nb(call)} ÷ ${nb(pot)} = <b>${pc0(need)}</b>. É barato! Por isso o big blind paga com tantas mãos.`};
}
function gReshove(){
  const S=pickA([12,15,18,20,25]),r=pickA([2,2.5]),dead=2.5+r,need=S/(S+dead),pos=pickA(["CO","HJ"]);
  return{kind:"mc",prompt:`O ${pos} aumentou pra <b>${nb(r)} bb</b>. Você está no botão com <b>${S} bb</b> e pensa em ir all-in. No pote já tem ${nb(dead)} bb (aumento, blinds e ante). Se você só ganhasse quando todos desistem, eles precisariam desistir quantas vezes em 100?`,
    opts:pctOpts(need,[dead/(S+dead),need-.2]),hint:"Mesma conta do blefe: o que você arrisca ÷ (o que arrisca + o que já está no pote).",
    exp:`${S} ÷ (${S} + ${nb(dead)}) = <b>${pc0(need)}</b>. Parece muito, mas na prática precisa de menos, porque às vezes ele paga e você ganha mesmo assim. Quanto mais fichas você tem, mais eles precisam desistir. Por isso essa jogada é boa entre 12 e 25 bb.`};
}
function gSPR(){
  const P=pickA([5,6,8,10,12]),m=pickA([1,2,3,5,6,8,12,15]),E=P*m,cat=m<4?0:m<=10?1:2,N=["Baixo: com um par bom já dá pra ir até o fim","Médio: par bom joga, mas com cuidado","Alto: só mão muito forte joga pote gigante"];
  if(rnd()<.5)return{kind:"mc",prompt:`No flop o pote tem <b>${P} bb</b> e cada um ainda tem <b>${E} bb</b>. Quantos potes cabem no seu stack (SPR)?`,opts:numOpts(m,[m*2,m+3,m+5,m/2],nb),hint:"Divida suas fichas pelo pote.",exp:`${E} ÷ ${P} = <b>${m}</b>. ${N[cat]}.`};
  return{kind:"mc",prompt:`Pote de <b>${P} bb</b> no flop e <b>${E} bb</b> nos stacks. O SPR é ${m}. O que isso quer dizer?`,opts:shuffle(N.map((t,i)=>({t,c:i===cat}))),hint:"Abaixo de 4 é baixo. De 4 a 10 é médio. Acima de 10 é alto.",exp:`SPR ${m}. <b>${N[cat]}</b>. ${cat===0?"O pote já é grande perto do que sobrou.":cat===1?"Ainda dá pra perder bastante, então repare se ele aumenta muito.":"Tem muita ficha pra perder com só um par."}`};
}
function gBountyCall(){
  const S=pickA([8,10,12,15,20]),Bv=pickA([3,4,5,6,8]),call=S-1,pot=2*S+1,n0=call/pot,need=call/(pot+Bv);
  return{kind:"mc",prompt:`Torneio com bounty. O small blind foi all-in de <b>${S} bb</b> e você, no big blind, tem mais fichas que ele. Faltam ${call} bb pra pagar e o pote final fica em <b>${pot} bb</b>. A cabeça dele vale <b>${Bv} bb</b> pra você. Quantas vezes em 100 você precisa ganhar?`,
    opts:pctOpts(need,[n0+.08,need-.1,n0+.16]),hint:"Some o valor da cabeça dele ao pote e só depois faça a divisão.",
    exp:`Sem bounty: ${call} ÷ ${pot} = ${pc0(n0)}. Com bounty: ${call} ÷ (${pot} + ${Bv}) = <b>${pc0(need)}</b>. O prêmio extra deixa você pagar com mais mãos. Isso só vale porque você tem mais fichas que ele e pode eliminá-lo.`};
}
function gBountyPower(){
  if(rnd()<.5){const B=pickA([10,20,40,50,80,100,200]);return{kind:"mc",prompt:`Você eliminou um jogador que tinha <b>$${B}</b> de bounty. Quanto cai na sua conta <b>na hora</b>?`,opts:numOpts(B/2,[B,B/4,B*2],x=>"$"+nb(x)),hint:"No PKO, o bounty é dividido em duas partes iguais.",exp:`Metade: <b>$${nb(B/2)}</b>. A outra metade ($${nb(B/2)}) é somada ao prêmio pela sua cabeça.`}}
  const V=pickA([20,40,60,100]),pw=pickA([200,400]),bb=pickA([500,1000]),val=V/2*pw/bb;
  return{kind:"mc",prompt:`O rival tem <b>$${V}</b> de bounty. Neste momento, cada $1 vale <b>${pw} fichas</b> e o big blind é <b>${bb}</b>. Quantos bb vale a parte que você recebe na hora?`,opts:numOpts(val,[val*2,val/2,val*3],x=>nb(x)+" bb"),
    hint:"Três passos: metade do bounty, vezes as fichas por dólar, dividido pelo big blind.",exp:`<b>1.</b> Metade de $${V} = $${V/2}. <b>2.</b> $${V/2} × ${pw} = ${(V/2*pw).toLocaleString("pt-BR")} fichas. <b>3.</b> Dividindo por ${bb} = <b>${nb(val)} bb</b>. É esse número que você soma ao pote.`};
}
