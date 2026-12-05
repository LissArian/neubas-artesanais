const DEF=[{"pid": 1, "cat": "Cookies", "nome": "Cookie clássico de gotas", "descr": "Crocante por fora, macio no meio, com gotas de chocolate meio amargo.", "preco": 14, "img": "https://images.pexels.com/photos/5379483/pexels-photo-5379483.jpeg", "video": "", "tag": "Mais pedido", "ativo": true}, {"pid": 2, "cat": "Cookies", "nome": "Cookie de doce de leite", "descr": "Massa amanteigada com recheio cremoso do nosso doce de leite.", "preco": 16, "img": "https://images.pexels.com/photos/11844874/pexels-photo-11844874.jpeg", "video": "", "tag": "", "ativo": true}, {"pid": 3, "cat": "Cookies", "nome": "Cookie de café com nibs", "descr": "Para quem gosta de torradinho: café, nibs de cacau e flor de sal.", "preco": 15, "img": "https://images.pexels.com/photos/15901842/pexels-photo-15901842.jpeg", "video": "", "tag": "", "ativo": true}, {"pid": 4, "cat": "Cookies", "nome": "Caixa 6 cookies sortidos", "descr": "Seleção da fornada em caixa presente, com laço de fita.", "preco": 78, "img": "https://images.pexels.com/photos/17517618/pexels-photo-17517618.jpeg", "video": "", "tag": "Presente", "ativo": true}, {"pid": 13, "cat": "Cookies", "nome": "Biscoitos amanteigados", "descr": "Biscoitinhos de manteiga, soltinhos e dourados, no formato de rosquinha.", "preco": 18, "img": "img/biscoitos-amanteigados.jpg", "video": "", "tag": "", "ativo": true}, {"pid": 5, "cat": "Bolos & Bakes", "nome": "Pão de mel recheado", "descr": "Massa de mel e especiarias, doce de leite e cobertura de chocolate.", "preco": 12, "img": "https://images.pexels.com/photos/9501707/pexels-photo-9501707.jpeg", "video": "", "tag": "Clássico", "ativo": true}, {"pid": 6, "cat": "Bolos & Bakes", "nome": "Bolo de fubá com goiabada", "descr": "Fatia generosa, fofinha, com cubinhos de goiabada derretida.", "preco": 11, "img": "https://images.pexels.com/photos/28729037/pexels-photo-28729037.jpeg", "video": "", "tag": "", "ativo": true}, {"pid": 8, "cat": "Bolos & Bakes", "nome": "Madeleines de mel (4 un.)", "descr": "Conchinhas douradas e amanteigadas, saem do forno todo dia.", "preco": 22, "img": "https://images.pexels.com/photos/34982344/pexels-photo-34982344.jpeg", "video": "", "tag": "", "ativo": true}, {"pid": 14, "cat": "Bolos & Bakes", "nome": "Broa fitness", "descr": "Broinha mais leve, assada em saquinho individual com laço e cartão.", "preco": 16, "img": "img/broa-fitness.jpg", "video": "", "tag": "Fitness", "ativo": true}, {"pid": 15, "cat": "Bolos & Bakes", "nome": "Broa tradicional", "descr": "Broinhas douradas e macias, com um toque de limão.", "preco": 14, "img": "img/broa-tradicional.png", "video": "", "tag": "", "ativo": true}, {"pid": 9, "cat": "Patisserie", "nome": "Tortelete de morango", "descr": "Massa sablée, creme de baunilha e morangos frescos.", "preco": 18, "img": "https://images.pexels.com/photos/32590854/pexels-photo-32590854.jpeg", "video": "", "tag": "Da estação", "ativo": true}, {"pid": 10, "cat": "Patisserie", "nome": "Trio de torteletes", "descr": "Três torteletes de frutas para dividir (ou não).", "preco": 49, "img": "https://images.pexels.com/photos/32590853/pexels-photo-32590853.jpeg", "video": "", "tag": "", "ativo": true}, {"pid": 11, "cat": "Patisserie", "nome": "Brigadeiros gourmet (6 un.)", "descr": "Chocolate belga, finalizados à mão, em forminhas de papel.", "preco": 36, "img": "https://images.pexels.com/photos/17489051/pexels-photo-17489051.jpeg", "video": "", "tag": "", "ativo": true}, {"pid": 16, "cat": "Patisserie", "nome": "Pudim de pote", "descr": "Pudim cremoso de leite condensado com calda de caramelo, no potinho.", "preco": 12, "img": "https://images.pexels.com/photos/34234278/pexels-photo-34234278.png", "video": "", "tag": "", "ativo": true}, {"pid": 18, "cat": "Patisserie", "nome": "Trifle Neubas", "descr": "Nossa sobremesa exclusiva: três camadas de bolo, geleia e doce, como cocada cremosa ou manga caramelizada.", "preco": 22, "img": "img/trifle.jpg", "video": "img/trifle.mp4", "tag": "Exclusivo", "ativo": true}, {"pid": 17, "cat": "Saladas de fruta", "nome": "Salada de manga temperada", "descr": "Manga em tiras com tempero da casa, no copo com laço, geladinha.", "preco": 15, "img": "img/salada-manga.jpg", "video": "", "tag": "Novidade", "ativo": true}];
const TAM=[{n:4,nome:"Mini",d:0},{n:8,nome:"Clássica",d:.05},{n:12,nome:"Festa",d:.10}];
const EMB=[{id:"kraft",n:"Caixa kraft",s:"Papel reciclado e barbante",p:0},{id:"pres",n:"Caixa presente",s:"Laço de fita e cartão",p:9}];
const PL=[
{id:101,n:"Club Docinho",p:59,u:"/mês",l:["4 cookies da fornada do mês","Receita exclusiva por e-mail","Frete grátis na assinatura"]},
{id:102,n:"Club Confeiteira",p:119,u:"/mês",dest:1,l:["Caixa com 8 itens entre cookies, bakes e patisserie","10% off na loja toda","Acesso antecipado a lançamentos","Frete grátis"]},
{id:103,n:"Club Vovó",p:189,u:"/mês",l:["Caixa grande para a família","15% off na loja toda","Edição limitada de datas especiais","Frete grátis"]}];
const R=v=>(+v||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const FRETE=120,TAXA=14;
const $=s=>document.querySelector(s);
const esc=t=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const TAGC=["#F28C28","#E98A7B","#A9C93A","#C98A4B"];
const tagc=t=>TAGC[[...t].reduce((a,c)=>a+c.charCodeAt(0),0)%TAGC.length];

/* ===== configuração Google Sheets + WhatsApp ===== */
const SHEETS_URL="https://script.google.com/macros/s/AKfycbwaHovjh1cLU4Pjy9H9twsiNehZLEcExbVMu0sPV3ytgrbpSJVORLn67qfT9AIQT-ca/exec";
const WHATSAPP_NUM="5527997682682";

/* ===== produtos (Google Sheets) ===== */
let rows=[],P=[],lastSig="";
const prod=id=>P.find(p=>p.id==id);
const PA=()=>P.filter(p=>p.on);
const aprod=id=>PA().find(p=>p.id==id);
function setRows(r){
 const sig=JSON.stringify(r);if(sig===lastSig)return;lastSig=sig;rows=r.filter(x=>x.nome);
 P=rows.map(x=>({rid:x.__backendId,id:+x.pid,c:x.cat||"Outros",n:x.nome,d:x.descr||"",p:+x.preco||0,img:x.img||"",v:x.video||"",t:x.tag||"",on:!(x.ativo===false||x.ativo==="false"||x.ativo==="FALSE")})).sort((a,b)=>a.id-b.id);
 saneia();renderAll();
}
const persist=a=>{try{localStorage.setItem("neubas-prod",JSON.stringify(a))}catch(e){}};
async function sheetsPost(payload){
 const r=await fetch(SHEETS_URL,{method:"POST",redirect:"follow",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)});
 if(!r.ok)throw new Error("HTTP "+r.status);
 return r.json();
}
async function adminPost(payload){
 const r=await fetch("/api/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...payload,token:getAdmToken()})});
 const j=await r.json().catch(()=>({isOk:false,error:"HTTP "+r.status}));
 if(r.status===401){sairAdm();location.hash="#/entrar"}
 return j;
}
const store={
 async init(){
  if(SHEETS_URL && SHEETS_URL.startsWith("http")){
   try{
    const r=await fetch(SHEETS_URL+"?t="+Date.now(),{redirect:"follow"});
    const j=await r.json();
    if(j.isOk&&Array.isArray(j.products)){
     persist(j.products);setRows(j.products);return true;
    }
   }catch(e){console.error("Erro ao carregar Google Sheets:",e)}
   return false;
  }
  return true;
 },
 async create(rec){
  if(SHEETS_URL && SHEETS_URL.startsWith("http")){
   try{
    const j=await adminPost({action:"create_product",record:rec});
    if(j.isOk&&Array.isArray(j.products)){persist(j.products);setRows(j.products)}
    return j;
   }catch(err){return{isOk:false,error:err}}
  }
  const a=[...rows,{...rec,__backendId:"l"+Date.now()}];persist(a);setRows(a);return{isOk:true};
 },
 async order(rec){
  if(SHEETS_URL && SHEETS_URL.startsWith("http")){
   const action=rec.ped_codigo?"create_order":rec.msg_texto?"create_message":"create_newsletter";
   try{return await sheetsPost({action,record:rec})}catch(err){return{isOk:false,error:err}}
  }
  try{const a=JSON.parse(localStorage.getItem("neubas-pedidos")||"[]");a.push(rec);localStorage.setItem("neubas-pedidos",JSON.stringify(a))}catch(e){}
  return{isOk:true};
 },
 async update(rec){
  if(SHEETS_URL && SHEETS_URL.startsWith("http")){
   try{
    const j=await adminPost({action:"update_product",record:rec});
    if(j.isOk&&Array.isArray(j.products)){persist(j.products);setRows(j.products)}
    return j;
   }catch(err){return{isOk:false,error:err}}
  }
  const a=rows.map(x=>x.__backendId==rec.__backendId?rec:x);persist(a);setRows(a);return{isOk:true};
 },
 async remove(rec){
  if(SHEETS_URL && SHEETS_URL.startsWith("http")){
   try{
    const j=await adminPost({action:"delete_product",record:rec});
    if(j.isOk&&Array.isArray(j.products)){persist(j.products);setRows(j.products)}
    return j;
   }catch(err){return{isOk:false,error:err}}
  }
  const a=rows.filter(x=>x.__backendId!=rec.__backendId);persist(a);setRows(a);return{isOk:true};
 }
};

/* ===== estado ===== */
let cart=[];try{cart=JSON.parse(localStorage.getItem("neubas-cart2")||"[]")}catch(e){}
let filtro="Todos",act=1;
const BK=TAM.map(()=>({q:{},emb:"kraft",note:""}));
const tot0=b=>Object.values(b.q).reduce((a,c)=>a+c,0);
function saneia(){
 BK.forEach(b=>{Object.keys(b.q).forEach(id=>{if(!aprod(id))delete b.q[id]})});
 let mudou=false;
 cart=cart.filter(i=>{if(i.k!="cesta")return true;Object.keys(i.q).forEach(id=>{if(!aprod(id)){delete i.q[id];mudou=true}});return tot0(i)>0});
 if(mudou)localStorage.setItem("neubas-cart2",JSON.stringify(cart));
 if(filtro!="Todos"&&!PA().some(p=>p.c==filtro))filtro="Todos";
}
$("#faixa").innerHTML=Array(2).fill(["Cookies artesanais","Bakes","Patisserie","Doce de leite da casa","Fornadas pequenas","Feito com manteiga"].map(t=>t+"<i>✦</i>").join("")).join("");
function preco(q,tam,emb){const sub=Object.entries(q).reduce((a,[id,n])=>a+(prod(id)?prod(id).p:0)*n,0);const d=sub*TAM[tam].d;const e=EMB.find(x=>x.id==emb).p;return{sub,d,e,t:sub-d+e}}
const lista=q=>Object.entries(q).flatMap(([id,n])=>Array(n).fill(+id));
const imgt=(p,al="")=>p.img?`<img src="${esc(p.img)}" alt="${esc(al)}" draggable="false">`:"";

/* ===== mesa ===== */
function mesa(){
 const cats=["Todos",...new Set(PA().map(p=>p.c))];
 $("#filtros").innerHTML=cats.map(c=>`<button class="${c==filtro?"on":""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
 const full=tot0(BK[act])>=TAM[act].n;
 const ps=PA().filter(p=>filtro=="Todos"||p.c==filtro);
 $("#prods").innerHTML=ps.length?ps.map(p=>{const n=BK[act].q[p.id]||0;return `<div class="prod ${full?"dim":""}" data-id="${p.id}" role="button" tabindex="0" aria-label="Adicionar ${esc(p.n)}">${n?`<span class="nb">${n}</span>`:""}${imgt(p,p.n)}<b>${esc(p.n)}</b><span class="pc">${R(p.p)}</span></div>`}).join(""):'<div class="rvz">Os doces estão saindo do forno. Volte já!</div>';
 cestas();painel();if(typeof upReel=="function")upReel();
}
function cestas(){
 $("#cestas").innerHTML=TAM.map((t,i)=>{const b=BK[i],n=tot0(b),l=lista(b.q).slice(-6);
  return `<button class="cesta ${i==act?"on":""} ${n>=t.n?"full":""}" data-k="${i}" aria-label="Cesta ${t.nome}"><div class="bk"><div class="hd"></div><div class="its">${l.map(id=>prod(id)&&prod(id).img?`<img src="${esc(prod(id).img)}" alt="">`:"").join("")}</div><div class="bd"></div><div class="lace"></div></div><h4>${t.nome}</h4><span class="cap">${n} de ${t.n}</span><span class="off">${t.d?t.d*100+"% de desconto":"&nbsp;"}</span></button>`}).join("");
}
function painel(){
 const b=BK[act],t=TAM[act],n=tot0(b),f=t.n-n;
 $("#ptit").innerHTML=`Cesta ${t.nome} <small>${n} de ${t.n} itens</small>`;
 $("#pb").style.width=n/t.n*100+"%";
 if(!$("#msgc").dataset.keep)$("#msgc").textContent=f?`Faltam ${f} ${f>1?"itens":"item"} para fechar a cesta.`:"Cesta cheia! Pode adicionar à sacola.";
 $("#cont").innerHTML=n?Object.entries(b.q).map(([id,c])=>`<div class="l">${prod(id).img?`<img src="${esc(prod(id).img)}" alt="">`:"<span></span>"}<span>${esc(prod(id).n)}</span><div class="step"><button data-m="${id}" aria-label="Tirar">−</button><span>${c}</span><button data-a="${id}" ${f?"":"disabled"} aria-label="Pôr">+</button></div></div>`).join(""):'<div class="vz">Nada por aqui ainda. Arraste um doce da mesa até a cesta.</div>';
 $("#emb").innerHTML=EMB.map(e=>`<label class="op"><input type="radio" name="emb" value="${e.id}" ${b.emb==e.id?"checked":""}><span><b>${e.n}</b><small>${e.s} · ${e.p?"+ "+R(e.p):"incluso"}</small></span></label>`).join("");
 if($("#recado")!==document.activeElement)$("#recado").value=b.note;
 const p=preco(b.q,act,b.emb);
 $("#res").innerHTML=`<div class="lin"><span>Itens</span><span>${R(p.sub)}</span></div>${p.d?`<div class="lin d"><span>Desconto (${t.d*100}%)</span><span>− ${R(p.d)}</span></div>`:""}${p.e?`<div class="lin"><span>Caixa presente</span><span>${R(p.e)}</span></div>`:""}<div class="lin t"><span>Total</span><span>${R(p.t)}</span></div>`;
 $("#addc").disabled=f>0;
}
function aviso(m){const e=$("#msgc");e.textContent=m;e.dataset.keep=1;setTimeout(()=>{delete e.dataset.keep;painel()},2500)}
function put(id,k){k=k??act;const b=BK[k];if(!aprod(id))return false;if(tot0(b)>=TAM[k].n){act=k;mesa();aviso("Essa cesta já está cheia. Tire um item ou escolha outra cesta.");return false}act=k;b.q[id]=(b.q[id]||0)+1;mesa();return true}
function take(id){const b=BK[act];b.q[id]--;if(b.q[id]<=0)delete b.q[id];mesa()}
$("#filtros").onclick=e=>{const c=e.target.dataset.c;if(c){filtro=c;mesa()}};
$("#cestas").onclick=e=>{const b=e.target.closest("[data-k]");if(b){act=+b.dataset.k;mesa()}};
$("#cont").onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(b.dataset.a)put(b.dataset.a);if(b.dataset.m)take(b.dataset.m)};
$("#emb").onchange=e=>{BK[act].emb=e.target.value;painel()};
$("#recado").oninput=e=>{BK[act].note=e.target.value};
$("#surp").onclick=()=>{const l=PA();if(!l.length)return;const b=BK[act];b.q={};for(let i=0;i<TAM[act].n;i++){const p=l[Math.floor(Math.random()*l.length)];b.q[p.id]=(b.q[p.id]||0)+1}mesa()};
$("#limpa").onclick=()=>{BK[act].q={};mesa()};
$("#addc").onclick=()=>{const b=BK[act];if(tot0(b)<TAM[act].n)return;cart.push({k:"cesta",u:Date.now(),tam:act,q:{...b.q},emb:b.emb,note:b.note.trim()});BK[act]={q:{},emb:b.emb,note:""};$("#recado").value="";salvar();mesa();abrir(true)};

/* ===== arrastar ===== */
let drag=null,dragged=false;
const sobre=(x,y)=>{const el=document.elementFromPoint(x,y);return el&&el.closest?el.closest("[data-k]"):null};
$("#prods").addEventListener("pointerdown",e=>{const c=e.target.closest(".prod");if(!c||e.pointerType=="touch"||e.button!==0)return;drag={id:+c.dataset.id,x:e.clientX,y:e.clientY,g:null};dragged=false});
addEventListener("pointermove",e=>{
 if(!drag)return;
 if(!drag.g){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
  const g=document.createElement("img");g.src=prod(drag.id).img;g.className="dragimg";document.body.appendChild(g);drag.g=g;dragged=true;document.body.style.userSelect="none"}
 drag.g.style.left=e.clientX+"px";drag.g.style.top=e.clientY+"px";
 const o=sobre(e.clientX,e.clientY);document.querySelectorAll(".cesta").forEach(c=>c.classList.toggle("over",c===o));
});
addEventListener("pointerup",e=>{
 if(!drag)return;
 if(drag.g){const o=sobre(e.clientX,e.clientY);drag.g.remove();document.body.style.userSelect="";if(o)put(drag.id,+o.dataset.k);else document.querySelectorAll(".cesta").forEach(c=>c.classList.remove("over"))}
 drag=null;setTimeout(()=>dragged=false,0);
});
$("#prods").addEventListener("click",e=>{const c=e.target.closest(".prod");if(!c||dragged)return;put(+c.dataset.id)});
$("#prods").addEventListener("keydown",e=>{if(e.key=="Enter"||e.key==" "){const c=e.target.closest(".prod");if(c){e.preventDefault();put(+c.dataset.id)}}});

/* ===== carrossel de vídeos ===== */
function vfail(v){const i=document.createElement("img");i.src=v.poster;i.alt="";v.replaceWith(i)}
let tt;
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2200)}
function reels(){
 const l=[...PA()].sort((a,b)=>(b.v?1:0)-(a.v?1:0)).slice(0,10);
 $("#rtrack").innerHTML=l.length?l.map(p=>`<article class="reel"><div class="rv" data-pp><div class="rseg"><i></i></div><span class="rpp">❚❚</span>${p.v?`<video src="${esc(p.v)}" poster="${esc(p.img)}" autoplay muted loop playsinline onerror="vfail(this)"></video>`:imgt(p,p.n)}</div><div class="rb"><b>${esc(p.n)}</b><div class="row2"><span class="pc">${R(p.p)}</span><button data-add="${p.id}">+ Na cesta<span class="q" hidden></span></button></div></div></article>`).join(""):'<div class="rvz">Em breve, vídeos direto da cozinha.</div>';
 upReel();
}
function upReel(){document.querySelectorAll("[data-add]").forEach(b=>{const n=BK[act].q[b.dataset.add]||0,q=b.querySelector(".q");q.hidden=!n;q.textContent=n})}
$("#rtrack").addEventListener("click",e=>{
 const a=e.target.closest("[data-add]");
 if(a){const id=+a.dataset.add;if(put(id))toast(`${prod(id).n} entrou na cesta ${TAM[act].nome} (${tot0(BK[act])}/${TAM[act].n})`);else toast("Essa cesta já está cheia. Escolha outra na mesa.");return}
 const v=e.target.closest("[data-pp]");
 if(v){const on=v.classList.toggle("pause");v.querySelector(".rpp").textContent=on?"▶":"❚❚";const vid=v.querySelector("video");if(vid)on?vid.pause():vid.play()}
});
$("#rn").onclick=()=>$("#rtrack").scrollBy({left:250,behavior:"smooth"});
$("#rp").onclick=()=>$("#rtrack").scrollBy({left:-250,behavior:"smooth"});

/* ===== club ===== */
$("#planos").innerHTML=PL.map(p=>`<div class="plano ${p.dest?"dest":""}">${p.dest?'<span class="dica">Mais escolhido</span>':""}<h3>${p.n}</h3><div class="preco">${R(p.p)}<small>${p.u}</small></div><ul>${p.l.map(x=>`<li>${x}</li>`).join("")}</ul><button class="add" data-pl="${p.id}">Assinar</button></div>`).join("");
$("#planos").onclick=e=>{const id=e.target.dataset.pl;if(!id)return;const l=cart.find(i=>i.k=="plano"&&i.id==id);l?l.q++:cart.push({k:"plano",id:+id,q:1});salvar();abrir(true)};

/* ===== sacola ===== */
const valor=i=>i.k=="cesta"?preco(i.q,i.tam,i.emb).t:PL.find(p=>p.id==i.id).p*i.q;
function salvar(){localStorage.setItem("neubas-cart2",JSON.stringify(cart));draw()}
function tot(){const s=cart.reduce((a,i)=>a+valor(i),0);const sub=cart.some(i=>i.k=="plano");const f=!cart.length||s>=FRETE||sub?0:TAXA;return{s,f,t:s+f,sub}}
function draw(){
 $("#cnt").textContent=cart.reduce((a,i)=>a+(i.k=="cesta"?1:i.q),0);
 $("#itens").innerHTML=cart.length?cart.map((i,ix)=>{
  if(i.k=="cesta"){const t=TAM[i.tam];const lst=Object.entries(i.q).map(([id,n])=>n+"× "+esc(prod(id)?prod(id).n:"item")).join(", ");
   return `<div class="it"><div class="ph">${t.n}</div><div><b>Cesta ${t.nome} (${t.n} itens)</b><div class="cm">${lst}</div><div class="cm">${EMB.find(x=>x.id==i.emb).n}${i.note?` · “${esc(i.note)}”`:""}</div><button class="rm" data-d="${ix}">Remover</button></div><b>${R(valor(i))}</b></div>`}
  const p=PL.find(x=>x.id==i.id);
  return `<div class="it"><div class="ph">C</div><div><b>${p.n}</b><small>${R(p.p)}${p.u}</small><div class="qt"><button data-m="${ix}" aria-label="Menos">−</button><span>${i.q}</span><button data-a="${ix}" aria-label="Mais">+</button></div></div><b>${R(valor(i))}</b></div>`}).join(""):'<div class="vazio"><h3 class="serif" style="font-size:24px;color:var(--mor)">Sua sacola está vazia</h3><p>Monte uma cesta de cookies quentinhos.</p></div>';
 const T=tot();$("#sub").textContent=R(T.s);$("#frt").textContent=T.f?R(T.f):"Grátis";$("#tot").textContent=R(T.t);
 $("#frb").style.width=Math.min(100,T.s/FRETE*100)+"%";
 $("#fr").textContent=T.sub?"Assinatura do Club com frete grátis":T.s>=FRETE?"Você ganhou frete grátis!":`Faltam ${R(FRETE-T.s)} para o frete grátis`;
 $("#fin").disabled=!cart.length;$("#fin").style.opacity=cart.length?1:.5;
}
$("#itens").onclick=e=>{const t=e.target,a=t.dataset.a,m=t.dataset.m,d=t.dataset.d;if(a!==undefined)cart[a].q++;if(m!==undefined){cart[m].q--;if(cart[m].q<1)cart.splice(m,1)}if(d!==undefined)cart.splice(d,1);if(a!==undefined||m!==undefined||d!==undefined)salvar()};
function abrir(o){$("#gav").classList.toggle("on",o);$("#veu").classList.toggle("on",o)}
const fecharMod=()=>$("#mod").classList.remove("on");
$("#abrir").onclick=()=>abrir(true);$("#fechar").onclick=()=>abrir(false);$("#veu").onclick=()=>{abrir(false);fecharMod()};
function resumoPedido(){
 return cart.map(i=>{if(i.k=="cesta"){const t=TAM[i.tam];return `Cesta ${t.nome} (${t.n}): `+Object.entries(i.q).map(([id,n])=>n+"x "+(prod(id)?prod(id).n:"item")).join(", ")+` | ${EMB.find(x=>x.id==i.emb).n}`+(i.note?` | Recado: ${i.note}`:"")+` | ${R(valor(i))}`}
  const p=PL.find(x=>x.id==i.id);return `${p.n} x${i.q} (assinatura mensal) | ${R(valor(i))}`}).join("\n")}
$("#fin").onclick=()=>{if(!cart.length)return;abrir(false);const T=tot(),u=getUser()||{};
 $("#mbody").innerHTML=`<h3>Quase lá!</h3><p style="color:var(--mut)">Total do pedido: <b>${R(T.t)}</b></p><form id="cf" class="fm"><label>Nome completo<input name="nome" required value="${esc(u.nome)}"></label><div class="duo"><label>E-mail<input name="email" type="email" required value="${esc(u.email)}"></label><label>WhatsApp<input name="wpp" required inputmode="tel" placeholder="(27) 99999-0000" value="${esc(u.wpp)}"></label></div><div class="duo"><label>CEP<input name="cep" required inputmode="numeric" placeholder="29000-000"></label><label>Número<input name="num" required></label></div><label>Endereço<input name="end" required></label><label>Pagamento<select name="pag"><option>Pix</option><option>Cartão de crédito</option><option>Dinheiro na entrega</option></select></label><div class="erro" id="cerr" role="alert"></div><button class="btn" id="cbtn" style="width:100%;margin-top:10px;cursor:pointer">Enviar pedido</button><p class="demo">Ainda não cobramos online: a Neubas confirma o valor e o pagamento com você por WhatsApp.</p></form>`;
 $("#mod").classList.add("on");$("#mod").scrollTop=0;
 $("#cf").onsubmit=async e=>{e.preventDefault();const f=e.target,bt=$("#cbtn");bt.disabled=true;bt.textContent="Enviando…";
  const n="NB"+Math.floor(10000+Math.random()*89999),T2=tot();
  const rec={ped_codigo:n,ped_data:new Date().toISOString(),ped_cliente:f.nome.value.trim(),ped_contato:f.email.value.trim()+" | "+f.wpp.value.trim(),ped_endereco:`${f.end.value.trim()}, ${f.num.value.trim()} - CEP ${f.cep.value.trim()}`,ped_itens:resumoPedido(),ped_total:Math.round(T2.t*100)/100,ped_frete:T2.f,ped_pagamento:f.pag.value,ped_status:"novo"};
  let r;try{r=await store.order(rec)}catch(err){r={isOk:false}}
  if(!r.isOk){$("#cerr").textContent="Não consegui enviar o pedido. Seus itens continuam na sacola. Tente de novo.";bt.disabled=false;bt.textContent="Enviar pedido";return}
  const wppTxt=encodeURIComponent(`Olá Neubas! Fiz o pedido *${n}* no site.\n\n*Cliente:* ${rec.ped_cliente}\n*Itens:*\n${rec.ped_itens}\n*Total:* ${R(T2.t)}\n*Pagamento:* ${rec.ped_pagamento}\n*Endereço:* ${rec.ped_endereco}`);
  const wppUrl=`https://wa.me/${WHATSAPP_NUM}?text=${wppTxt}`;
  cart=[];salvar();$("#mbody").innerHTML=`<div class="ok"><div class="big">✓</div><h3>Pedido ${n} recebido!</h3><p style="color:var(--mut);margin:8px 0 18px">Anote o número do pedido. Ele já foi salvo e você pode mandar o resumo agora mesmo no nosso WhatsApp.</p><a class="btn" href="${wppUrl}" target="_blank" rel="noopener" style="display:block;text-align:center;margin-bottom:10px">Enviar pedido no WhatsApp</a><button class="btn ghost" id="vm" style="width:100%;cursor:pointer">Voltar à loja</button></div>`;$("#vm").onclick=fecharMod}};
$("#mod").onclick=e=>{if(e.target.id=="mod")fecharMod()};
$("#nf").onsubmit=async e=>{e.preventDefault();const inp=e.target.querySelector("input");const em=inp?inp.value.trim():"";const bt=e.target.querySelector("button");if(bt){bt.disabled=true;bt.textContent="Enviando…"}await store.order({news_data:new Date().toISOString(),news_email:em});e.target.innerHTML='<b class="serif" style="font-size:24px">Pronto! Você está na lista.</b>'};
document.addEventListener("keydown",e=>{if(e.key=="Escape"){abrir(false);fecharMod()}});

/* ===== login ===== */
const getUser=()=>{try{return JSON.parse(localStorage.getItem("neubas-user"))}catch(e){return null}};
const getAdmToken=()=>sessionStorage.getItem("neubas-adm-token")||"";
const isAdm=()=>{const exp=+getAdmToken().split(".")[0];return exp>Date.now()};
function sairAdm(){sessionStorage.removeItem("neubas-adm-token");sessionStorage.removeItem("neubas-adm");sessionStorage.removeItem("neubas-adm-hash");topo()}
function topo(){const u=getUser();$("#userbtn").textContent=u?"Olá, "+u.nome.split(" ")[0]:"Entrar";$("#painelbtn").hidden=!isAdm()}
function loginView(){
 const u=getUser();let eq=false;
 const c=$("#logcard");
 if(u&&!isAdm()){
  c.innerHTML=`<h1>Olá, ${esc(u.nome.split(" ")[0])}!</h1><p class="s">Você está dentro. Seus dados já vêm preenchidos na hora de finalizar o pedido.</p><p class="s"><b>${esc(u.email)}</b>${u.wpp?"<br>"+esc(u.wpp):""}</p><a class="btn" href="#loja" style="display:block;text-align:center;margin-top:18px">Voltar à mesa</a><button class="eq" id="sair">Sair da conta</button>`;
  $("#sair").onclick=()=>{localStorage.removeItem("neubas-user");topo();location.hash="#/entrar";loginView()};return}
 c.innerHTML=`<h1>Entrar na Neubas</h1><p class="s">Sem senha: é só dizer quem você é.</p>
 <form id="lf" class="fm"><div id="cli"><label>Nome<input id="ln" required autocomplete="name"></label><label>E-mail<input id="le" type="email" required autocomplete="email"></label><label>WhatsApp <span style="font-weight:400;color:var(--mut)">(opcional)</span><input id="lw" inputmode="tel" autocomplete="tel"></label></div>
 <div id="eqb" class="eqbox" hidden><label>Código de acesso da equipe<input id="lc" type="password" autocomplete="off"></label></div>
 <div class="erro" id="lerr" role="alert"></div><button class="btn" id="lbtn">Entrar</button></form>
 <p class="nota">Seus dados ficam guardados só neste aparelho.</p><button class="eq" id="eqt">Acesso da equipe</button>`;
 $("#eqt").onclick=()=>{eq=!eq;$("#cli").hidden=eq;$("#eqb").hidden=!eq;$("#ln").required=$("#le").required=eq?false:true;$("#eqt").textContent=eq?"Sou cliente":"Acesso da equipe";$("#lbtn").textContent=eq?"Entrar no painel":"Entrar";$("#lerr").textContent="";(eq?$("#lc"):$("#ln")).focus()};
 $("#lf").onsubmit=async e=>{e.preventDefault();
  if(eq){const b=$("#lbtn");b.disabled=true;$("#lerr").textContent="";let j;try{const r=await fetch("/api/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"login",code:$("#lc").value})});j=await r.json()}catch(err){j={isOk:false,error:"Não foi possível conectar ao servidor."}}b.disabled=false;if(!j.isOk||!j.token){$("#lerr").textContent=j.error||"Código incorreto.";return}sessionStorage.setItem("neubas-adm-token",j.token);topo();location.hash="#/admin";return}
  localStorage.setItem("neubas-user",JSON.stringify({nome:$("#ln").value.trim(),email:$("#le").value.trim(),wpp:$("#lw").value.trim()}));topo();location.hash="#loja"};
}

/* ===== painel ===== */
const OLD=[7,12];
function needSync(){const ids=new Set(rows.map(r=>+r.pid));return DEF.some(d=>!ids.has(d.pid))||OLD.some(i=>ids.has(i))}
function syncBox(){const b=$("#sync");if(!SHEETS_URL){b.innerHTML='<div class="admaviso" style="border-style:solid;border-color:var(--mor)"><b>Planilha ainda não conectada:</b> cole a URL <code>/exec</code> do seu Google Apps Script na constante <code>SHEETS_URL</code> do <code>app.js</code> para salvar alterações na nuvem.</div>';return}if(!rows.length||!needSync()){b.innerHTML="";return}
 b.innerHTML='<div class="admaviso" style="border-style:solid;border-color:var(--mor)"><b>Há um catálogo novo pronto.</b> Ele traz biscoitos amanteigados, broas, pudim de pote, salada de manga e o Trifle, e tira o bolo de mel e a caixa de doces de festa. Aplicar atualiza as fotos dos produtos que já existem e leva uns 15 segundos. <br><button class="btn sm" id="dosync" style="margin-top:10px">Aplicar catálogo novo</button></div>';
 $("#dosync").onclick=async e=>{const bt=e.target;bt.disabled=true;const w=ms=>new Promise(r=>setTimeout(r,ms));let fail=0;
  const want=new Map(DEF.map(d=>[d.pid,d]));
  for(const r of [...rows]){const pid=+r.pid;if(want.has(pid)){const d=want.get(pid);const same=["cat","nome","descr","preco","img","video","tag"].every(k=>r[k]==d[k]);if(same)continue;bt.textContent="Atualizando…";const x=await store.update({...r,...d,ativo:r.ativo});if(!x.isOk)fail++;await w(650)}else if(OLD.includes(pid)){bt.textContent="Atualizando…";const x=await store.remove(r);if(!x.isOk)fail++;await w(650)}}
  const have=new Set(rows.map(r=>+r.pid));
  for(const d of DEF){if(have.has(d.pid))continue;bt.textContent="Adicionando…";const x=await store.create(d);if(!x.isOk)fail++;await w(650)}
  toast(fail?"Alguns itens não salvaram. Clique de novo.":"Catálogo atualizado.");bt.disabled=false}}
function admin(){
 syncBox();const l=$("#alist");
 l.innerHTML=P.length?P.map(p=>`<div class="arow ${p.on?"":"off"}" data-p="${p.id}">${p.img?`<img src="${esc(p.img)}" alt="">`:'<div class="nimg"></div>'}<div><b>${esc(p.n)}</b><small>${esc(p.c)}${p.v?" · com vídeo":""}${p.t?" · "+esc(p.t):""}</small></div><span class="pr">${R(p.p)}</span><div class="ac"><button class="mini" data-act="vis">${p.on?"Visível":"Oculto"}</button><button class="mini" data-act="ed">Editar</button><button class="mini danger" data-act="del">Excluir</button></div></div>`).join(""):'<div class="admaviso">Nenhum produto ainda. Clique em “Novo produto”.</div>';
}
$("#alist").onclick=async e=>{
 const b=e.target.closest("[data-act]");if(!b||b.disabled)return;const p=prod(b.closest("[data-p]").dataset.p),row=rows.find(r=>r.__backendId==p.rid);
 if(!p){toast("Produto não encontrado. Recarregue a página.");return}
 if(b.dataset.act=="ed"){formProd(p);$("#mod").scrollTop=0;return}
 if(b.dataset.act=="vis"){b.disabled=true;const r=await store.update({...row,ativo:!p.on});if(!r.isOk)toast("Não consegui salvar. Tente de novo.");b.disabled=false;return}
 if(!b.classList.contains("conf")){b.classList.add("conf");b.textContent="Confirmar?";setTimeout(()=>{if(b.isConnected){b.classList.remove("conf");b.textContent="Excluir"}},3000);return}
 b.disabled=true;const r=await store.remove(row);if(!r.isOk){toast("Não consegui excluir. Tente de novo.");b.disabled=false}
};
$("#novo").onclick=()=>formProd(null);
function formProd(p){
 const cats=[...new Set(P.map(x=>x.c))];
 $("#mbody").innerHTML=`<h3>${p?"Editar produto":"Novo produto"}</h3><form id="pf" class="fm">
 <label>Nome<input name="n" required maxlength="60" value="${esc(p?.n)}"></label>
 <div class="duo"><label>Categoria<input name="c" required list="cl" maxlength="30" value="${esc(p?.c||"")}" placeholder="Ex.: Cookies"><datalist id="cl">${cats.map(c=>`<option value="${esc(c)}">`).join("")}</datalist></label><label>Preço (R$)<input name="p" type="number" min="0" step="0.01" required value="${p?p.p:""}"></label></div>
 <label>Descrição<textarea name="d" rows="2" maxlength="140">${esc(p?.d)}</textarea></label>
 <label>Link da imagem<input name="i" type="text" placeholder="https://..." value="${esc(p?.img)}"></label>
 <div class="prev"><img id="pv" alt="" ${p?.img?`src="${esc(p.img)}"`:""}><span class="hint">Cole o endereço de uma foto. Ela aparece aqui antes de salvar.</span></div>
 <label>Link do vídeo <span class="hint">(opcional, .mp4)</span><input name="v" type="text" placeholder="https://..." value="${esc(p?.v)}"></label>
 <label>Etiqueta <span class="hint">(opcional, ex.: Novidade)</span><input name="t" maxlength="16" value="${esc(p?.t)}"></label>
 <label class="chk" style="margin-top:14px"><input type="checkbox" name="a" ${!p||p.on?"checked":""}> Visível na loja</label>
 <div class="erro" id="perr" role="alert"></div>
 <div class="acts2"><button type="button" class="btn ghost" id="pc">Cancelar</button><button class="btn" id="ps">Salvar</button></div></form>`;
 $("#mod").classList.add("on");
 const f=$("#pf");f.i.oninput=()=>{$("#pv").src=f.i.value};$("#pc").onclick=fecharMod;
 f.onsubmit=async e=>{e.preventDefault();const s=$("#ps");s.disabled=true;s.textContent="Salvando…";
  const rec={pid:p?p.id:Date.now(),cat:f.c.value.trim(),nome:f.n.value.trim(),descr:f.d.value.trim(),preco:Math.round(parseFloat(f.p.value)*100)/100,img:f.i.value.trim(),video:f.v.value.trim(),tag:f.t.value.trim(),ativo:f.a.checked};
  let r;try{
   if(p){const o=rows.find(x=>x.__backendId==p.rid);if(!o)throw new Error("Produto não encontrado. Recarregue a página.");r=await store.update({...o,...rec})}
   else r=await store.create(rec)}catch(err){r={isOk:false,error:err}}
  if(r.isOk){fecharMod();toast("Produto salvo.")}else{$("#perr").textContent="Não consegui salvar"+(r.error&&r.error.message?": "+r.error.message:".")+" Tente de novo em alguns segundos.";s.disabled=false;s.textContent="Salvar"}};
}
$("#sairadm").onclick=()=>{sairAdm();location.hash="#loja"};

/* ===== páginas informativas ===== */
const INFO={
entregas:{t:"Entregas e prazos",l:"Tudo é assado em fornadas pequenas e sai da cozinha fresquinho.",h:`<h2>Frete</h2><div class="tb"><div>Pedidos a partir de R$ 120,00</div><div>Grátis</div><div>Pedidos abaixo de R$ 120,00</div><div>R$ 14,00</div><div>Assinantes do Club Neubas</div><div>Grátis</div></div>
<h2>Como funciona</h2><ul><li>Depois que você envia o pedido, a Neubas fala com você por WhatsApp para confirmar os itens, o pagamento e o endereço.</li><li>O dia e o horário da entrega são combinados nessa conversa, de acordo com a fornada.</li><li>Por serem artesanais e sem conservantes, os doces devem ser guardados com cuidado e consumidos nos dias indicados na entrega.</li></ul>
<h2>Presentes</h2><p>Escolha a caixa presente na cesta e use o campo de recado: o cartãozinho vai junto.</p>`},
trocas:{t:"Trocas",l:"Se algo não chegou como deveria, a gente resolve.",h:`<h2>Quando você pode pedir troca</h2><ul><li>O pedido veio diferente do que você escolheu.</li><li>O doce chegou danificado no transporte.</li><li>Algum item veio faltando.</li></ul>
<h2>Como pedir</h2><ol style="padding-left:20px"><li style="color:var(--mut);margin-bottom:8px">Avise a gente pela página <a href="#/fale" style="color:var(--mor);font-weight:700">Fale com a gente</a> ou pelo WhatsApp do pedido, no mesmo dia da entrega.</li><li style="color:var(--mut);margin-bottom:8px">Mande uma foto do produto e o número do seu pedido (por exemplo, NB12345).</li><li style="color:var(--mut)">Vamos combinar com você a reposição ou o reembolso.</li></ol>
<h2>Importante</h2><p>Como são alimentos frescos, não aceitamos devolução de produtos já consumidos ou por arrependimento depois da entrega.</p>`},
fale:{t:"Fale com a gente",l:"Dúvida, encomenda especial ou elogio? Conta pra gente.",h:"form"}};
function infoView(k){
 const d=INFO[k],c=$("#infocard");
 if(d.h!="form"){c.innerHTML=`<h1>${d.t}</h1><p class="lead2">${d.l}</p>${d.h}<a class="back" href="#loja">← Voltar à mesa</a>`;return}
 c.innerHTML=`<h1>${d.t}</h1><p class="lead2">${d.l}</p><form id="ff" class="fm"><label>Seu nome<input name="n" required maxlength="60"></label><label>E-mail ou WhatsApp<input name="c" required maxlength="80"></label><label>Mensagem<textarea name="m" rows="5" required maxlength="500"></textarea></label><div class="erro" id="ferr" role="alert"></div><button class="btn" id="fbtn">Enviar mensagem</button></form><a class="back" href="#loja">← Voltar à mesa</a>`;
 $("#ff").onsubmit=async e=>{e.preventDefault();const f=e.target,b=$("#fbtn");b.disabled=true;b.textContent="Enviando…";
  let r;try{r=await store.order({msg_data:new Date().toISOString(),msg_nome:f.n.value.trim(),msg_contato:f.c.value.trim(),msg_texto:f.m.value.trim()})}catch(x){r={isOk:false}}
  if(!r.isOk){$("#ferr").textContent="Não consegui enviar. Tente de novo.";b.disabled=false;b.textContent="Enviar mensagem";return}
  c.innerHTML=`<div class="okmsg"><div class="big" style="font-size:56px;color:var(--lim)">✓</div><h1>Mensagem enviada!</h1><p class="lead2">Obrigada! A Neubas responde assim que possível.</p><a class="btn" href="#loja" style="display:inline-block">Voltar à mesa</a></div>`}}

/* ===== fallback de imagens ===== */
/* imagens cadastradas na planilha que não existem no site mostram o logo em vez de um ícone quebrado */
addEventListener("error",e=>{const t=e.target;if(t.tagName!=="IMG"||t.dataset.fb||t.closest(".brand"))return;t.dataset.fb=1;t.classList.add("fb");t.src="img/logo.png"},true);

/* ===== rotas ===== */
function route(){
 const h=location.hash;let v="Home";
 if(h.startsWith("#/admin")){if(isAdm())v="Admin";else{location.hash="#/entrar";return}}
 else if(h.startsWith("#/entrar"))v="Login";
 else if(/^#\/(entregas|trocas|fale)/.test(h))v="Info";
 ["Home","Login","Admin","Info"].forEach(x=>$("#v"+x).hidden=x!=v);
 if(v=="Info")infoView(h.slice(2));if(v=="Login")loginView();if(v=="Admin")admin();
 topo();
 if(v=="Home"&&h.length>1&&!h.startsWith("#/")){const el=document.getElementById(h.slice(1));if(el)el.scrollIntoView()}else scrollTo(0,0);
}
addEventListener("hashchange",route);
function renderAll(){mesa();reels();draw();if(!$("#vAdmin").hidden)admin()}
(async()=>{
 let s=null;try{s=JSON.parse(localStorage.getItem("neubas-prod"))}catch(e){}
 setRows((s||DEF).map((x,i)=>({...x,__backendId:x.__backendId||"l"+i})));
 route();
 const ok=await store.init();
 if(!ok)toast("Não consegui sincronizar com a planilha agora.");
})();
