/* ---------- geradores novos (v3) ---------- */
const pct1=x=>(Math.round(x*1000)/10).toFixed(1).replace(".",",")+"%";
const pc0=x=>Math.round(x*100)+"%";
function numOpts(correct,cands,fmt){
  const seen=new Set([fmt(correct)]),w=[];
  for(const c of cands){const s=fmt(c);if(!seen.has(s)&&isFinite(c)){seen.add(s);w.push(s)}}
  return mcOpts(fmt(correct),w);
}
const RNK="AKQJT98765432";
function gCombo(){
  const t=ri(0,3);
  if(t===0){
    const kinds=[["um par (ex.: 99)",6],["uma mão suited (ex.: KQs)",4],["uma mão offsuit (ex.: KQo)",12],["AK, contando suited e offsuit",16]];
    const [n,c]=pickA(kinds);
    return{kind:"mc",prompt:`Quantos combos existem de <b>${n}</b>, sem nenhuma carta bloqueada?`,opts:mcOpts(String(c),["4","6","12","16","8"].filter(x=>x!==String(c))),
      exp:`Par: escolher 2 dos 4 naipes = 4×3/2 = <b>6</b>. Suited: 4 naipes possíveis = <b>4</b>. Offsuit: 4×3 = <b>12</b>. Uma mão sem par somando os dois = 16. Por isso o AK aparece 16 vezes num range e o AA só 6.`};
  }
  if(t===1){
    const hi=shuffle(["A","K","Q","J"]).slice(0,2).sort((a,b)=>RNK.indexOf(a)-RNK.indexOf(b));
    const s=shuffle(SUITS);const hand=`${hi[0]}${s[0][1]} ${hi[1]}${s[1][1]}`;
    const other=pickA(["Q","J","T"].filter(r=>!hi.includes(r)));
    const qs=[[`${hi[0]}${hi[0]}`,3,`Restam 3 cartas ${hi[0]}: 3×2/2 = 3 combos (eram 6).`],
      [`${hi[0]}${hi[1]}`,9,`Restam 3 ${hi[0]} e 3 ${hi[1]}: 3×3 = 9 combos (eram 16).`],
      [`${hi[0]}${other}`,12,`Restam 3 ${hi[0]} e 4 ${other}: 3×4 = 12 combos (eram 16).`]];
    const [h,c,e]=pickA(qs);
    return{kind:"mc",prompt:`Você tem <b>${hand}</b>. Quantos combos de <b>${h}</b> o rival ainda pode ter?`,opts:mcOpts(String(c),["3","6","9","12","16"].filter(x=>x!==String(c))),
      exp:`${e} É o efeito blocker: as suas cartas tiram combos do range do rival.`};
  }
  const parts=[["QQ+",18],["JJ+",24],["TT+",30],["99+",36],["AKs",4],["AKo",12],["AK",16],["AQs",4],["AQ",16],["KQs",4],["AJs",4],["A5s",4],["77",6]];
  const pick=shuffle(parts).slice(0,ri(2,3));
  if(pick.filter(p=>p[0].includes("+")).length>1)pick.splice(1,1);
  const tot=pick.reduce((a,p)=>a+p[1],0);
  return{kind:"mc",prompt:`Quantos combos tem o range <b>{ ${pick.map(p=>p[0]).join(", ")} }</b>?`,opts:numOpts(tot,[tot+6,tot-4,tot+12,tot-8,tot+4],String),
    exp:`${pick.map(p=>`${p[0]} = ${p[1]}`).join(" + ")} = <b>${tot}</b> combos. Pares valem 6 cada, suited 4, offsuit 12. De 1.326 combos possíveis, ${tot} são ${(tot/1326*100).toFixed(1).replace(".",",")}% das mãos.`};
}
function gEV(){
  const e=pickA([.2,.25,.3,.35,.4,.45,.5]),P0=pickA([60,80,100,120,150,200]),B=Math.round(P0*pickA([.33,.5,.75,1])/5)*5,P=P0+B,C=B;
  const ev=e*P-(1-e)*C;
  const f=x=>(x>=0?"+":"−")+Math.abs(Math.round(x));
  return{kind:"mc",prompt:`O pote tinha <b class="num">${P0}</b>, o rival apostou <b class="num">${B}</b> e você tem <b>${Math.round(e*100)}%</b> de equity. Qual o EV do call (em fichas, comparado ao fold)?`,
    opts:numOpts(ev,[e*P-C,e*(P+C),e*P0-(1-e)*C,ev+20,ev-20],f),
    exp:`Ganhando (${Math.round(e*100)}%) você leva o que já está no pote: ${P0} + ${B} = ${P}. Perdendo (${Math.round((1-e)*100)}%) você perde o call de ${C}. EV = ${e} × ${P} − ${(1-e).toFixed(2)} × ${C} = <b>${f(ev)}</b>. ${ev>=0?"Positivo: pagar dá lucro no longo prazo.":"Negativo: pagar perde dinheiro no longo prazo."}`};
}
function gFE(){
  const P=pickA([10,20,30,100,150]),fr=pickA([.25,.33,.5,.66,.75,1,1.5]),B=Math.round(P*fr*10)/10,need=B/(P+B);
  return{kind:"mc",prompt:`Pote de <b class="num">${P}</b>. Você aposta <b class="num">${B}</b> como blefe puro (sem chance de ganhar no showdown). Com que frequência o rival precisa foldar para o blefe empatar?`,
    opts:numOpts(need,[B/P,P/(P+B),B/(P+2*B),need+.1],pc0),
    exp:`Você arrisca ${B} para ganhar ${P}. Break-even = risco / (risco + prêmio) = ${B} / ${Math.round((P+B)*10)/10} = <b>${pc0(need)}</b>. Esse número também se chama <i>alpha</i>. Se o rival folda mais que isso, o blefe dá lucro mesmo com 0% de equity.`};
}
function gBBdef(){
  const r=pickA([2,2.2,2.3,2.5,3]),A=pickA([1,1,0.9]),pos=pickA(["BTN","CO","HJ"]);
  const call=r-1,pot=0.5+2*r+A,need=call/pot;
  const ant=A===1?"BB ante (1 bb no pote)":"ante de 0,1 bb de cada um dos 9 jogadores (0,9 bb)";
  return{kind:"mc",prompt:`Blinds 0,5/1 com ${ant}. O ${pos} abre para <b>${f1(r)} bb</b>, o SB folda e você está no BB. Qual a equity mínima para pagar?`,
    opts:numOpts(need,[call/(0.5+r+1+A),call/(0.5+2*r),r/(0.5+2*r+A),need+.08],pc0),
    exp:`Você já pôs 1 bb, então o call custa ${f1(r)} − 1 = <b>${f1(call)} bb</b>. Pote final = SB 0,5 + ${f1(r)} do ${pos} + ${f1(r)} seus + ${f1(A)} de ante = <b>${f1(pot)} bb</b>. Equity necessária = ${f1(call)} / ${f1(pot)} = <b>${pc0(need)}</b>. Por isso o BB defende tantas mãos: até mãos fracas costumam ter mais que isso contra um range de roubo.`};
}
function gReshove(){
  const S=ri(12,25),r=pickA([2,2.2,2.5]),pos=pickA(["CO","HJ","LJ"]),dead=0.5+1+r+1,need=S/(S+dead);
  return{kind:"mc",prompt:`O ${pos} abre para <b>${f1(r)} bb</b>. Você está no BTN com <b>${S} bb</b> e dá all-in (reshove). Blinds 0,5/1 e BB ante de 1 bb. Sem contar a equity quando é pago, com que frequência todos precisam foldar para o shove empatar?`,
    opts:numOpts(need,[S/(S+0.5+1+1),r/(S+r),dead/(S+dead),need-.12],pc0),
    exp:`Dinheiro morto no pote = SB 0,5 + BB 1 + ante 1 + abertura ${f1(r)} = <b>${f1(dead)} bb</b>. Você arrisca ${S} para ganhar ${f1(dead)}: fold necessário = ${S} / ${f1(S+dead)} = <b>${pc0(need)}</b>. Na prática basta menos, porque quando é pago você ainda tem equity (A5s contra AQ tem cerca de 30%). Quanto maior o stack, mais fold você precisa, por isso o reshove rende mais entre 12 e 25 bb.`};
}
function gSPR(){
  const P=pickA([6,8,10,12,15,20,25]),E=pickA([10,15,20,30,40,60,90,120]),spr=E/P;
  const cat=spr<4?"Baixo (abaixo de 4)":spr<=10?"Médio (4 a 10)":"Alto (acima de 10)";
  if(rnd()<.5)return{kind:"mc",prompt:`No flop o pote tem <b>${P} bb</b> e o stack efetivo restante é <b>${E} bb</b>. Qual o SPR?`,
    opts:numOpts(spr,[P/E,spr*2,spr/2,spr+3],x=>f1(x)),exp:`SPR = stack efetivo / pote = ${E} / ${P} = <b>${f1(spr)}</b>. Classificação: ${cat.toLowerCase()}.`};
  return{kind:"mc",prompt:`Pote de <b>${P} bb</b> no flop, stack efetivo de <b>${E} bb</b>. Em que faixa está o SPR (${f1(spr)})?`,
    opts:shuffle(["Baixo (abaixo de 4)","Médio (4 a 10)","Alto (acima de 10)"].map(t=>({t,c:t===cat}))),
    exp:`SPR ${f1(spr)}. ${spr<4?"Com SPR baixo um top pair bom já pode ir all-in sem medo: o stack entra com poucas apostas.":spr<=10?"SPR médio: top pair forte ainda joga por stacks em muitos boards, mas com cuidado contra muita ação.":"SPR alto: pares simples perdem valor e mãos nutridas (sets, sequências, flushes) e draws ganham valor, porque há espaço para várias apostas grandes."}`};
}
function gBountyCall(){
  const S=ri(8,25),Bv=pickA([2,3,4,5,6,8]),A=1,call=S-1,T=2*S+0.5+A-0.5;
  const pot=S+S+A,need0=call/pot,need=call/(pot+Bv);
  return{kind:"mc",prompt:`PKO. O vilão no SB, que você cobre, dá all-in de <b>${S} bb</b>. Você está no BB (BB ante de 1 bb). O bounty dele vale <b>${Bv} bb</b> para você. Qual a equity mínima para pagar?`,
    opts:numOpts(need,[need0,call/(pot-Bv),(call-Bv)/pot,need-.06],pc0),
    exp:`O call custa ${S} − 1 = ${call} bb. Pote final = ${S} dele + ${S} seus + 1 de ante = ${pot} bb. Sem bounty: ${call} / ${pot} = ${pc0(need0)}. Com o bounty, o prêmio cresce ${Bv} bb: ${call} / ${pot+Bv} = <b>${pc0(need)}</b>. O bounty só entra se você cobre o rival: quem é coberto não ganha bounty ao vencer a mão.`};
}
function gBountyPower(){
  const t=ri(0,1);
  if(t===0){
    const B=pickA([10,22,50,100,215]),X=pickA([10000,20000,25000,50000]),bb=pickA([100,200,400]);
    const direct=B/4,chips=X/4;
    return{kind:"mc",prompt:`PKO de <b>$${B}</b> (metade vai para bounty), stack inicial de <b class="num">${X.toLocaleString("pt-BR")}</b> fichas, blinds 50/${bb}. No início, quanto vale em bb a parte que você recebe na hora ao eliminar alguém (metade do bounty inicial)?`,
      opts:numOpts(chips/bb,[X/2/bb,X/8/bb,X/bb/10,chips/bb*1.5],x=>f1(x)+" bb"),
      exp:`Bounty power no início = fichas em jogo / dinheiro em jogo = ${X.toLocaleString("pt-BR")} / $${B} = ${f1(X/B)} fichas por dólar. O bounty inicial é $${B/2}; você recebe metade na hora = $${f1(direct)}. Em fichas: ${f1(direct)} × ${f1(X/B)} = ${chips.toLocaleString("pt-BR")} fichas = <b>${f1(chips/bb)} bb</b>, ou 25% de um stack inicial. A outra metade vai para a sua cabeça e também tem valor, mas menos direto.`};
  }
  const N=pickA([500,1000,2000]),X=20000,chips=N*X,left=Math.round(N*pickA([.1,.15,.2])),PP=Math.round(N*50*pickA([.9,.95])),BP=Math.round(N*50*pickA([.35,.45,.55]));
  const pw=chips/(PP+BP),V=pickA([60,90,120,180]),bb=pickA([1000,1500,2000]),val=(V/2)*pw/bb;
  return{kind:"mc",prompt:`PKO $100 com ${N} jogadores e ${(chips/1e6).toLocaleString("pt-BR")} milhões de fichas em jogo. Restam <b>$${PP.toLocaleString("pt-BR")}</b> de prize pool e <b>$${BP.toLocaleString("pt-BR")}</b> de bounties. O vilão tem bounty de <b>$${V}</b> e os blinds estão em ${bb/2}/${bb}. Quanto vale em bb a parte que você recebe na hora?`,
    opts:numOpts(val,[V*pw/bb,val/2,(V/2)*(chips/(N*100))/bb,val*1.4],x=>f1(x)+" bb"),
    exp:`Bounty power = ${(chips/1e6).toLocaleString("pt-BR")} mi / ($${PP.toLocaleString("pt-BR")} + $${BP.toLocaleString("pt-BR")}) = ${f1(pw)} fichas por dólar. Metade do bounty sai na hora: $${V/2} × ${f1(pw)} = ${Math.round(V/2*pw).toLocaleString("pt-BR")} fichas = <b>${f1(val)} bb</b>. Conforme o dinheiro sai do torneio, cada dólar passa a valer mais fichas.`};
}
const mixGen2=gs=>run=>{const g=gs[run.i%gs.length];return g(run)};
