/* ---------- instalação e uso sem internet ---------- */
let offReady=false,instEv=null;
const paintOff=()=>{const e=document.getElementById("p-off");if(e)window.offlineInfo(e)};
window.offlineInfo=el=>{
  el.hidden=false;
  const web=location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1";
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),inst=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  el.innerHTML=`<p class="lbl">Usar sem internet</p><p style="font-size:14px;margin:0">${offReady?"<b>Pronto.</b> O app está salvo neste aparelho e abre sem internet.":web?"Salvando o app neste aparelho. Deixe a página aberta por alguns segundos com internet.":"Você abriu o arquivo direto do aparelho, então ele já funciona sem internet."}</p>${web&&!inst?`<p style="font-size:14px;margin:8px 0 0">${ios?"Pra instalar no iPhone: abra no Safari, toque em Compartilhar e em “Adicionar à Tela de Início”.":instEv?"":"Pra instalar: abra o menu do navegador e escolha “Instalar app” ou “Adicionar à tela inicial”."}</p>`:""}${instEv?`<button class="btn go" id="p-inst" style="margin-top:8px">Instalar o app</button>`:""}`;
  const b=document.getElementById("p-inst");if(b)b.onclick=async()=>{const ev=instEv;instEv=null;await ev.prompt();paintOff()};
};
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();instEv=e;paintOff()});
if("serviceWorker"in navigator&&location.protocol.startsWith("http")){
  const had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{offReady=true;paintOff();if(!had)toast("App salvo. Já dá pra usar sem internet.")}).catch(()=>{});
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had)toast("Versão nova baixada. Ela aparece na próxima vez que abrir.")});
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
}
