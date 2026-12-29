/* ---------- motor v3: curso em níveis ---------- */
function gConcept(cat,run){
  const BANK=isS()?BANKS:window.BANK_FULL;const key="pool_"+(Array.isArray(cat)?cat.join("+"):cat);
  if(!run[key]){const src=cat==="all"?Object.values(BANK).flat():Array.isArray(cat)?cat.flatMap(c=>BANK[c]):BANK[cat];run[key]=shuffle(src);run[key+"_i"]=0}
  const q=run[key][run[key+"_i"]++%run[key].length];
  return{kind:"mc",prompt:q.q,opts:shuffle(q.o.map((t,i)=>({t,c:i===0}))),exp:q.e};
}
const mixG=gs=>run=>{if(!run.order||run.order.length!==10){const o=[];for(let i=0;i<10;i++)o.push(i%gs.length);run.order=shuffle(o)}return gs[run.order[run.i%10]](run)};
const C=cat=>run=>gConcept(cat,run);
const S_=(table,t,i,lo,hi,j)=>({table,t,i,lo,hi,j});
const spotGen=specs=>()=>genSpot(specs);
const hu=(t,lo,hi)=>S_("hu",t,0,lo,hi,t==="call"?1:undefined);
const nineP=(i,lo,hi)=>S_("nine","push",i,lo,hi);
const nineC=(j,i,lo,hi)=>S_("nine","call",i,lo,hi,j);
const sixP=(i,lo,hi)=>S_("six","push",i,lo,hi);
const sixC=(j,i,lo,hi)=>S_("six","call",i,lo,hi,j);
const LV=(id,name,gen,o={})=>({id,name,gen,n:10,hearts:3,...o});
const ALLPOS9=[0,1,2,3,4,5,6,7];

const WORLDS=[
 {id:"w0",name:"Mundo 0: Comece aqui",desc:"A base que muita gente pula: quem ganha, a ordem da mesa, contar em bb e que mãos jogar.",color:"#c9962b",levels:[
  LV("z1","Quem ganha de quem",null),
  LV("z2","As cadeiras da mesa",null),
  LV("z3","Contar em bb e o semáforo",null),
  LV("z4","Que mãos jogar",null),
  LV("z5","4 perguntas em toda mão",null),
  LV("zb","Chefe: a Base",null,{boss:true})]},
 {id:"w1",name:"Mundo 1: Matemática do poker",desc:"Quem está na frente, quando pagar, quando blefar. Contas curtas, com macete.",color:"#1f7a52",levels:[
  LV("w1l2","Quem está na frente? (equity)",gEq),
  LV("w1l3","Vale a pena pagar? (pot odds)",mixG([gPot,gEV])),
  LV("w1l4","Cartas que te salvam (outs)",gOuts),
  LV("w1l5","Quando blefar",mixG([gFE,gMDF])),
  LV("w1l1","Que mão ele tem? (combos)",gCombo),
  LV("w1b","Chefe: a Calculadora Humana",mixG([gCombo,gEq,gPot,gEV,gOuts,gFE,gMDF]),{boss:true})]},
 {id:"w2",name:"Mundo 2: Torneio e pré-flop",desc:"Fases do torneio, M, abertura por posição, defesa do BB, 3-bet e reshove.",color:"#3d7f8f",levels:[
  LV("w2l1","Como um torneio funciona",mixG([gM,C("estrutura")])),
  LV("w2l2","Abrir o pote por posição",C("rfi")),
  LV("w2l3","Defesa do big blind",mixG([gBBdef,C("bbdef")])),
  LV("w2l4","3-bet, 4-bet e reshove",mixG([gReshove,C("b3")])),
  LV("w2b","Chefe: o Ladrão de Blinds",mixG([gM,gBBdef,gReshove,C(["estrutura","rfi","bbdef","b3"])]),{boss:true})]},
 {id:"w3",name:"Mundo 3: Poucas fichas, dois jogadores",desc:"Só você e mais um, com poucas fichas: all-in ou desistir.",color:"#2a6fb0",levels:[
  LV("w3l1","Small blind: all-in com 3 a 8 bb",spotGen([hu("push",3,8)])),
  LV("w3l2","Big blind: pagar com 3 a 8 bb",spotGen([hu("call",3,8)])),
  LV("w3l3","9 a 15 bb: empurrar e pagar",spotGen([hu("push",9,15),hu("call",9,15)])),
  LV("w3l4","16 a 25 bb: até onde vai",spotGen([hu("push",16,25),hu("call",16,25)])),
  LV("w3b","Chefe: o Shover",spotGen([hu("push",3,25),hu("call",3,25)]),{boss:true})]},
 {id:"w4",name:"Mundo 4: Poucas fichas, mesa cheia",desc:"Quando ir all-in e quando pagar em mesa de 9 e de 6.",color:"#7a4fb5",levels:[
  LV("w4l1","Botão e CO",spotGen([nineP(6,5,14),nineP(5,5,14)])),
  LV("w4l2","Posições iniciais",spotGen([nineP([0,1,2,3],6,14)])),
  LV("w4l3","SB contra BB",spotGen([nineP(7,4,14)])),
  LV("w4l4","Big blind contra all-in",spotGen([nineC(8,ALLPOS9,6,14)])),
  LV("w4l5","6-max",spotGen([sixP([0,1,2,3],5,14),sixC(5,[0,1,2,3],5,14)])),
  LV("w4b","Chefe: a Mesa de 9",spotGen([nineP(ALLPOS9,4,15),nineC(8,ALLPOS9,4,15),sixP([0,1,2,3],4,15),sixC(5,[0,1,2,3],4,15)]),{boss:true})]},
 {id:"w5",name:"Mundo 5: Perto do prêmio (ICM)",desc:"Fichas não são dinheiro: bolha, mesa final e satélite.",color:"#c9722b",levels:[
  LV("w5l1","O que é ICM",gIcmVal),
  LV("w5l2","A bolha",()=>gIcm("bubble")),
  LV("w5l3","Mesa final",mixG([()=>gIcm("ft"),C("ft")])),
  LV("w5l4","Satélite",()=>gIcm("sat")),
  LV("w5b","Chefe: a Bolha",mixG([()=>gIcm("bubble"),()=>gIcm("ft"),()=>gIcm("sat"),gIcmVal]),{boss:true})]},
 {id:"w6",name:"Mundo 6: PKO e bounties",desc:"Torneio que paga por eliminar gente: quanto vale e quando arriscar.",color:"#a0457a",levels:[
  LV("w6l1","Como funciona o PKO",mixG([gBountyPower,C("pko")])),
  LV("w6l2","Pagando com bounty",gBountyCall),
  LV("w6l3","Ajustes de estratégia no PKO",mixG([C("pko"),gBountyCall])),
  LV("w6b","Chefe: o Caçador de Bounties",mixG([gBountyPower,gBountyCall,C("pko")]),{boss:true})]},
 {id:"w7",name:"Mundo 7: Pós-flop",desc:"O que fazer quando as cartas abrem: apostar, pagar ou sair.",color:"#b3261e",levels:[
  LV("w7l1","Até onde ir com um par",mixG([gSPR,C("post")])),
  LV("w7l2","Apostar no flop",C("cbet")),
  LV("w7l3","Ele apostou. E agora?",mixG([gMDF,gPot,gOuts,gFE])),
  LV("w7l4","A última carta (river)",C("river")),
  LV("w7b","Chefe: o Estrategista",mixG([gSPR,gMDF,C(["post","cbet","river"])]),{boss:true})]},
 {id:"w8",name:"Mundo 8: Mente e carreira",desc:"Variância, bankroll, tilt e a rotina de estudo dos profissionais.",color:"#5b6b2a",levels:[
  LV("w8l1","Variância, bankroll e tilt",C("mind")),
  LV("w8l2","Como os pros estudam",C("estudo")),
  LV("w8b","Chefe: o Profissional",C(["mind","estudo","pos"]),{boss:true})]},
 {id:"w9",name:"Final: o Torneio",desc:"Tudo junto, sem dicas.",color:"#c9962b",levels:[
  LV("fin","O Torneio Final",mixG([spotGen([hu("push",3,20),hu("call",3,20)]),spotGen([nineP(ALLPOS9,4,15),nineC(8,ALLPOS9,4,15)]),()=>gIcm("bubble"),()=>gIcm("ft"),gBountyCall,gReshove,gBBdef,C("all"),gPot,gEq]),{boss:true})]}
];
/* modo simples: cada fase mistura tipos de pergunta diferentes (v5) */
const hP=(a,b)=>[hu("push",a,b)],hC=(a,b)=>[hu("call",a,b)],T0=["all-in","fold","call","check","raise","blind","ante","stack","flop","turn","river","kicker","suited","offsuit","pote","showdown"],T1=["range","equity","outs","draw","pot odds","blefe","semi-blefe","fold equity","combos","blocker","valor","c-bet"],T2=["leak","tilt","variância","bankroll","buy-in","GTO","ROI","bolha","satélite","bounty"];
const sp3=(a,...r)=>mixG([spotGen(a),gPickS(a),spotGen(a),...r]);
const P9=[nineP(6,5,14),nineP(5,5,14)],E9=[nineP([0,1,2,3],6,14)],S9=[nineP(7,4,14)],C9=[nineC(8,ALLPOS9,6,14)],M6=[sixP([0,1,2,3],5,14),sixC(5,[0,1,2,3],5,14)];
const ic=k=>()=>gIcm(k);
const SGEN={z1:mixG([gQuem,gNome,gQuem,gTermo(T0)]),z2:mixG([gPosQ,gStart,gPosQ,gTermo(T0)]),z3:mixG([gBBc,gSem,gCobre]),z4:mixG([gStart,gStart,gEqMaior,gStart]),z5:mixG([gStart,gSem,gBBc,gAzar,gTermo(T0)]),zb:mixG([gQuem,gPosQ,gBBc,gSem,gStart,gNome,gTermo(T0)]),
w1l1:mixG([gCombo,gCombo,gEqMaior,gTermo(T1)]),w1l2:mixG([gEq,gEqMaior,gAzar]),w1l3:mixG([gPotD,gPot,gPotD,gEV]),w1l4:mixG([gOutsC,gOutsC,gPotD]),w1l5:mixG([gFED,gFED,gFE,gTermo(T1),gOutsC]),w1b:mixG([gCombo,gEq,gPotD,gOutsC,gFED,gAzar,gEqMaior,gPot]),
w2l1:mixG([gBBc,gSem,C("estrutura")]),w2l2:mixG([gStart,gStart,C("rfi")]),w2l3:mixG([gBBD,gRes,C("bbdef"),gBBdef]),w2l4:mixG([gRes,gRes,C("b3"),gStart]),w2b:mixG([gSem,gStart,gRes,gBBD,C(["estrutura","rfi","bbdef","b3"])]),
w3l1:sp3(hP(3,8),gEqMaior),w3l2:sp3(hC(3,8),gPreco),w3l3:mixG([spotGen(hP(9,15)),gPickS(hC(9,15)),spotGen(hC(9,15)),gPickS(hP(9,15)),gPreco]),w3l4:mixG([spotGen(hP(16,25)),gPickS(hC(16,25)),spotGen(hC(16,25)),gPickS(hP(16,25))]),w3b:mixG([spotGen(hP(3,25)),spotGen(hC(3,25)),gPickS([...hP(3,25),...hC(3,25)]),gPreco]),
w4l1:sp3(P9,gPosQ),w4l2:sp3(E9,gPosQ),w4l3:sp3(S9,gSem),w4l4:sp3(C9,gPreco),w4l5:sp3(M6),w4b:mixG([spotGen([...P9,...E9,...S9]),gPickS([...C9,...M6]),spotGen([...C9,...M6]),gPickS([...P9,...E9,...S9])]),
w5l1:mixG([gIcmVal,gIcmVal,C("ft"),gCobre]),w5l2:mixG([ic("bubble"),ic("bubble"),C("ft")]),w5l3:mixG([ic("ft"),ic("ft"),C("ft")]),w5l4:mixG([ic("sat"),ic("sat"),ic("bubble")]),w5b:mixG([ic("bubble"),ic("ft"),ic("sat"),gIcmVal]),
w6l1:mixG([gBountyPower,gCobre,C("pko"),gBountyPower]),w6l2:mixG([gBountyD,gCobre,gBountyD,gBountyCall]),w6l3:mixG([C("pko"),gBountyD,gCobre]),w6b:mixG([gBountyPower,gBountyD,C("pko"),gCobre]),
w7l1:mixG([gSPR,C("post"),gSPR,gCobre]),w7l2:mixG([gFlopDe,C("cbet"),gFlopDe]),w7l3:mixG([gPotD,gOutsC,gPotD,gRiv]),w7l4:mixG([gRiv,C("river"),gRiv]),w7b:mixG([gSPR,gFlopDe,gRiv,gPotD,C(["post","cbet","river"]),gOutsC]),
w8l1:mixG([gBanca,gAzar,C("mind")]),w8l2:mixG([C("estudo"),C("estudo"),gTermo(T2)]),w8b:mixG([gBanca,C(["mind","estudo"]),gAzar,gTermo(T2)]),
fin:mixG([spotGen([...hP(3,20),...hC(3,20)]),gStart,spotGen([...P9,...C9]),ic("bubble"),gRiv,gBountyD,gRes,gFlopDe,gPotD,gOutsC])};
WORLDS.forEach(w=>w.levels.forEach(l=>{const f=l.gen;l.gen=run=>(isS()||!f)?SGEN[l.id](run):f(run)}));
const ALL=WORLDS.flatMap(w=>w.levels.map(l=>({...l,world:w.id,color:w.color,les:LES[l.id]})));
const levelDone=id=>(G.levels[id]||{}).stars>0;
const unlocked=idx=>G.unlock||idx===0||(ALL[idx-1].world!==ALL[idx].world&&ALL[idx].id!=="fin")||levelDone(ALL[idx].id)||levelDone(ALL[idx-1].id);
const totalStars=()=>ALL.reduce((a,l)=>a+((G.levels[l.id]||{}).stars||0),0);
const H=h=>typeof h==="function"?h():h;

/* ---------- estado ---------- */
const KEY2="mesa-final-quest-v2";
let G={xp:0,levels:{},bestStreak:0,badges:{},stats:{total:0,ok:0,loss:0},hands:{},daily:{},unlock:false,read:{},mode:"easy"};
try{
  const s=JSON.parse(localStorage.getItem(KEY2)||"null");
  if(s&&s.levels)G=Object.assign(G,s);
  else{const o=JSON.parse(localStorage.getItem("mesa-final-quest-v1")||"null");if(o&&o.stats){G.xp=o.xp||0;G.bestStreak=o.bestStreak||0;G.stats=o.stats;G.hands=o.hands||{}}}
}catch(e){}
const saveG=()=>{try{localStorage.setItem(KEY2,JSON.stringify(G))}catch(e){}};
const plvl=xp=>1+Math.floor(Math.sqrt(xp/60));
const TITLES=["Fish","Recreativo","Regular","Grinder","Reg","Shark","Crusher","High Roller","Lenda","Solver Humano"];
const titleOf=l=>TITLES[Math.min(l-1,TITLES.length-1)];
function toast(msg){const t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),3200)}

/* ---------- lição em capítulos ---------- */
function chaptersOf(lv){
  const L=(isS()?LESS[lv.id]:lv.les)||lv.les||{chapters:[]};const ch=L.chapters.slice();
  if(L.ex){
    const sp0=L.ex(),sp={...sp0,S:sp0.lo},pool=[];for(let k=0;k<169;k++)pool.push([k,spotDiff(sp,k)]);
    const near=v=>pool.slice().sort((a,b)=>Math.abs(a[1]-v)-Math.abs(b[1]-v))[0][0];
    const picks=[...new Set([near(1.0),near(0.05),near(-0.05),near(-.7)])];
    const act=sp.t==="push"?"shove":"call";
    ch.push({t:"Exemplos resolvidos",h:()=>`<p>${TN[sp.table]}, ${sp.t==="push"?POS[sp.table][sp.i]:POS[sp.table][sp.j]+" contra o shove do "+POS[sp.table][sp.i]}, ${sp.S} bb. ${isS()?"Uma mão boa, duas no limite e uma ruim. Toque em cada uma e tente responder antes de abrir.":"Uma mão claramente boa, duas de fronteira e uma ruim. Abra cada uma e veja a conta completa."}</p>${picks.map(k=>{const d=spotDiff(sp,k);return `<details class="chk"><summary>${isS()?`${hn(k)}: joga ou desiste?`:`${hn(k)}: ${d>0?act:"fold"} (${sg(d)} bb em relação ao fold)`}</summary>${explainSpot(sp,k)}</details>`}).join("")}<p class="lbl" style="margin-top:12px">${isS()?"Todas as mãos: verde joga, cinza desiste":"Range de equilíbrio deste spot"}</p><div id="exgrid" style="max-width:420px"></div>`,after:el=>{const g=el.querySelector("#exgrid");if(g)drawGrid(g,freqArr(sp),-1)}});
  }
  return{ch,refs:L.refs||[]};
}
function lessonView(lv,i,mode){
  const {ch,refs}=chaptersOf(lv),n=ch.length,c=ch[i];
  const tabs=ch.map((x,j)=>`<button class="cp${j===i?" on":""}" data-j="${j}" aria-current="${j===i}">${j+1}. ${esc(x.t)}</button>`).join("");
  const last=i===n-1;
  const refHTML=last&&refs.length?`<div class="refs"><p class="lbl">Para aprofundar</p><ul>${refs.map(r=>`<li><a href="${r.u}" target="_blank" rel="noopener">${esc(r.t)}</a></li>`).join("")}</ul></div>`:"";
  const startBtn=mode==="play"?`<button class="btn go" id="l-start">Começar a prática: ${lv.n} perguntas</button>`:(mode==="read"?`<button class="btn go" id="l-play">Praticar esta fase</button>`:"");
  return `<div class="card lesson"><div class="lhead"><p class="lbl">Lição · ${esc(lv.name)}</p><div class="seg" role="group" aria-label="Tipo de explicação"><button type="button" data-m="easy" aria-pressed="${isS()}">Simples</button><button type="button" data-m="full" aria-pressed="${!isS()}">Detalhada</button></div></div>${isS()&&i===0?`<p class="tip">Toque nas palavras sublinhadas pra ver o que elas querem dizer.</p>`:""}<nav class="cps" aria-label="Capítulos">${tabs}</nav>
    <h2>${esc(c.t)}</h2><div class="lbody">${H(c.h)}</div>${refHTML}
    <div class="lnav"><button class="btn alt" id="l-prev" ${i===0?"disabled":""}>Anterior</button><span class="num" style="color:var(--muted)">${i+1} / ${n}</span>${last?startBtn:`<button class="btn" id="l-next">Próximo capítulo</button>`}</div></div>`;
}
function mountLesson(el,lv,i,mode,onStart){
  const {ch}=chaptersOf(lv);
  el.innerHTML=(mode==="play"?runbar(true):"")+lessonView(lv,i,mode);
  if(ch[i].after)ch[i].after(el);linkTerms(el.querySelector(".lbody"));
  el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{G.mode=b.dataset.m;saveG();if(run&&run.i===0)run.hearts=heartsOf(run.lv);mountLesson(el,lv,0,mode,onStart)});
  const go=j=>{mountLesson(el,lv,j,mode,onStart);el.scrollIntoView({block:"start",behavior:"smooth"})};
  el.querySelectorAll(".cp").forEach(b=>b.onclick=()=>go(+b.dataset.j));
  const p=el.querySelector("#l-prev"),nx=el.querySelector("#l-next");
  if(p)p.onclick=()=>go(i-1);if(nx)nx.onclick=()=>go(i+1);
  if(i===ch.length-1){G.read[lv.id]=1;saveG()}
  const s=el.querySelector("#l-start");if(s)s.onclick=onStart;
  const pl=el.querySelector("#l-play");if(pl)pl.onclick=onStart;
  if(mode==="play")wireLeave();
}
function openOverlay(lv){
  const {ch,refs}=chaptersOf(lv),o=$("ovl");
  o.innerHTML=`<div class="ovl-in" role="dialog" aria-modal="true" aria-label="Lição"><div class="ovl-top"><b>${esc(lv.name)}</b><button class="btn alt" id="ovl-x">Voltar à pergunta</button></div>
    ${ch.map(c=>`<section class="lesson"><h2>${esc(c.t)}</h2><div class="lbody">${H(c.h)}</div></section>`).join("<hr>")}</div>`;
  o.hidden=false;ch.forEach(c=>{if(c.after)c.after(o)});o.querySelectorAll(".lbody").forEach(linkTerms);
  $("ovl-x").onclick=()=>{o.hidden=true};$("ovl-x").focus();
}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("ovl").hidden)$("ovl").hidden=true},true);

/* ---------- HUD e mapa ---------- */
function drawHUD(){
  const l=plvl(G.xp),base=60*(l-1)**2,next=60*l*l,p=Math.min(1,(G.xp-base)/(next-base));
  $("hud").innerHTML=`<div><div class="tt">Nv ${l} · ${titleOf(l)}</div><small>${G.xp} XP</small></div>
    <div class="xpb"><small>${next-G.xp} XP para o nível ${l+1}</small><div class="bar"><i style="width:${p*100}%"></i></div></div>
    <div><div class="num" style="font-size:20px">★ ${totalStars()}<span style="color:var(--muted);font-size:13px"> / ${ALL.length*3}</span></div><small>estrelas</small></div>
    <div><div class="num" style="font-size:20px">${G.bestStreak}</div><small>maior sequência</small></div>`;
}
const starsHTML=n=>`<span class="ns">${[1,2,3].map(i=>i<=n?"★":'<span class="off">★</span>').join("")}</span>`;
function drawMap(){
  const daily=dailyInfo();
  let h=`<div class="card" style="margin-bottom:18px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><div><h2 style="font-size:20px">Como funciona</h2><p style="margin:2px 0 0;color:var(--muted);font-size:14px;max-width:62ch">Cada fase começa com um macete e uma lição com exemplos. A primeira fase de cada mundo já vem aberta. Leia com calma e só então faça as 10 perguntas. Travou? Use a Dica ou “Rever lição”. Não entendeu uma palavra? Toque nela.</p></div></div>
  <div class="card" style="margin-bottom:18px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><div><h2 style="font-size:20px">Desafio do dia</h2><p style="margin:2px 0 0;color:var(--muted);font-size:14px">10 spots iguais para todo mundo hoje. ${daily.done?`Feito: ${daily.stars} estrela(s). Dá para repetir sem bônus.`:"Bônus de 100 XP na primeira vez."}</p></div><button class="btn go" id="b-daily">Jogar</button></div>`;
  const mk=Object.keys(MAC),md=mk[Math.floor(Date.now()/864e5)%mk.length];h+=macBox(["Macete do dia: "+MAC[md].m[0],MAC[md].m[1]]);
  let idx=0;
  for(const w of WORLDS){
    const st=w.levels.reduce((a,l)=>a+((G.levels[l.id]||{}).stars||0),0);
    h+=`<div class="world" style="--wc:${w.color}"><h2>${w.name} <small>${st} / ${w.levels.length*3} ★</small></h2><p class="wd">${w.desc}</p><div class="nodes">`;
    let f=1;
    for(const l of w.levels){
      const ok=unlocked(idx),s=(G.levels[l.id]||{}).stars||0,lab=l.boss?(l.id==="fin"?"FINAL":"CHEFE"):"FASE "+(f++);
      h+=`<button class="node${l.boss?" boss":""}" data-id="${l.id}" ${ok?"":"disabled"}><span class="nn">${lab}${ok?"":" · bloqueada"}</span><span class="nt">${l.name}</span><span class="nr">${(LES[l.id]?chaptersOf(ALL[idx]).ch.length:0)} capítulos · 10 perguntas</span>${starsHTML(s)}</button>`;
      idx++;
    }
    h+=`</div></div>`;
  }
  $("jmap").innerHTML=h;
  $("jmap").querySelectorAll(".node").forEach(b=>b.onclick=()=>startLevel(ALL.find(l=>l.id===b.dataset.id)));
  $("b-daily").onclick=startDaily;
}

/* ---------- desafio diário ---------- */
const todayKey=()=>new Date().toISOString().slice(0,10);
function dailyInfo(){const d=G.daily||{};return{done:d.date===todayKey(),stars:d.stars||0}}
function startDaily(){
  const key=todayKey(),seed=[...key].reduce((a,c)=>a*31+c.charCodeAt(0),7);
  const gens=[spotGen([hu("push",3,20),hu("call",3,20)]),spotGen([nineP(ALLPOS9,4,15),nineC(8,ALLPOS9,4,15)]),()=>gIcm("bubble"),gEq,gPot,gBBdef,gBountyCall,gReshove];
  startLevel({id:"daily",name:"Desafio do dia",n:10,hearts:3,gen:()=>pickA(gens)(),les:null,color:"#c9962b",daily:true,seed});
}

/* ---------- executor ---------- */
let run=null,box=null;
const heartsOf=lv=>isS()?5:lv.hearts;
function startLevel(lv,free){
  document.body.classList.add("jogando");
  run={lv,i:0,hearts:free?Infinity:heartsOf(lv),errs:0,ok:0,xp:0,streak:0,q:null,free:!!free,seeded:false};
  box=free?$("frun"):$("jrun");
  if(free){$("fsetup").style.display="none";$("frun").style.display="block"}
  else{$("jmap").style.display="none";$("jrun").style.display="block"}
  if(lv.seed!==undefined){rnd=mulberry(lv.seed);run.seeded=true}
  if(lv.les&&!free)mountLesson(box,lv,0,"play",()=>nextQ());else nextQ();
  window.scrollTo({top:0});
}
function leave(){
  document.body.classList.remove("jogando");
  if(run&&run.seeded)rnd=Math.random;
  const free=run&&run.free;run=null;$("ovl").hidden=true;
  if(free){$("frun").style.display="none";$("fsetup").style.display="block"}
  else{$("jrun").style.display="none";$("jmap").style.display="block";drawMap()}
  drawHUD();
}
const heartSVG=on=>`<svg viewBox="0 0 24 24" class="${on?"":"off"}" aria-hidden="true"><path d="M12 21s-7.5-4.8-10-9.6C.4 8.2 2.2 4.5 6 4.5c2.2 0 3.7 1.3 4.5 2.4h3C14.3 5.8 15.8 4.5 18 4.5c3.8 0 5.6 3.7 4 6.9-2.5 4.8-10 9.6-10 9.6z"/></svg>`;
function runbar(lessonMode){
  const lv=run.lv;
  const hs=run.free?"":`<div class="hearts" role="img" aria-label="${run.hearts} vidas">${Array.from({length:Math.max(run.hearts,heartsOf(lv))},(_,i)=>heartSVG(i<run.hearts)).join("")}</div>`;
  const prog=run.free||lessonMode?"":`<div class="bar"><i style="width:${run.i/lv.n*100}%"></i></div><span class="num">${Math.min(run.i+1,lv.n)} / ${lv.n}</span>`;
  const rev=!lessonMode&&lv.les?`<button class="btn alt" id="b-rev">Rever lição</button>`:"";
  return `<div class="runbar"><button class="btn alt" id="b-leave">Sair</button><b>${esc(lv.name)}</b>${prog}${rev}${lessonMode?"":hs}<span class="num" style="color:var(--chip)">${run.free?`${run.ok}/${run.i}`:lessonMode?"":"+"+run.xp+" XP"}</span></div>`;
}
function wireLeave(){
  const b=$("b-leave");if(b)b.onclick=()=>{if(run&&run.free&&run.i>0)showEnd();else leave()};
  const r=$("b-rev");if(r)r.onclick=()=>openOverlay(run.lv);
}
/* não repete dentro da rodada e evita as últimas 800 já vistas */
const cS=c=>c[0]+c[1][0];
function sigQ(q){
  const s=q.kind==="spot"?JSON.stringify([q.sp,q.k]):q.kind==="icm"?JSON.stringify([q.key,q.H,q.V,q.k]):[q.prompt,(q.groups||[]).map(g=>g[1].map(c=>g[1].length>2?cS(c):c[0]).sort().join("")).join("/"),(q.cards||[]).map(c=>c.map(x=>x[0]).join("")).join("/"),q.opts.map(o=>o.t).sort().join("|")].join("#");
  let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h}
function novaQ(){
  run.sig=run.sig||new Set();G.rec=G.rec||[];let best=null,bi=1e9;const base=run.i;
  for(let t=0;t<90;t++){
    if(t>=60)run.i=t;const q=run.lv.gen(run);run.i=base;const s=sigQ(q);if(run.sig.has(s))continue;
    const ix=run.seeded?-1:G.rec.lastIndexOf(s);if(ix<0){best=q;break}if(ix<bi){best=q;bi=ix}
  }
  best=best||run.lv.gen(run);const s=sigQ(best);run.sig.add(s);
  if(!run.seeded){G.rec.push(s);if(G.rec.length>800)G.rec=G.rec.slice(-800);saveG()}
  return best;
}
function nextQ(){
  if(run.i>=run.lv.n&&!run.free)return showEnd();
  run.q=novaQ();run.answered=false;
  const q=run.q;
  const body=q.kind==="spot"?renderSpot(q):q.kind==="icm"?renderIcm(q):renderMc(q);
  const hint=q.hint||(q.kind==="spot"?spotHint(q):q.kind==="icm"?icmHint(q):"");
  box.innerHTML=runbar()+body+(hint?`<div id="hbx"><button type="button" class="btn alt" id="b-hint">Dica</button></div>`:"")+`<div id="fbx"></div>`;
  if(hint)$("b-hint").onclick=()=>{$("hbx").innerHTML=`<div class="pro"><p class="lbl">Dica</p><p>${hint}</p></div>`;linkTerms($("hbx"))};
  linkTerms(box.querySelector(".qp"));linkTerms(box.querySelector(".say"));
  wireLeave();wireQ();
}
function renderSpot(q){
  const sp=q.sp,d=DATA[sp.table],nm=POS[sp.table],hero=sp.t==="push"?sp.i:sp.j,pusher=sp.t==="call"?sp.i:-1;
  const E=isS(),pn=x=>E?PNAME[x]:x;
  const act=sp.t==="push"?(E?`All-in (${sp.S} bb)`:`Shove ${sp.S} bb`):`${E?"Pagar":"Call"} ${f1(sp.S-posted(sp.table,sp.j))} bb`;
  const say=E?(sp.t==="push"?`Todos antes de você desistiram. Você está no ${pn(nm[sp.i])} com ${sp.S} bb. O que faz?`:`O ${pn(nm[sp.i])} foi all-in de ${sp.S} bb. Só falta você, no ${pn(nm[sp.j])}. O que faz?`):sp.t==="push"?`Todos foldaram até você no ${nm[sp.i]}.`:`O ${nm[sp.i]} deu all-in. Quem estava no meio foldou. Você é o ${nm[sp.j]}.`;
  return `<div class="table"><div class="meta"><span class="pill">${TN[sp.table]}</span><span class="pill">Blinds <b>0,5 / 1</b></span>${d.a?`<span class="pill">Ante <b>${f1(d.a)}</b></span>`:""}<span class="pill">Stack <b>${sp.S} bb</b></span>${isS()?"":`<span class="pill">M <b>${f1(mOf(sp.table,sp.S))}</b></span>`}</div>
    ${seatsSVG(sp.table,hero,pusher,sp.S)}<div class="cards">${q.cards.map(c=>cardHTML(c)).join("")}</div><div class="say">${say}</div>
    <div class="acts"><button class="a1" id="q-a">${act}</button><button class="a2" id="q-f">${isS()?"Desistir":"Fold"}</button></div></div>`;
}
function renderMc(q){
  return `<div class="card"><p class="qp" style="font-size:17px;margin:0 0 12px">${q.prompt}</p>${q.groups?`<div class="grupos">${q.groups.map(([l,c])=>`<div><span>${l}</span><div class="cards">${c.map(x=>cardHTML(x,true)).join("")}</div></div>`).join("")}</div>`:""}${q.cards?`<div style="display:flex;gap:26px;flex-wrap:wrap;margin-bottom:14px;justify-content:center">${q.cards.map(c=>`<div class="cards">${c.map(x=>cardHTML(x,true)).join("")}</div>`).join('<b style="align-self:center;color:var(--muted)">contra</b>')}</div>`:""}<div class="opts">${q.opts.map((o,i)=>`<button data-i="${i}"><span class="num" style="color:var(--muted);margin-right:8px">${i+1}</span>${o.t}</button>`).join("")}</div></div>`;
}
function renderIcm(q){
  const nm=["Você (BB)","Vilão (SB)",...q.others.map((_,i)=>"Jogador "+"CDEF"[i])],st=[q.H,q.V,...q.others],mx=Math.max(...st);
  return `<div class="table"><div class="meta"><span class="pill">${esc(q.name)}</span><span class="pill">Prêmios <b>${q.pay.map(x=>Math.round(x*10)/10).filter(x=>x>0).join(" / ")}%</b></span></div>
    <div class="plist">${st.map((s,i)=>`<div class="prow ${i===0?"hero":i===1?"vil":""}"><span class="nm">${nm[i]}</span><span class="bx"><i style="width:${s/mx*100}%"></i></span><span class="v">${s} bb</span></div>`).join("")}</div>
    <div class="cards">${q.cards.map(c=>cardHTML(c)).join("")}</div>
    <div class="say">${isS()?`O small blind foi all-in de ${q.E} bb. Os outros desistiram. Ele faz isso com umas ${Math.round(q.vpct)} de cada 100 mãos. Você paga?`:`O vilão dá all-in de ${q.E} bb na SB. Os outros foldaram. Ele empurra o range de Nash heads-up (${f1(q.vpct)}% das mãos).`}</div>
    <div class="acts"><button class="a1" id="q-a">${isS()?"Pagar":"Call"} ${q.E-1} bb</button><button class="a2" id="q-f">${isS()?"Desistir":"Fold"}</button></div></div>`;
}
function wireQ(){
  const q=run.q;
  if(q.kind==="mc")box.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>answerMc(+b.dataset.i));
  else{$("q-a").onclick=()=>answerAct(true);$("q-f").onclick=()=>answerAct(false)}
}
function record(ok,loss,hand){
  G.stats.total++;if(ok)G.stats.ok++;G.stats.loss+=loss;
  if(hand){const h=G.hands[hand]||{n:0,loss:0};h.n++;h.loss+=loss;G.hands[hand]=h}
}
function after(ok,html,loss,hand,gridFn){
  run.answered=true;run.i++;if($("b-hint"))$("hbx").remove();
  if(ok){run.ok++;run.streak++;if(!run.free){const xp=10+Math.min(run.streak,10);run.xp+=xp;G.xp+=xp}G.bestStreak=Math.max(G.bestStreak,run.streak)}
  else{run.streak=0;run.errs++;if(!run.free)run.hearts--}
  record(ok,loss,hand);saveG();
  const dead=!run.free&&run.hearts<=0,last=!run.free&&run.i>=run.lv.n;
  $("fbx").innerHTML=`<div class="fb ${ok?"ok":"no"}"><h3>${ok?"Certo":"Errou"}${ok&&run.streak>=3?` · sequência de ${run.streak}`:""}</h3>${html}${!ok&&isS()&&MAC[run.lv.id]?macBox(MAC[run.lv.id].m):""}<div id="fgrid" style="max-width:420px;margin:10px 0"></div><button class="btn${ok?" go":""}" id="b-next">${dead||last?"Ver resultado":"Continuar"}</button></div>`;
  if(gridFn){const g=$("fgrid");g.insertAdjacentHTML("beforebegin",isS()?`<p style="color:var(--muted);font-size:13px;margin:10px 0 0">Verde: joga. Cinza: desiste. Contorno amarelo: sua mão.</p>`:"");gridFn(g)}linkTerms($("fbx").querySelector(".fb"));
  const nb=$("b-next");nb.focus({preventScroll:true});nb.onclick=()=>{if(dead||last)showEnd();else nextQ()};
  $("fbx").scrollIntoView({block:"nearest",behavior:"smooth"});
}
function answerMc(i){
  if(run.answered)return;const q=run.q,ok=q.opts[i].c;
  box.querySelectorAll(".opts button").forEach((b,x)=>{b.disabled=true;if(q.opts[x].c)b.classList.add("right");else if(x===i)b.classList.add("wrong")});
  after(ok,`<p>${q.exp}</p>`,0,null);
}
function icmHint(q){return `Só pela conta de fichas você precisaria ganhar uns <b>${Math.round(q.needC*100)}%</b>. ${q.key==="sat"?"Num satélite, exija muito mais que isso.":"Perto do prêmio, exija mais: conte uns 5 a 20 pontos extras, conforme as suas fichas e as dos outros."} ${q.H<=q.V?"Se perder, você cai do torneio.":"Se perder, ainda sobram "+(q.H-q.E)+" bb."}`}
function answerAct(act){
  if(run.answered)return;const q=run.q;
  $("q-a").disabled=$("q-f").disabled=true;
  if(q.kind==="spot"){
    const d=spotDiff(q.sp,q.k),loss=act?(d<0?-d:0):(d>0?d:0),ok=loss<=(isS()?0.1:0.05);
    const hand=hn(q.k)+" · "+TN[q.sp.table]+" "+POS[q.sp.table][q.sp.t==="push"?q.sp.i:q.sp.j];
    const best=q.sp.t==="push"?(d>0?"shove":"fold"):(d>0?"call":"fold");
    const fr=freqArr(q.sp)[q.k];
    after(ok,`${isS()?explainSpot(q.sp,q.k):`${ok?"":`<p>O melhor era <b>${best}</b>. Perda de EV: <b class="num">${f2(loss)} bb</b>.</p>`}${explainSpot(q.sp,q.k)}<p>O equilíbrio faz ${q.sp.t==="push"?"shove":"call"} com ${hn(q.k)} em <b>${pct(fr)}</b> das vezes.</p>`}`,loss,hand,el=>drawGrid(el,freqArr(q.sp),q.k));
  }else{
    const best=q.callEV>q.fold,ok=act===best||Math.abs(q.callEV-q.fold)<.1;
    const lossPct=act?(q.fold>q.callEV?q.fold-q.callEV:0):(q.callEV>q.fold?q.callEV-q.fold:0);
    if(isS()){after(ok,`<p><b>${best?"Pagar é melhor aqui.":"Desistir é melhor aqui."}</b></p><table class="brk"><tr><td>Chance de ${hn(q.k)} ganhar</td><td>${Math.round(q.eq*100)}%</td></tr><tr><td>Precisaria, contando só fichas</td><td>${Math.round(q.needC*100)}%</td></tr><tr><td>Precisa <b>de verdade</b>, contando o prêmio</td><td>${Math.round(q.needI*100)}%</td></tr></table>
      <p>${q.key==="sat"?"No satélite todas as vagas valem igual, então ganhar fichas ajuda pouco e cair custa tudo.":`Se cada prêmio fosse uma parte de $100: desistindo, suas fichas valem $${f1(q.fold)}. Se pagar e ganhar, $${f1(q.win)}. Se pagar e perder, $${f1(q.lose)}. Você pode subir $${f1(q.win-q.fold)} ou cair $${f1(q.fold-q.lose)}.`}${Math.abs(q.callEV-q.fold)<.1?" É uma mão de limite: as duas jogadas dão quase no mesmo.":""}</p>`,lossPct,"ICM · "+hn(q.k),null);return}
    after(ok,`<table class="brk"><tr><td>Equity de ${hn(q.k)} contra o range dele</td><td>${Math.round(q.eq*100)}%</td></tr>
      <tr><td>Equity necessária só em fichas (chip EV)</td><td>${Math.round(q.needC*100)}%</td></tr>
      <tr><td>Equity necessária com ICM</td><td>${Math.round(q.needI*100)}%</td></tr>
      <tr><td>Risk premium</td><td>${Math.round((q.needI-q.needC)*100)} pontos</td></tr>
      <tr><td>Valor do fold (% do prêmio)</td><td>${f2(q.fold)}%</td></tr>
      <tr><td>Valor do call (média de ganhar e perder)</td><td>${f2(q.callEV)}%</td></tr></table>
      <p>${best?"Pagar vale mais.":"Foldar vale mais."} Se ganhar você vale ${f2(q.win)}%, se perder ${f2(q.lose)}%, e foldando ${f2(q.fold)}%. Perder dói mais que ganhar, por isso o ICM exige <b>${Math.round(q.needI*100)}%</b> em vez dos ${Math.round(q.needC*100)}% do chip EV.</p>`,lossPct,"ICM · "+hn(q.k),null);
  }
}
function showEnd(){
  const lv=run.lv,free=run.free;
  if(free){
    box.innerHTML=`<div class="card endc"><h2>Treino encerrado</h2><p class="num" style="font-size:20px">${run.ok} acertos em ${run.i}</p><p style="color:var(--muted)">Sem XP no treino livre. As mãos entram no seu perfil.</p><button class="btn go" id="b-ok">Voltar</button></div>`;
    $("b-ok").onclick=leave;return;
  }
  const passed=run.hearts>0&&run.i>=lv.n;
  const stars=passed?(run.errs===0?3:run.errs<=(isS()?2:1)?2:1):0;
  let bonus=0,msg="",newBadges=[];
  const l0=plvl(G.xp);
  if(passed){
    const prev=G.levels[lv.id]||{};
    bonus=50+25*stars;
    if(lv.daily){const dd=dailyInfo();bonus=dd.done?0:100+25*stars;G.daily={date:todayKey(),stars:Math.max(stars,dd.done?dd.stars:0)}}
    else G.levels[lv.id]={stars:Math.max(prev.stars||0,stars),best:Math.max(prev.best||0,run.ok),runs:(prev.runs||0)+1};
    G.xp+=bonus;newBadges=checkBadges();
  }
  saveG();
  const l1=plvl(G.xp);if(l1>l0)msg=`<p><b>Subiu para o nível ${l1}: ${titleOf(l1)}.</b></p>`;
  const idx=ALL.findIndex(l=>l.id===lv.id),nextL=idx>=0&&idx<ALL.length-1?ALL[idx+1]:null;
  box.innerHTML=`<div class="card endc"><div class="stars">${[1,2,3].map(i=>i<=stars?"★":'<span class="off">★</span>').join("")}</div>
    <h2>${passed?(stars===3?"Fase perfeita":"Fase concluída"):"Sem vidas"}</h2>
    <p class="num" style="font-size:18px">${run.ok} acertos · ${run.errs} erro(s) · +${run.xp+bonus} XP</p>${msg}
    ${passed?"":`<p style="color:var(--muted)">Releia a lição, principalmente os capítulos ligados às perguntas que você errou, e tente de novo.</p>`}
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">
      ${passed&&nextL&&!lv.daily?`<button class="btn go" id="e-next">Próxima fase</button>`:""}
      <button class="btn alt" id="e-again">Praticar de novo</button>${lv.les?`<button class="btn alt" id="e-less">Reler a lição</button>`:""}<button class="btn alt" id="e-map">Mapa</button></div></div>`;
  if(run.seeded){rnd=Math.random;run.seeded=false}
  $("e-map").onclick=leave;
  $("e-again").onclick=()=>{run={...run,i:0,hearts:heartsOf(lv),errs:0,ok:0,xp:0,streak:0,order:null,sig:null};Object.keys(run).filter(k=>k.startsWith("pool_")).forEach(k=>delete run[k]);if(lv.seed!==undefined){rnd=mulberry(lv.seed);run.seeded=true}nextQ()};
  if($("e-less"))$("e-less").onclick=()=>startLevel(lv);
  if($("e-next"))$("e-next").onclick=()=>startLevel(nextL);
  newBadges.forEach((b,i)=>setTimeout(()=>toast("Conquista: "+b),i*3300));
  drawHUD();
}

/* ---------- conquistas ---------- */
const BADGES=[
 {id:"read1",n:"Estudante",d:"Leia uma lição até o fim",f:()=>Object.keys(G.read||{}).length>0},
 {id:"read10",n:"Rato de biblioteca",d:"Leia 10 lições até o fim",f:()=>Object.keys(G.read||{}).length>=10},
 {id:"first",n:"Primeira fase",d:"Conclua qualquer fase",f:()=>Object.keys(G.levels).length>0},
 {id:"perfect",n:"Perfeito",d:"3 estrelas em qualquer fase",f:()=>Object.values(G.levels).some(l=>l.stars===3)},
 {id:"s10",n:"Sequência 10",d:"10 acertos seguidos",f:()=>G.bestStreak>=10},
 {id:"s25",n:"Sequência 25",d:"25 acertos seguidos",f:()=>G.bestStreak>=25},
 ...WORLDS.filter(w=>w.id!=="w9").map((w,i)=>({id:"b"+(i+1),n:["Calculadora Humana","Ladrão de Blinds","O Shover","Rei da Mesa","Mestre da Bolha","Caçador de Bounties","Estrategista","Profissional"][i],d:"Vença o chefe do "+w.name.split(":")[0],f:()=>levelDone(w.levels[w.levels.length-1].id)})),
 {id:"champ",n:"Campeão",d:"Vença o Torneio Final",f:()=>levelDone("fin")},
 {id:"s60",n:"60 estrelas",d:"Some 60 estrelas",f:()=>totalStars()>=60},
 {id:"vol",n:"Volume",d:"Responda 300 perguntas",f:()=>G.stats.total>=300}
];
function checkBadges(){const out=[];for(const b of BADGES){if(!G.badges[b.id]&&b.f()){G.badges[b.id]=todayKey();out.push(b.n)}}return out}

/* ---------- curso (leitura livre) ---------- */
function drawCurso(id){
  const el=$("curso");$("guide").style.display=id||isS()?"none":"";
  if(id){
    const lv=ALL.find(l=>l.id===id),idx=ALL.indexOf(lv);
    el.innerHTML=`<p><button class="btn alt" id="c-back">Voltar ao índice</button></p><div id="c-les"></div>`;
    $("c-back").onclick=()=>drawCurso();
    mountLesson($("c-les"),lv,0,unlocked(idx)?"read":"",()=>{document.querySelector('#tabs button[data-tab="jornada"]').click();startLevel(lv)});
    return;
  }
  el.innerHTML=`<div class="card" style="margin-bottom:14px"><h2 style="font-size:22px">Curso completo</h2><p style="margin:6px 0 0;color:var(--muted);font-size:14px;max-width:65ch">Todas as lições, para ler quando quiser, sem precisar liberar a fase. A prática de cada fase continua na Jornada.</p></div>`+
  WORLDS.map(w=>`<div class="world" style="--wc:${w.color}"><h2>${w.name}</h2><p class="wd">${w.desc}</p><div class="nodes">${w.levels.filter(l=>LES[l.id]).map(l=>`<button class="node" data-id="${l.id}"><span class="nn">${G.read&&G.read[l.id]?"LIDA":"LIÇÃO"}</span><span class="nt">${l.name}</span><span class="nr">${chaptersOf(ALL.find(x=>x.id===l.id)).ch.length} capítulos</span></button>`).join("")}</div></div>`).join("");
  const gl=GLOS.slice().sort((a,b)=>a[0].localeCompare(b[0],"pt-BR"));
  el.insertAdjacentHTML("beforeend",`<div class="card" id="dic"><h2 style="font-size:22px">Dicionário</h2><p style="color:var(--muted);font-size:14px;margin:4px 0 10px">Todas as palavras difíceis do app, explicadas em uma linha.</p><input id="dic-q" type="search" placeholder="Buscar palavra" aria-label="Buscar palavra"><dl id="dic-l"></dl></div>`);
  const dl=()=>{const v=$("dic-q").value.toLowerCase();$("dic-l").innerHTML=gl.filter(g=>(g[0]+" "+g[1]+" "+(g[3]||"")).toLowerCase().includes(v)).map(g=>`<div><dt>${esc(g[0])}</dt><dd>${esc(g[1])}${g[2]?` <span>Exemplo: ${esc(g[2])}</span>`:""}</dd></div>`).join("")||"<p>Nenhuma palavra encontrada.</p>"};$("dic-q").oninput=dl;dl();
  el.querySelectorAll(".node").forEach(b=>b.onclick=()=>{drawCurso(b.dataset.id);window.scrollTo({top:0})});
}

/* ---------- treino livre ---------- */
let fc={table:"nine",role:"push",zone:"7-10",hard:true};
function seg(id,cb){const el=$(id);el.querySelectorAll("button").forEach(b=>b.onclick=()=>{el.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));cb(b.dataset.v)})}
seg("f-table",v=>fc.table=v);seg("f-role",v=>fc.role=v);seg("f-zone",v=>fc.zone=v);seg("f-hard",v=>fc.hard=v==="1");
$("f-start").onclick=()=>{
  const t=fc.table,N=DATA[t].N,[lo,hi]=fc.zone.split("-").map(Number),h=Math.min(hi,MAXS[t]);
  const specs=[];
  if(fc.role!=="call")for(let i=0;i<N-1;i++)specs.push(S_(t,"push",i,lo,h));
  if(fc.role!=="push")for(const j of [N-2,N-1].filter(j=>j>0))for(let i=0;i<j;i++)specs.push(S_(t,"call",i,lo,h,j));
  const hard=fc.hard;
  startLevel({id:"free",name:"Treino livre · "+TN[t],n:Infinity,hearts:Infinity,les:null,gen:()=>{const g=genSpot(specs);if(!hard){g.k=weightedHand(k=>spotDiff(g.sp,k),false);g.cards=dealCards(g.k)}return g}},true);
};

/* ---------- laboratório ---------- */
let lb={table:"nine",role:"push",pos:6,vs:0,j:8,S:10,k:66};
function labFill(){
  const t=lb.table,N=DATA[t].N,nm=POS[t],ls=labStacks(t);
  if(!ls.includes(lb.S))lb.S=ls.reduce((a,b)=>Math.abs(b-lb.S)<Math.abs(a-lb.S)?b:a);
  $("l-s").max=ls.length-1;$("l-s").value=ls.indexOf(lb.S);
  const ps=$("l-pos"),vs=$("l-vs");
  if(lb.role==="push"){
    $("l-plbl").textContent="Posição";$("l-vswrap").style.display="none";
    ps.innerHTML=nm.slice(0,N-1).map((n,i)=>`<option value="${i}">${n}</option>`).join("");
    if(lb.pos>N-2)lb.pos=N-2;ps.value=lb.pos;
  }else{
    $("l-plbl").textContent="Você está no";$("l-vswrap").style.display="";
    const js=[N-2,N-1].filter(j=>j>0);ps.innerHTML=js.map(j=>`<option value="${j}">${nm[j]}</option>`).join("");
    if(!js.includes(lb.j))lb.j=N-1;ps.value=lb.j;
    vs.innerHTML=nm.slice(0,lb.j).map((n,i)=>`<option value="${i}">${n}</option>`).join("");
    if(lb.vs>=lb.j)lb.vs=lb.j-1;vs.value=lb.vs;
  }
}
function labSpec(){return lb.role==="push"?{table:lb.table,t:"push",i:lb.pos,S:lb.S}:{table:lb.table,t:"call",i:lb.vs,j:lb.j,S:lb.S}}
function drawLab(){
  labFill();const sp=labSpec(),k=lb.k,t=sp.table,d=DATA[t],st=d.S[sp.S],nm=POS[t];
  if(document.activeElement!==$("l-sn"))$("l-sn").value=sp.S;
  $("l-snote").textContent=(lb.ask&&lb.ask!==sp.S?`Usando ${sp.S} bb, o cálculo mais próximo de ${lb.ask} bb. `:"")+(sp.S>MAXS[t]?"Com stack grande, na mesa real o normal é abrir com um raise pequeno. Aqui as únicas opções são all-in ou fold.":"");
  drawGrid($("g-lab"),freqArr(sp),k,x=>{lb.k=x;drawLab()});
  const fr=freqArr(sp)[k],act=sp.t==="push"?"shove":"call";
  const verdict=fr>=.95?`${act} sempre`:fr<=.05?"fold sempre":`${act} em ${pct(fr)} das vezes`;
  const ls=labStacks(t),pos=ls.map(s=>spotDiff({...sp,S:s},k)>0),mxS=ls[ls.length-1];let trend;
  if(pos.every(x=>x))trend=`${hn(k)} é ${act} em todos os stacks de 3 a ${mxS} bb.`;
  else if(!pos.some(x=>x))trend=`${hn(k)} é fold em todos os stacks de 3 a ${mxS} bb.`;
  else if(pos[0]){const m=pos.indexOf(false);trend=`${hn(k)} é ${act} até ${ls[m-1]} bb e vira fold depois disso.`}
  else trend=`${hn(k)} só é ${act} entre ${ls[pos.indexOf(true)]} e ${ls[pos.lastIndexOf(true)]} bb.`;
  $("l-out").innerHTML=`<div class="verd"><span class="hand">${hn(k)}</span><span class="tag${fr<=.05?" f":""}">${verdict}</span><span class="num" style="color:var(--muted);font-size:14px">${sp.S} bb · ${TN[t]} · ${sp.t==="push"?nm[sp.i]:nm[sp.j]+" vs "+nm[sp.i]}</span></div>
    <div id="l-ex">${explainSpot(sp,k)}</div><p class="lbl" style="margin-top:14px">${isS()?"Quanto rende a mais que desistir, por tamanho de stack (bb)":`EV do ${act} em relação ao fold, por stack (bb)`}</p>${chartSVG(sp,k,ls)}<p style="font-size:14px;margin:4px 0 0">${trend}</p>`;
  let ov="";
  if(sp.t==="push")ov=`<p class="lbl">Shove por posição com ${sp.S} bb</p><div class="plist" style="max-width:none">${nm.slice(0,d.N-1).map((n,i)=>`<div class="prow"><span class="nm">${n}</span><span class="bx"><i style="width:${Math.min(100,st.pp[i])}%;background:var(--act)"></i></span><span class="v">${f1(st.pp[i])}%</span></div>`).join("")}</div>`;
  else ov=`<p class="lbl">Call contra o shove de ${nm[sp.i]}</p><p style="margin:0;font-size:14px">${nm[sp.j]} paga <b class="num">${f1(st.cp[sp.i+","+sp.j])}%</b> das mãos com ${sp.S} bb.</p>`;
  $("l-over").innerHTML=ov;linkTerms($("l-ex"));
}
seg("l-table",v=>{lb.table=v;lb.pos=Math.min(lb.pos,DATA[v].N-2);if(lb.role==="call"){lb.j=DATA[v].N-1;lb.vs=0}drawLab()});
seg("l-role",v=>{lb.role=v;if(v==="call"){lb.j=DATA[lb.table].N-1;lb.vs=Math.min(lb.vs,lb.j-1)}drawLab()});
$("l-pos").onchange=e=>{if(lb.role==="push")lb.pos=+e.target.value;else lb.j=+e.target.value;drawLab()};
$("l-vs").onchange=e=>{lb.vs=+e.target.value;drawLab()};
$("l-s").oninput=e=>{lb.S=labStacks(lb.table)[+e.target.value];lb.ask=0;drawLab()};
$("l-sn").oninput=e=>{const v=Math.round(+e.target.value);if(v>=3&&v<=LABMAX){lb.S=lb.ask=v;drawLab()}};
$("l-sn").onblur=e=>{const v=Math.min(LABMAX,Math.max(3,Math.round(+e.target.value)||lb.S));if(v!==lb.S&&v!==lb.ask)lb.S=lb.ask=v;drawLab()};

/* ---------- perfil ---------- */
let armed=false;
function drawPerfil(){
  const l=plvl(G.xp),acc=G.stats.total?G.stats.ok/G.stats.total:0;
  const wp=WORLDS.map(w=>{const s=w.levels.reduce((a,x)=>a+((G.levels[x.id]||{}).stars||0),0),m=w.levels.length*3;return `<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:14px"><span>${w.name}</span><span class="num">${s} / ${m} ★</span></div><div class="bar"><i style="width:${s/m*100}%;background:${w.color}"></i></div></div>`}).join("");
  const worst=Object.entries(G.hands).sort((a,b)=>b[1].loss-a[1].loss).slice(0,8);
  $("pf").innerHTML=`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:14px">
    <div class="card"><p class="lbl">Nível</p><div class="big num">${l}</div><p style="margin:4px 0 0;font-size:14px">${titleOf(l)}</p></div>
    <div class="card"><p class="lbl">Lições lidas</p><div class="big num">${Object.keys(G.read||{}).length}<span style="font-size:18px;color:var(--muted)"> / ${Object.keys(LES).length}</span></div></div>
    <div class="card"><p class="lbl">Perguntas</p><div class="big num">${G.stats.total}</div></div>
    <div class="card"><p class="lbl">Acerto</p><div class="big num">${G.stats.total?Math.round(acc*100)+"%":"–"}</div></div></div>
  <div class="cols"><div class="card"><p class="lbl">Progresso por mundo</p>${wp}</div>
  <div class="card"><p class="lbl">Spots que mais custaram EV</p>${worst.length?`<table class="t">${worst.map(([n,v])=>`<tr><td>${esc(n)}</td><td class="num">${v.n}x</td><td class="num">−${f2(v.loss)}</td></tr>`).join("")}</table>`:`<p style="margin:0;color:var(--muted);font-size:14px">Jogue algumas fases para ver onde você perde mais.</p>`}</div></div>
  <div class="card" style="margin-top:14px"><p class="lbl">Conquistas (${BADGES.filter(b=>G.badges[b.id]).length} / ${BADGES.length})</p><div class="badges">${BADGES.map(b=>`<div class="badge${G.badges[b.id]?"":" off"}"><b>${b.n}</b><span>${b.d}</span></div>`).join("")}</div></div>
  <div class="card" style="margin-top:14px"><p class="lbl">Explicações</p><div class="seg" id="p-mode"><button data-v="easy" aria-pressed="${isS()}">Simples (5 vidas)</button><button data-v="full" aria-pressed="${!isS()}">Detalhada (3 vidas)</button></div></div>
  <div class="card" style="margin-top:14px"><p class="lbl">Levar o progresso pra outro aparelho</p><p style="font-size:14px;margin:0 0 8px">Copie o código aqui e cole no app do outro aparelho.</p><textarea id="p-code" rows="3" aria-label="Código de progresso" spellcheck="false"></textarea><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center"><button class="btn alt" id="p-exp">Gerar código</button><button class="btn alt" id="p-imp">Usar o código colado</button><span id="p-cmsg" role="status" style="font-size:13px;color:var(--muted)"></span></div></div>
  <div class="card" id="p-off" style="margin-top:14px" hidden></div>
  <div class="card" style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;align-items:center"><label style="display:flex;gap:8px;align-items:center;font-size:14px"><input type="checkbox" id="p-unlock" ${G.unlock?"checked":""}> Liberar todas as fases</label>
    <button class="btn alt" id="p-reset">Zerar tudo</button><span id="p-msg" style="font-size:13px;color:var(--muted)">O progresso fica salvo neste navegador.</span></div>`;
  seg("p-mode",v=>{G.mode=v;saveG()});
  $("p-exp").onclick=async()=>{const c=btoa(unescape(encodeURIComponent(JSON.stringify(G))));$("p-code").value=c;$("p-code").select();let ok=false;try{await navigator.clipboard.writeText(c);ok=true}catch(e){}$("p-cmsg").textContent=ok?"Código copiado.":"Código gerado. Selecione e copie."};
  $("p-imp").onclick=()=>{try{const s=JSON.parse(decodeURIComponent(escape(atob($("p-code").value.trim()))));if(!s||typeof s.xp!=="number"||typeof s.levels!=="object"||!s.levels||!s.stats)throw 0;G=Object.assign({xp:0,levels:{},bestStreak:0,badges:{},stats:{total:0,ok:0,loss:0},hands:{},daily:{},unlock:false,read:{},mode:"easy"},s);saveG();drawPerfil();drawHUD();$("p-cmsg").textContent="Progresso carregado."}catch(e){$("p-cmsg").textContent="Esse código não funcionou. Copie ele inteiro e tente de novo."}};
  if(window.offlineInfo)window.offlineInfo($("p-off"));
  $("p-unlock").onchange=e=>{G.unlock=e.target.checked;saveG()};
  $("p-reset").onclick=()=>{
    if(!armed){armed=true;$("p-msg").textContent="Clique de novo para apagar tudo.";setTimeout(()=>{armed=false;if($("p-msg"))$("p-msg").textContent="O progresso fica salvo neste navegador."},4000);return}
    G={xp:0,levels:{},bestStreak:0,badges:{},stats:{total:0,ok:0,loss:0},hands:{},daily:{},unlock:false,read:{},mode:G.mode};saveG();armed=false;drawPerfil();drawHUD();
  };
}

/* ---------- navegação ---------- */
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("#tabs button").forEach(x=>x.setAttribute("aria-selected",x===b));
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id==="v-"+b.dataset.tab));
  if(b.dataset.tab==="lab")drawLab();
  if(b.dataset.tab==="perfil")drawPerfil();
  if(b.dataset.tab==="macs")drawMac();
  if(b.dataset.tab==="guia")drawCurso();
  if(b.dataset.tab==="jornada"&&!run)drawMap();
});
document.addEventListener("keydown",e=>{
  if(!run||!$("ovl").hidden||e.target.tagName==="INPUT"||e.target.tagName==="SELECT")return;
  const nb=$("b-next");
  if((e.key==="Enter"||e.key===" ")&&nb&&run.answered){e.preventDefault();nb.click();return}
  if(run.answered||!run.q)return;
  if(run.q.kind==="mc"){const i="1234".indexOf(e.key);if(i>=0&&run.q.opts[i])answerMc(i)}
  else if(e.key==="a"||e.key==="s")answerAct(true);else if(e.key==="f"||e.key==="d")answerAct(false);
});
drawHUD();drawMap();
