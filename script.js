/* ===== إعدادات المقهى: عدّلها حسب مقهاك ===== */
const CAFE="Café Zellij", PHONE="212606991508", OPEN=7, CLOSE=23;
const MENU={
 coffee:{n:"☕ القهوة",i:[
  {id:"c1",e:"☕",n:"إسبريسو",d:"جرعة مركّزة من حبوب مختارة",p:12},
  {id:"c2",e:"🥛",n:"نص نص",d:"قهوة بالحليب على الطريقة المغربية",p:15},
  {id:"c3",e:"☁️",n:"كابتشينو",d:"إسبريسو مع رغوة حليب كثيفة",p:22},
  {id:"c4",e:"🌶️",n:"قهوة بالتوابل",d:"قرفة وزنجبيل وهيل بلمسة مغربية",p:20}]},
 cold:{n:"🧊 مشروبات",i:[
  {id:"d1",e:"🧊",n:"آيس لاتيه",d:"إسبريسو بارد مع حليب وثلج",p:28},
  {id:"d2",e:"🍊",n:"عصير برتقال",d:"برتقال طازج معصور أمامك",p:18},
  {id:"d3",e:"🌿",n:"موخيتو",d:"نعناع وليمون وصودا منعشة",p:25},
  {id:"d4",e:"🍵",n:"أتاي بالنعناع",d:"شاي مغربي أصيل في براد فضي",p:15}]},
 sweet:{n:"🍰 حلويات",i:[
  {id:"s1",e:"🥐",n:"كرواسون الزبدة",d:"مقرمش وطازج كل صباح",p:10},
  {id:"s2",e:"🍯",n:"بغرير بالعسل",d:"ألف ثقب وثقب مع زبدة وعسل",p:20},
  {id:"s3",e:"🍰",n:"تشيزكيك",d:"قاعدة بسكويت وكريمة ناعمة",p:32},
  {id:"s4",e:"🍫",n:"براوني",d:"شوكولاتة داكنة مع جوز",p:25}]},
 food:{n:"🍳 فطور",i:[
  {id:"f1",e:"🍳",n:"فطور مغربي",d:"بيض وزيتون وجبن وخبز ومسمن",p:45},
  {id:"f2",e:"🥞",n:"بانكيك",d:"مع فواكه وشراب القيقب",p:30},
  {id:"f3",e:"🥪",n:"سندويتش دجاج",d:"خبز محمص مع دجاج وخضر",p:35},
  {id:"f4",e:"🫓",n:"مسمن بالجبن",d:"محشو بجبن ذائب وزعتر",p:15}]}
};
const $=s=>document.querySelector(s),all=MENU&&Object.values(MENU).flatMap(c=>c.i);
let cart={},cat="coffee";
try{cart=JSON.parse(localStorage.getItem("cart")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("cart",JSON.stringify(cart))}catch(e){}};
const fmt=n=>n+" د.م";

/* القائمة */
function renderMenu(){
 $("#tabs").innerHTML=Object.entries(MENU).map(([k,c])=>`<button class="tab" role="tab" data-k="${k}" aria-selected="${k==cat}">${c.n}</button>`).join("");
 $("#items").innerHTML=MENU[cat].i.map((m,j)=>`<article class="item" style="animation-delay:${j*70}ms"><span class="e">${m.e}</span><h3>${m.n}</h3><p>${m.d}</p><div class="row"><span class="price">${fmt(m.p)}</span><button class="add" data-id="${m.id}" aria-label="أضف ${m.n}">+</button></div></article>`).join("");
}
$("#tabs").onclick=e=>{const b=e.target.closest(".tab");if(b){cat=b.dataset.k;renderMenu()}};
$("#items").onclick=e=>{const b=e.target.closest(".add");if(!b)return;cart[b.dataset.id]=(cart[b.dataset.id]||0)+1;save();renderCart();b.textContent="✓";setTimeout(()=>b.textContent="+",600)};

/* السلة */
function renderCart(){
 const ids=Object.keys(cart).filter(id=>cart[id]>0&&all.find(m=>m.id==id));
 let t=0,n=0;
 $("#cartList").innerHTML=ids.length?ids.map(id=>{const m=all.find(x=>x.id==id),q=cart[id];t+=m.p*q;n+=q;
  return `<div class="ci"><span>${m.e}</span><div>${m.n}<small>${fmt(m.p*q)}</small></div><div class="q"><button data-a="-" data-id="${id}" aria-label="إنقاص">−</button><b>${q}</b><button data-a="+" data-id="${id}" aria-label="زيادة">+</button></div></div>`}).join(""):'<p class="empty">السلة فارغة ☕<br>أضف مشروبك المفضل من القائمة</p>';
 $("#total").textContent=fmt(t);$("#badge").textContent=n;$("#send").disabled=!ids.length;$("#send").style.opacity=ids.length?1:.5;
}
$("#cartList").onclick=e=>{const b=e.target.closest("button");if(!b)return;const id=b.dataset.id;cart[id]+=b.dataset.a=="+"?1:-1;if(cart[id]<=0)delete cart[id];save();renderCart()};
const drawer=(on)=>{$("#drawer").classList.toggle("on",on);$("#scrim").classList.toggle("on",on)};
$("#openCart").onclick=()=>drawer(true);$("#closeCart").onclick=$("#scrim").onclick=()=>drawer(false);
document.onkeydown=e=>{if(e.key=="Escape")drawer(false)};
$("#clear").onclick=()=>{cart={};save();renderCart()};
const wa=txt=>window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(txt)}`,"_blank","noopener");
$("#send").onclick=()=>{
 const ids=Object.keys(cart).filter(id=>all.find(m=>m.id==id));let t=0;
 const lines=ids.map(id=>{const m=all.find(x=>x.id==id);t+=m.p*cart[id];return `• ${cart[id]} × ${m.n} = ${fmt(m.p*cart[id])}`});
 wa(`طلب جديد من ${CAFE}\n${lines.join("\n")}\nالمجموع: ${fmt(t)}\nالاسم: ${$("#cName").value||"-"}\nالطاولة/العنوان: ${$("#cNote").value||"-"}`);
};

/* الحجز */
$("#resForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 wa(`طلب حجز في ${CAFE}\nالاسم: ${f.get("n")}\nالتاريخ: ${f.get("d")}\nالوقت: ${f.get("t")}\nعدد الأشخاص: ${f.get("p")}`)};
$("#phoneLink").href="https://wa.me/"+PHONE;

/* حالة الفتح */
const h=new Date().getHours(),open=h>=OPEN&&h<CLOSE,st=$("#status");
st.textContent=open?`مفتوح الآن حتى ${CLOSE}:00`:`مغلق الآن · نفتح ${OPEN}:00`;st.classList.toggle("on",open);

/* تفاعلات الصفحة */
addEventListener("scroll",()=>$("#nav").classList.toggle("sc",scrollY>40),{passive:true});
$("#burger").onclick=()=>{const o=$("#links").classList.toggle("on");$("#burger").setAttribute("aria-expanded",o)};
$("#links").onclick=()=>$("#links").classList.remove("on");
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add("vis");
 x.target.querySelectorAll("[data-n]").forEach(el=>{const to=+el.dataset.n;let c=0;const s=Math.max(1,to/60);const id=setInterval(()=>{c=Math.min(to,c+s);el.textContent=Math.round(c);if(c>=to)clearInterval(id)},25)});io.unobserve(x.target)}),{threshold:.2});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
renderMenu();renderCart();