/* ---------- situações sorteadas com cartas (v5) ---------- */
const VAL=r=>14-RNK.indexOf(r);
const FULLD=RNK.split("").flatMap(r=>SUITS.map(s=>[r,s]));
const deal=(n,ex=[])=>shuffle(FULLD.filter(c=>!ex.some(e=>e[0]===c[0]&&e[1]===c[1]))).slice(0,n);
const CATN=["Carta alta","Um par","Dois pares","Trinca","Sequência","Flush (cinco do mesmo naipe)","Full house (trinca + par)","Quadra","Straight flush"];
const strTop=vs=>{const s=new Set(vs);if(s.has(14))s.add(1);for(let h=14;h>=5;h--)if([0,1,2,3,4].every(d=>s.has(h-d)))return h;return 0};
function ev(cs){
  const cnt={},su={};cs.forEach(([r,s])=>{const v=VAL(r);cnt[v]=(cnt[v]||0)+1;(su[s[0]]=su[s[0]]||[]).push(v)});
  const vs=Object.keys(cnt).map(Number).sort((a,b)=>b-a),fl=Object.values(su).find(x=>x.length>=5),by=n=>vs.filter(v=>cnt[v]===n),rest=(ex,n)=>vs.filter(v=>!ex.includes(v)).slice(0,n);
  if(fl){const t=strTop(fl);if(t)return[8,t]}
  const q=by(4),t=by(3),p=by(2);
  if(q.length)return[7,q[0],...rest([q[0]],1)];
  if(t.length&&(t.length>1||p.length))return[6,t[0],Math.max(t[1]||0,p[0]||0)];
  if(fl)return[5,...fl.sort((a,b)=>b-a).slice(0,5)];
  const st=strTop(vs);if(st)return[4,st];
  if(t.length)return[3,t[0],...rest([t[0]],2)];
  if(p.length>1)return[2,p[0],p[1],...rest([p[0],p[1]],1)];
  if(p.length)return[1,p[0],...rest([p[0]],3)];
  return[0,...vs.slice(0,5)];
}
const cmpH=(a,b)=>{for(let i=0;i<Math.max(a.length,b.length);i++)if((a[i]||0)!==(b[i]||0))return(a[i]||0)-(b[i]||0);return 0};
const VN=v=>({14:"Ás",13:"Rei",12:"Dama",11:"Valete"}[v]||String(v)),VP=v=>({14:"ases",13:"reis",12:"damas",11:"valetes"}[v]||v);
const descH=e=>[`carta alta (${VN(e[1])})`,`par de ${VP(e[1])}`,`dois pares (${VP(e[1])} e ${VP(e[2])})`,`trinca de ${VP(e[1])}`,`sequência até ${VN(e[1])}`,`flush com ${VN(e[1])} de maior`,`full house (${VP(e[1])} com ${VP(e[2])})`,`quadra de ${VP(e[1])}`,"straight flush"][e[0]];
const yn=(sim,s,n)=>[{t:s,c:sim},{t:n,c:!sim}];
const mc=(o)=>({kind:"mc",...o});

function gNome(){
  const alvo=ri(0,7);let h,b,e;for(let i=0;i<4000;i++){const d=deal(7);h=d.slice(0,2);b=d.slice(2);e=ev(d);if(e[0]===alvo&&e[0]>ev(b)[0]||alvo===0&&e[0]===0)break}
  return mc({prompt:"Todas as cartas já saíram. Qual é o seu jogo?",groups:[["Sua mão",h],["Mesa",b]],opts:mcOpts(CATN[e[0]],shuffle(CATN.slice(0,8).filter((x,i)=>i!==e[0]))),hint:"Você usa as 5 melhores cartas entre as 7. Procure nesta ordem: cinco do mesmo naipe, cinco seguidas, cartas iguais.",exp:`Você tem <b>${descH(e)}</b>. A ordem, do mais fraco ao mais forte: carta alta, par, dois pares, trinca, sequência, flush, full house, quadra, straight flush.`});
}
function gQuem(){
  let a,b,m,ea,eb,c;for(let i=0;i<500;i++){const d=deal(9);a=d.slice(0,2);b=d.slice(2,4);m=d.slice(4);ea=ev([...a,...m]);eb=ev([...b,...m]);c=cmpH(ea,eb);if(ea[0]+eb[0]>=2&&(c!==0||rnd()<.3)&&(ea[0]===eb[0]||rnd()<.45))break}
  const o=["Você","O rival","Empate: dividem o pote"],k=c>0?0:c<0?1:2;
  return mc({prompt:"Os dois mostraram as cartas. Quem leva o pote?",groups:[["Você",a],["Rival",b],["Mesa",m]],opts:o.map((t,i)=>({t,c:i===k})),hint:"Monte as 5 melhores cartas de cada um. Se os dois têm o mesmo tipo de jogo, compare o valor dele. Se ainda empatar, olhe a carta de desempate.",exp:`Você tem <b>${descH(ea)}</b>. Ele tem <b>${descH(eb)}</b>. ${k===2?"As cinco melhores cartas são iguais, então dividem.":ea[0]===eb[0]?`É o mesmo tipo de jogo, então ganha quem tem as cartas maiores: ${k?"ele":"você"}.`:`${k?"O dele":"O seu"} é mais forte.`}`});
}
function gBBc(){
  const bb=pickA([100,200,300,400,500,600,800,1000,1200,2000,3000,5000]),n=pickA([4,6,7,8,9,11,12,14,15,18,20,22,25,30,35,45,60,80]);
  return mc({prompt:`O big blind é <b>${bb.toLocaleString("pt-BR")}</b> e você tem <b>${(n*bb).toLocaleString("pt-BR")}</b> fichas. Quantos bb são?`,opts:numOpts(n,shuffle([n*2,n/2,n+10,n*10]),x=>nb(x)+" bb"),hint:"Fichas ÷ big blind. Macete: corte os zeros iguais dos dois lados antes de dividir.",exp:`${(n*bb).toLocaleString("pt-BR")} ÷ ${bb.toLocaleString("pt-BR")} = <b>${n} bb</b>. Cor no semáforo: ${semaf(n)[0]}.`});
}
const SEMA=[["Verde","Jogar com calma: aumentar, ver flops e escolher bons potes"],["Amarelo","Aumentar pouco e evitar pagar só pra ver o flop"],["Laranja","Aumentar pouco ou ir all-in, sem ficar só pagando"],["Vermelho","All-in ou desistir"]];
const semaf=n=>SEMA[n>=40?0:n>=20?1:n>=10?2:3];
function gSem(){
  const n=pickA([4,5,6,7,8,9,13,14,16,17,26,28,30,32,50,60,75,90,120]),bb=pickA([100,200,400,500,1000,2000]),s=semaf(n);
  return mc({prompt:`Você tem <b>${(n*bb).toLocaleString("pt-BR")}</b> fichas e o big blind é <b>${bb.toLocaleString("pt-BR")}</b>. Qual é o plano?`,opts:shuffle(SEMA.map(x=>({t:x[1],c:x===s}))),hint:"Primeiro descubra quantos bb você tem. 40 ou mais: verde. 20 a 40: amarelo. 10 a 20: laranja. Menos de 10: vermelho.",exp:`São ${n} bb: sinal <b>${s[0].toLowerCase()}</b>. ${s[1]}.`});
}
/* ranges de abertura aproximados (40 bb ou mais) */
function parseR(t){
  const S=new Set();for(const x of t.split(" ")){const p=x.endsWith("+"),y=p?x.slice(0,-1):x,a=RNK.indexOf(y[0]),b=RNK.indexOf(y[1]);
    if(a===b){for(let i=p?0:a;i<=a;i++)S.add(i*13+i)}else for(let j=p?a+1:b;j<=b;j++)S.add(y[2]==="s"?a*13+j:j*13+a)}return S}
const RFI=[["Primeiras a falar (UTG)","55+ A8s+ A5s A4s KTs+ QTs+ JTs T9s ATo+ KQo"],["Meio da mesa","44+ A3s+ K9s+ Q9s+ J9s+ T9s 98s ATo+ KJo+ QJo"],["Uma antes do botão (CO)","22+ A2s+ K6s+ Q8s+ J8s+ T8s+ 97s+ 87s 76s A8o+ KTo+ QTo+ JTo"],["Botão (BTN)","22+ A2s+ K2s+ Q4s+ J7s+ T7s+ 96s+ 85s+ 75s+ 64s+ 54s A2o+ K8o+ Q9o+ J9o+ T9o 98o"]].map(([n,r])=>({n,s:parseR(r)}));
RFI.push({n:"limite",s:new Set([...RFI[3].s,...parseR("K5o+ Q8o J8o T8o 97o 87o Q2s+ J5s+ T6s+ 95s+ 84s 74s 63s 53s 43s")])});
const rfiPct=i=>{let s=0;RFI[i].s.forEach(k=>s+=W(k));return Math.round(s/13.26)};
function gStart(){
  const p=ri(0,3),nm=[["primeiro a falar numa mesa de 9 (UTG)",8],["meio da mesa (LJ)",5],["CO, uma cadeira antes do botão",3],["botão (BTN)",2]][p],open=rnd()<.55,pool=[];
  for(let k=0;k<169;k++){const inn=RFI[p].s.has(k),out=!RFI[p+1].s.has(k);if(open?inn:out&&topPct(k)<.8)pool.push(k)}
  let k=pickA(pool);if(open&&topPct(k)<.06)k=pickA(pool);const S=pickA([40,50,60,80]);
  const h=hn(k),onde=RFI.findIndex((r,i)=>i<4&&r.s.has(k));
  return mc({prompt:`Todos antes de você desistiram. Você é o <b>${nm[0]}</b>, com ${S} bb. Abre o pote com esta mão?`,groups:[["Sua mão",dealCards(k)]],opts:yn(open,"Sim, aumento pra uns 2,2 bb","Não, desisto"),hint:`Ainda faltam ${nm[1]} jogadores falarem. ${p===0?"Muita gente: só mão boa.":p===3?"Pouca gente: quase metade das mãos serve.":"Pense no meio-termo."} Cartas altas, pares, mesmo naipe e seguidas valem mais.`,
    exp:`${open?`<b>${h}</b> entra na lista desse lugar, que tem umas ${rfiPct(p)} de cada 100 mãos.`:`<b>${h}</b> é fraca pra esse lugar, onde se abre com umas ${rfiPct(p)} de cada 100 mãos.`} ${open?"":onde<0?"Ela não vale a pena de nenhuma cadeira contra jogadores normais.":`Ela só começa a servir ${onde===3?"no botão":onde===2?"no CO":"no meio da mesa"}.`}`});
}
function gPosQ(){
  const N=["UTG (primeiro a falar)","MP (meio da mesa)","CO (uma antes do botão)","BTN (botão)"],a=ri(0,3);let b=ri(0,3);while(b===a)b=ri(0,3);const t=ri(0,2);
  if(t===0){const m=Math.max(a,b);return mc({prompt:`Numa mesa de 9 com todos os outros fora, quem pode abrir com <b>mais mãos</b>: ${N[a]} ou ${N[b]}?`,opts:yn(a===m,N[a],N[b]),hint:"Quem tem menos gente pra falar depois?",exp:`<b>${N[m]}</b>. Tem menos gente depois dele, então é menor a chance de alguém acordar com mão forte.`})}
  if(t===1){const m=Math.max(a,b);return mc({prompt:`${N[a]} e ${N[b]} foram pro flop. Quem fala <b>por último</b>?`,opts:yn(a===m,N[a],N[b]),hint:"Depois do flop, o botão é sempre o último. Quem está mais perto dele fala mais tarde.",exp:`<b>${N[m]}</b>. Falar por último é ver a jogada do outro antes de decidir. Isso é “ter posição”.`})}
  const o=pickA([["BB (big blind)",0],["SB (small blind)",0]]);return mc({prompt:`${N[a]} aumentou e o ${o[0]} pagou. Quem fala <b>primeiro</b> no flop?`,opts:yn(true,o[0],N[a]),hint:"Depois do flop, começa por quem está logo à esquerda do botão.",exp:`<b>${o[0]}</b>. Os blinds falam primeiro em todas as rodadas depois do flop. Por isso é mais difícil jogar dali.`});
}
const gTermo=ts=>()=>{const g=GLOS.find(x=>x[0]===pickA(ts))||GLOS[0],o=shuffle(GLOS.filter(x=>x!==g&&ts.includes(x[0]))).slice(0,3);
  return rnd()<.5?mc({prompt:`O que quer dizer <b>${g[0]}</b>?`,opts:mcOpts(g[1],o.map(x=>x[1])),exp:`${g[1]} ${g[2]?"Exemplo: "+g[2]:""}`}):mc({prompt:`Que palavra é esta? “${g[1]}”`,opts:mcOpts(g[0],o.map(x=>x[0])),exp:`<b>${g[0]}</b>. ${g[2]?"Exemplo: "+g[2]:""}`})};
function gOutsC(){
  let h,b,fo,sr,n;const alvo=pickA([4,8,9,9,8,12,15]);
  for(let i=0;i<6000;i++){const d=deal(5);if(new Set(d.map(c=>c[0])).size<5)continue;h=d.slice(0,2);b=d.slice(2);if(ev(d)[0]!==0)continue;
    const rem=FULLD.filter(c=>!d.some(x=>x[0]===c[0]&&x[1]===c[1])),g=rem.filter(c=>ev([...d,c])[0]>=4&&ev([...b,c].length===4?[...d,c]:d)[0]>=4);n=g.length;
    fo=g.filter(c=>d.filter(x=>x[1]===c[1]).length===4).length;sr=[...new Set(g.filter(c=>strTop([...d,c].map(x=>VAL(x[0])))).map(c=>c[0]))];if(n===alvo&&(!fo||h.some(x=>d.filter(y=>y[1]===x[1]).length===4)))break}
  const rn=sr.map(r=>r==="T"?"10":r).join(" ou "),p=rnd()<.5;
  const cont=fo&&sr.length?`9 cartas fecham o flush e mais ${n-9} fecham só a sequência (${rn})`:fo?"13 cartas do naipe menos as 4 que você já vê":`a sequência fecha com ${rn}: ${sr.length} ${sr.length>1?"valores":"valor"} × 4 cartas`;
  return p?mc({prompt:"Estamos no flop. Quantas cartas do baralho fecham a sua <b>sequência ou flush</b>?",groups:[["Sua mão",h],["Mesa",b]],opts:mcOpts(String(n),shuffle(["4","8","9","12","15"].filter(x=>x!==String(n)))),hint:"Tem 4 cartas do mesmo naipe? São 9. Sequência aberta dos dois lados: 8. Com um buraco no meio: 4. Se tiver os dois, some sem repetir.",exp:`São <b>${n}</b>: ${cont}. Pra ter a chance no flop, multiplique por 4: perto de ${n===15?54:n===12?45:n*4}%.`})
  :mc({prompt:"Estamos no flop. Contando só sequência e flush, qual a sua chance de fechar o jogo até a última carta?",groups:[["Sua mão",h],["Mesa",b]],opts:mcOpts(`Perto de ${n===15?54:n===12?45:n*4}%`,shuffle([16,32,36,45,54,70].filter(x=>Math.abs(x-(n===15?54:n===12?45:n*4))>=8)).map(x=>`Perto de ${x}%`)),hint:"Conte as cartas que ajudam e multiplique por 4, porque ainda vêm duas. Com 12 ou mais, desconte um pouco.",exp:`${n} cartas ajudam: ${cont}. ${n} × 4 = ${n*4}%${n>=12?`, e com muitas cartas o valor real é um pouco menor: <b>${n===15?54:45}%</b>`:""}.`});
}
function gPotD(){
  const P=pickA([4,6,8,10,12,20,30,40,60]),f=pickA([[.25,"um quarto do pote"],[.5,"metade do pote"],[.75,"três quartos do pote"],[1,"o pote inteiro"]]),B=P*f[0],need=B/(P+2*B)*100,dif=pickA([-14,-10,-8,8,10,14,20]),have=Math.max(5,Math.round(need+dif)),ok=have>need;
  return mc({prompt:`O pote tem <b>${nb(P)} bb</b> e ele aposta <b>${nb(B)} bb</b> (${f[1]}). Você calcula que ganha umas <b>${have} em cada 100</b> vezes, e não vai ter mais aposta depois. Paga?`,opts:yn(ok,"Pago","Desisto"),hint:"Macete do preço: um quarto do pote pede 17 em 100. Metade pede 25. Três quartos pede 30. O pote inteiro pede 33.",exp:`Você paga ${nb(B)} pra disputar ${nb(P+2*B)} no total: precisa ganhar <b>${Math.round(need)} em 100</b>. Você ganha ${have}. ${ok?"É mais do que precisa: <b>pague</b>.":"É menos do que precisa: <b>desista</b>."}`});
}
function gFED(){
  const P=pickA([5,6,8,10,12,15,20,24]),f=pickA([[1/3,"um terço do pote",25],[.5,"metade do pote",33],[1,"o pote inteiro",50]]),B=P*f[0],q=pickA([1,2,3,4,5,6,7,8].filter(x=>Math.abs(x*10-f[2])>=10)),ok=q*10>f[2];
  return mc({prompt:`Última carta. O pote tem <b>${nb(P)} bb</b>, você não tem nada e pensa em blefar <b>${nb(B)} bb</b> (${f[1]}). Esse rival desiste umas <b>${q} em cada 10</b> vezes. O blefe dá lucro?`,opts:yn(ok,"Sim, dá lucro","Não, dá prejuízo"),hint:"Blefe de um terço do pote: precisa funcionar 1 em 4. Metade: 1 em 3. O pote: 1 em 2.",exp:`Em 10 tentativas: ganha ${nb(P)} em ${q} (${nb(P*q)}) e perde ${nb(B)} em ${10-q} (${nb(B*(10-q))}). Saldo: <b>${P*q>=B*(10-q)?"+":"−"}${nb(Math.abs(P*q-B*(10-q)))} bb</b>. ${ok?"Vale a pena.":"Não vale a pena: guarde as fichas."}`});
}
function gAzar(){
  let a,b,e,ca,cb;do{a=ri(0,168);b=ri(0,168);e=EQ(a,b);ca=dealCards(a);cb=dealCards(b)}while(a===b||new Set([...ca,...cb].map(c=>c.join())).size<4||e>.56&&e<.62||e<.44&&e>.38);
  const k=e>=.62?0:e<=.38?2:1,r=pickA(["ganhou","perdeu"]);
  return mc({prompt:`Você foi all-in antes do flop, os dois mostraram as cartas e você <b>${r}</b>. Na hora do all-in, como você estava?`,groups:[["Você",ca],["Rival",cb]],opts:["Na frente","Quase empatado","Atrás"].map((t,i)=>({t,c:i===k})),hint:"Esqueça se ganhou ou perdeu. Olhe só as cartas: quem tem par? Quem tem a carta maior? Tem carta igual?",exp:`Você ganha essa disputa umas <b>${Math.round(e*100)} em cada 100</b> vezes. ${r==="perdeu"&&k===0?"Foi azar.":r==="ganhou"&&k===2?"Foi sorte.":"O resultado desta vez não muda isso."} Julgue a mão pela chance, não pelo resultado.`});
}
function gEqMaior(){
  let r,o,s;do{r=ri(0,168);o=[ri(0,168),ri(0,168),ri(0,168)];s=o.map(x=>EQ(x,r)).sort((x,y)=>y-x)}while(new Set(o).size<3||o.includes(r)||s[0]-s[1]<.1);
  const m=o.reduce((a,b)=>EQ(a,r)>EQ(b,r)?a:b);
  return mc({prompt:`O rival mostrou <b>${hn(r)}</b> no all-in antes do flop. Qual destas mãos você preferia ter?`,groups:[["Rival",dealCards(r)]],opts:o.map(x=>({t:hn(x),c:x===m})),hint:"Par costuma ganhar de quem não tem par. Fuja de mão com carta igual à dele e a outra menor. “s” é mesmo naipe, “o” é naipe diferente.",exp:o.slice().sort((x,y)=>EQ(y,r)-EQ(x,r)).map(x=>`${hn(x)} ganha ${Math.round(EQ(x,r)*100)} em 100`).join(". ")+"."});
}
gCombo=function(){
  const R=()=>RNK[ri(0,12)],t=ri(0,3);let x=R(),y=R(),z=R();while(y===x)y=R();while(z===x||z===y)z=R();if(VAL(y)>VAL(x))[x,y]=[y,x];const s=shuffle(SUITS),X=x==="T"?"10":x,Y=y==="T"?"10":y,Z=z==="T"?"10":z;
  if(t===0){const [n,c,e]=pickA([[`${X}-${X}`,6,`São 4 cartas ${X}. Juntando de duas em duas dá 6.`],[`${X}-${Y} do mesmo naipe`,4,"Uma pra cada naipe."],[`${X}-${Y} de naipes diferentes`,12,"4 de uma vezes 3 da outra."],[`${X}-${Y}, de qualquer naipe`,16,"4 de uma vezes 4 da outra."]]);
    return mc({prompt:`Ninguém mostrou carta ainda. De quantos jeitos dá pra receber <b>${n}</b>?`,opts:mcOpts(String(c),shuffle(["4","6","12","16"].filter(q=>q!==String(c)))),hint:"Macete 6-4-12: par 6, mesmo naipe 4, naipes diferentes 12.",exp:`<b>${c}</b>. ${e}`})}
  const H=[[x,s[0]],[y,s[1]]];
  if(t===1)return mc({prompt:`De quantos jeitos o rival ainda pode ter <b>${X}-${X}</b>?`,groups:[["Sua mão",H]],opts:mcOpts("3",["6","4","1"]),hint:"Uma dessas cartas está com você. Sobraram quantas?",exp:`Sobraram 3 cartas ${X}. Dá pra formar <b>3</b> pares, a metade dos 6 de antes. A sua carta está atrapalhando ele: isso é um blocker.`});
  if(t===2)return mc({prompt:`De quantos jeitos o rival ainda pode ter <b>${X}-${Z}</b>, de qualquer naipe?`,groups:[["Sua mão",H]],opts:mcOpts("12",["16","9","6"]),hint:`Quantas cartas ${X} sobraram? E quantas ${Z}? Multiplique.`,exp:`Sobraram 3 cartas ${X} e 4 cartas ${Z}: 3 × 4 = <b>12</b>. Antes eram 16.`});
  return mc({prompt:`Ele só pode ter <b>${X}-${X}</b> ou <b>${Y}-${Z}</b> (qualquer naipe). O que é mais provável?`,opts:shuffle([{t:`${X}-${X}`,c:false},{t:`${Y}-${Z}`,c:true},{t:"As duas por igual",c:false}]),hint:"Par vem de 6 jeitos. Duas cartas diferentes, de 16.",exp:`<b>${Y}-${Z}</b>: 16 jeitos contra 6. Por isso ele tem par bem menos do que o medo faz parecer.`});
};
const gPickS=specs=>()=>{
  for(let t=0;t<200;t++){const s0=pickA(specs),sp={table:s0.table,t:s0.t,S:ri(s0.lo,s0.hi)};sp.i=Array.isArray(s0.i)?pickA(s0.i):s0.i;if(sp.t==="call")sp.j=Array.isArray(s0.j)?pickA(s0.j):s0.j;
    const ok=[],no=[];for(let k=0;k<169;k++){const d=spotDiff(sp,k);if(d>.25&&d<2.2)ok.push(k);if(d<-.25)no.push(k)}
    const inv=rnd()<.35;if((inv?no:ok).length<1||(inv?ok:no).length<3)continue;
    const c=pickA(inv?no:ok),w=shuffle(inv?ok:no).sort((a,b)=>(topPct(a)-topPct(b))*(inv?-1:1)).slice(0,25),o=shuffle(w).slice(0,3),nm=POS[sp.table];
    const q=sp.t==="push"?(inv?"Qual destas mãos você <b>joga fora</b>?":"Com qual destas mãos dá pra ir <b>all-in</b>?"):(inv?"Com qual destas mãos você <b>desiste</b>?":"Com qual destas mãos você <b>paga</b>?");
    return mc({prompt:`${sp.t==="push"?`${TN[sp.table]}. Todos desistiram até você, no ${PNAME[nm[sp.i]]}, com ${sp.S} bb.`:`${TN[sp.table]}. O ${PNAME[nm[sp.i]]} foi all-in de ${sp.S} bb e você está no ${PNAME[nm[sp.j]]}.`} ${q}`,opts:mcOpts(hn(c),o.map(hn)),hint:"Ordem de força pra all-in: pares e ases, depois reis e damas, depois cartas seguidas do mesmo naipe. “s” é mesmo naipe, “o” é naipe diferente.",
      exp:`<b>${hn(c)}</b>. ${[c,...o].map(k=>{const d=spotDiff(sp,k);return`${hn(k)}: ${d>0?(sp.t==="push"?"all-in":"paga"):"desiste"}`}).join(" · ")}.`})}
  return genSpot(specs)};
function gPreco(){
  const S=ri(3,20),ow=rnd()<.5,need=(S-1)/(2*S+(ow?1:0));
  return mc({prompt:`O small blind foi all-in de <b>${S} bb</b>. Você está no big blind, já com 1 bb na mesa${ow?", e tem mais 1 bb de ante no pote":""}. Quantas vezes em 100 precisa ganhar pra pagar?`,opts:pctOpts(need,[S/(S*2+S),need-.12]).map(o=>({...o,t:o.t.replace("%"," em 100")})),hint:`Falta pagar ${S-1} bb. O pote final fica ${2*S+(ow?1:0)} bb.`,exp:`${S-1} ÷ ${2*S+(ow?1:0)} = <b>${Math.round(need*100)} em 100</b>. Macete: all-in de 3 bb pede 1 em 3. De 5 bb, 4 em 10. De 10 bb pra cima, quase metade.`});
}
function gRes(){
  const t=ri(0,4),fr=["8","9","T","J","Q","K"],par=pickA(fr),forte=pickA([par+par,"AKo","AQs","AKs"]),lixo=pickA(["J7o","96o","T6o","84s","Q5o","J4s","K3o","T5s"]),ax=pickA(["A5s","A4s","A3s"]),S=ri(13,20),D=pickA([50,60,70,80,100]);
  const O=["All-in","Só pagar e ver o flop","Aumentar pra uns 6 a 9 bb","Desistir"],mk=(h,sit,c,e)=>mc({prompt:sit,groups:[["Sua mão",dealCards(hk(h))]],opts:O.map((x,i)=>({t:x,c:i===c})),hint:"Olhe primeiro as fichas. De 12 a 25 bb: all-in ou nada. Mais que isso: 3-bet normal. Depois veja quem aumentou.",exp:e});
  if(t===0)return mk(forte,`O CO aumentou pra 2,2 bb. Você está no botão com <b>${S} bb</b>. O que faz?`,0,"<b>All-in.</b> A mão é forte e com esse stack qualquer aumento já compromete quase tudo. Muita gente desiste, e quando paga você está bem.");
  if(t===1)return mk(lixo,`O CO aumentou pra 2,2 bb. Você está no botão com <b>${S} bb</b>. O que faz?`,3,"<b>Desista.</b> Se alguém pagar, essa mão ganha poucas vezes. Guarde o all-in pra uma mão que ainda tenha chance.");
  if(t===2)return mk(ax,`O botão aumenta quase toda mão e aumentou de novo pra 2,2 bb. Você está no small blind com <b>${S} bb</b>. O que faz?`,0,"<b>All-in.</b> Ele aumenta com muita mão fraca e vai desistir bastante. O seu Ás ainda atrapalha as mãos boas dele.");
  if(t===3)return mk(ax,`O primeiro a falar é um jogador que quase nunca aumenta, e hoje aumentou pra 2,2 bb. Você está no CO com <b>${S} bb</b>. O que faz?`,3,"<b>Desista.</b> Ele só aumenta com mão muito boa, então não vai desistir. A mesma mão que era all-in contra o botão aqui vai pro lixo.");
  return mk(pickA(["QQ","KK","AA","AKs"]),`O CO aumentou pra 2,2 bb. Você está no botão e os dois têm <b>${D} bb</b>. O que faz?`,2,`<b>Aumente (3-bet).</b> Com ${D} bb, o all-in faz todo mundo fraco desistir e só te paga quem está forte. Um aumento de umas 3 vezes faz o pote crescer.`);
}
function gBBD(){
  const r=pickA([2,2.2,2.5,3]),need=Math.round((r-1)/(1.5+2*r)*100),h=need+pickA([-9,-7,8,12,16]),ok=h>need;
  return mc({prompt:`Alguém foi pra <b>${nb(r)} bb</b> e só falta você, no big blind (tem 1 bb de ante no pote). Contando que vai jogar sem posição, você calcula que ganha umas <b>${h} em 100</b>. Paga?`,opts:yn(ok,"Pago","Desisto"),hint:"Macete do big blind: contra 2 bb precisa de 18 em 100. Contra 2,5 bb, 23. Contra 3 bb, 27.",exp:`Falta pagar ${nb(r-1)} bb pra um pote final de ${nb(1.5+2*r)} bb: precisa de <b>${need} em 100</b>. Você tem ${h}. ${ok?"Pague.":"Desista."}`});
}
function gCobre(){
  let a=ri(5,60),b=ri(5,60);while(Math.abs(a-b)<2)b=ri(5,60);const B=pickA([15,25,30,50,75,100,150]),ok=a>b,t=rnd()<.5;
  return t?mc({prompt:`PKO. Você tem <b>${a} bb</b> e o rival tem <b>${b} bb</b>, com $${B} de bounty. Vocês vão all-in e você ganha. Leva o bounty?`,opts:yn(ok,"Sim","Não"),hint:"Depois da mão, ele ainda tem fichas?",exp:ok?`<b>Sim.</b> Ele só tinha ${b} bb e ficou sem nada. Você recebe $${nb(B/2)} na hora e o resto vai pra sua cabeça.`:`<b>Não.</b> Só ${a} bb estavam em jogo. Ele ainda fica com ${b-a} bb e continua no torneio.`})
  :mc({prompt:`Você tem <b>${a} bb</b> e o rival tem <b>${b} bb</b>. Quantos bb estão de verdade em jogo entre vocês dois?`,opts:numOpts(Math.min(a,b),[Math.max(a,b),a+b,Math.abs(a-b)],x=>x+" bb"),hint:"Ninguém pode perder mais do que tem.",exp:`<b>${Math.min(a,b)} bb</b>, o menor dos dois stacks. Isso se chama stack efetivo. É esse número que você usa pra decidir.`});
}
function gBountyD(){
  const S=pickA([8,9,10,12,14,15,16]),B=pickA([3,4,5,6,7,8]),n0=Math.round((S-1)/(2*S+1)*100),n1=Math.round((S-1)/(2*S+1+B)*100),h=pickA([n1-7,n1-5,Math.round((n0+n1)/2),n0+5]),ok=h>n1;
  return mc({prompt:`PKO. O small blind foi all-in de <b>${S} bb</b>. Você está no big blind, tem mais fichas, e a cabeça dele vale <b>${B} bb</b> pra você. Sua mão ganha umas <b>${h} em 100</b>. Paga?`,opts:yn(ok,"Pago","Desisto"),hint:`Falta pagar ${S-1} bb. Pote final com ante: ${2*S+1} bb. Some os ${B} bb da cabeça dele antes de dividir.`,exp:`Sem bounty precisaria de ${n0} em 100. Com ele: ${S-1} ÷ (${2*S+1} + ${B}) = <b>${n1} em 100</b>. Você tem ${h}. ${ok?h<n0?"<b>Pague</b>: foi o bounty que tornou isso bom.":"<b>Pague</b>: já valia sem bounty.":"<b>Desista</b>: nem com o bounty compensa."}`});
}
gBountyPower=function(){
  const B=pickA([10,15,20,25,30,40,50,60,80,100,120,150,200]),t=ri(0,2);
  if(t===0)return mc({prompt:`Você eliminou um jogador com <b>$${B}</b> de bounty. Quanto cai na sua conta <b>na hora</b>?`,opts:numOpts(B/2,[B,B/4,B*2],x=>"$"+nb(x)),hint:"O bounty é dividido em duas partes iguais.",exp:`Metade: <b>$${nb(B/2)}</b>. A outra metade é somada ao prêmio pela sua cabeça.`});
  if(t===1){const M=pickA([25,50,75,100].filter(x=>x!==B));return mc({prompt:`A sua cabeça vale <b>$${M}</b>. Você elimina alguém que vale <b>$${B}</b>. Quanto passa a valer a <b>sua</b> cabeça?`,opts:numOpts(M+B/2,[M+B,M,B/2,M+B/4],x=>"$"+nb(x)),hint:"Só metade do bounty dele vai pra sua cabeça.",exp:`$${M} + metade de $${B} = <b>$${nb(M+B/2)}</b>. Quanto mais você elimina, mais gente quer te pegar.`})}
  const X=pickA([40,50,60,80,100,120,200]);return mc({prompt:`Começo de um PKO, todos com o stack inicial de <b>${X} bb</b>. A parte do bounty que você recebe na hora vale mais ou menos quantos bb?`,opts:numOpts(X/4,[X/2,X/10,X],x=>nb(x)+" bb"),hint:"Macete: no começo, vale um quarto do stack inicial.",exp:`Metade da entrada vira bounty, e você recebe metade dele na hora: um quarto da entrada. Então vale um quarto do stack: <b>${nb(X/4)} bb</b>.`});
};
function gFlopDe(){
  for(let t=0;t<3000;t++){const f=deal(3),v=f.map(c=>VAL(c[0])).sort((a,b)=>b-a),n=new Set(f.map(c=>c[1][0])).size,sp=v[0]-v[2];
    if(new Set(v).size<3)continue;const alto=v[0]>=13&&v[1]<=11&&v[2]<=6&&sp>=7&&n===3,baixo=v[0]<=9&&v[2]>=4&&sp<=4&&n<=2;if(!alto&&!baixo||n===1)continue;if(rnd()<.45&&alto)continue;
    const q=ri(0,1);
    return q?mc({prompt:"Você aumentou do botão e só o big blind pagou. Esse flop ajuda mais quem?",groups:[["Flop",f]],opts:yn(alto,"Você, que aumentou","Ele, que pagou no big blind"),hint:"Quem aumentou tem mais ases e reis. Quem pagou tem mais cartas médias e seguidas.",exp:alto?`<b>Você.</b> Tem ${VN(v[0])} e nenhuma sequência fácil. Aposta pequena funciona bem aqui.`:"<b>Ele.</b> Cartas baixas e seguidas combinam com o que o big blind paga. Aposte menos vezes e só com motivo."})
    :mc({prompt:"Você aumentou do botão, só o big blind pagou e ele passou a vez. Você <b>não acertou nada</b> nesse flop. Qual o melhor plano?",groups:[["Flop",f]],opts:shuffle([{t:"Apostar um terço do pote",c:alto},{t:"Passar a vez",c:baixo},{t:"Ir all-in",c:false}]),hint:"Primeiro veja de quem é o flop. Alto e separado é seu. Baixo e junto é dele.",exp:alto?`<b>Aposte pequeno.</b> Ele raramente acertou um flop com ${VN(v[0])} e cartas separadas. Basta desistir 1 em cada 4 vezes.`:"<b>Passe a vez.</b> Ele acerta muito esse flop e não vai desistir fácil. Veja a próxima carta de graça."})}
  return gFlopDe();
}
function gRiv(){
  const tipo=ri(0,2);let h,b,e;
  for(let i=0;i<20000;i++){const d=deal(7);h=d.slice(0,2);b=d.slice(2);const bv=b.map(c=>VAL(c[0])).sort((x,y)=>y-x),hv=h.map(c=>VAL(c[0]));
    if(new Set(bv).size<5||SUITS.some(s=>b.filter(c=>c[1]===s).length>2))continue;let lig=false;for(let k=0;k<3;k++)if(bv[k]-bv[k+2]<=4)lig=true;if(lig||bv.includes(14)&&bv.filter(x=>x<=5).length>=2)continue;e=ev(d);
    if(tipo===0&&(e[0]===3&&hv[0]===hv[1]&&bv.indexOf(e[1])<=2||e[0]===2&&e[1]===bv[0]&&hv[0]!==hv[1]))break;
    if(tipo===1&&e[0]===1&&hv[0]!==hv[1]&&(e[1]===bv[1]||e[1]===bv[2]))break;
    if(tipo===2&&e[0]===0&&Math.max(...hv)<12)break}
  const paga=rnd()<.5,riv=tipo===1?"joga normal, nem solto nem medroso":paga?"paga quase tudo":"desiste muito",O=["Apostar alto","Passar a vez"],c=tipo===0?0:tipo===1?1:paga?1:0,J=descH(e);
  const E=tipo===0?(paga?`Você tem ${J}, muito forte, e ele paga quase tudo. <b>Aposte alto</b> e receba.`:`Você tem ${J}. Mesmo contra quem desiste muito, <b>aposte</b>: passando a vez você não ganha mais nada.`):tipo===1?`Você tem ${J}, uma mão média. Se apostar alto, as mãos piores desistem e as melhores pagam. <b>Passe a vez</b> e mostre as cartas barato.`:paga?"Você não tem nada e ele não desiste. Blefar aqui é dar fichas de presente. <b>Passe a vez.</b>":"Você não tem nada e perde se mostrar. Como ele desiste muito, <b>o blefe</b> é a única forma de ganhar.";
  return mc({prompt:`Última carta. Você fala por último, ele passou a vez, e ele é do tipo que <b>${riv}</b>. O que faz?`,groups:[["Sua mão",h],["Mesa",b]],opts:O.map((t,i)=>({t,c:i===c})),hint:"Descubra se sua mão é forte, média ou nada. Forte: aposte. Média: passe a vez. Nada: só blefe se ele souber desistir.",exp:E});
}
function gBanca(){
  const bi=pickA([1,2,3,5,10,20,50]),t=ri(0,2);
  if(t===0){const o=[bi*20,bi*50,bi*200];return mc({prompt:`Você quer jogar torneios de <b>$${bi}</b> com segurança. Quanto precisa ter separado, no mínimo?`,opts:numOpts(bi*100,o,x=>"$"+x.toLocaleString("pt-BR")),hint:"São 100 entradas.",exp:`$${bi} × 100 = <b>$${(bi*100).toLocaleString("pt-BR")}</b>. Com isso você aguenta uma fase ruim sem quebrar.`})}
  if(t===1){const M=pickA([100,200,300,500,1000,2000]);return mc({prompt:`Você separou <b>$${M.toLocaleString("pt-BR")}</b> só pro poker. Qual entrada combina com isso?`,opts:numOpts(M/100,[M/20,M/10,M/4],x=>"$"+x),hint:"Divida por 100.",exp:`$${M.toLocaleString("pt-BR")} ÷ 100 = <b>$${M/100}</b> por torneio.`})}
  const n=pickA([20,30,60,80,110,150,200]),ok=n>=100;return mc({prompt:`Você tem <b>$${(n*bi).toLocaleString("pt-BR")}</b> separados e quer jogar um torneio de <b>$${bi}</b> todo dia. Está seguro?`,opts:yn(ok,"Sim, tem entradas suficientes","Não, é pouca reserva pra esse valor"),hint:"Quantas entradas cabem nesse dinheiro?",exp:`São ${n} entradas. ${ok?"Passa de 100: <b>tudo certo</b>.":"Fica abaixo de 100: <b>jogue um valor menor</b>."}`});
}
