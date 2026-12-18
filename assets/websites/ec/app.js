const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],inr=n=>"₹"+n.toLocaleString("en-IN");
const ld=(k,d)=>{try{const v=JSON.parse(localStorage[k]);return v==null?d:v}catch(e){return d}},sv=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch(e){}};
let cat="All",term="",rate=0,price="0-0",res=false,wl=false,cart=ld("cart",{}),wish=ld("wish",[]),seen=ld("seen",[]),pin=ld("pin","Mumbai 400001");
const byId=id=>PRODUCTS.find(p=>p.id==id),L=n=>n.toLocaleString("en-IN");
const photo=(k,n,i=0,s=480)=>`https://loremflickr.com/${s}/${s}/${k}?lock=${n*7+i}`;
const im=(src,alt,e="✦",fb="")=>`<img src="${src}" alt="${alt}" loading="lazy" ${fb?`data-fb="${fb}"`:""} onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.removeAttribute('data-fb')}else this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${e}'}))">`;
const STOCK=typeof STOCK_FALLBACK=="undefined"||STOCK_FALLBACK;
const pimg=(p,i=0,s)=>/^(https?:|\/|\.)/.test(p.img)?im(p.img,p.name):im(`images/${p.id}${i?"-"+(i+1):""}.jpg`,p.name,p.img,STOCK&&UID[p.id-1]?U(UID[p.id-1],s||600,i):"");
const stars=r=>"★★★★★☆☆☆☆☆".slice(5-Math.round(r),10-Math.round(r));
const rl=p=>`<span class="rate"><i>${stars(p.rating)}</i> <b>${p.rating}</b> <small>(${L(p.reviews)})</small></span>`;
const qaHtml=id=>cart[id]?`<button data-q="${id}:-1" aria-label="Less">−</button><span>${cart[id]}</span><button data-q="${id}:1" aria-label="More">+</button>`:`<button data-add="${id}" aria-label="Add to bag">+</button>`;
const syncQ=()=>$$("[data-qa]").forEach(e=>{e.innerHTML=qaHtml(e.dataset.qa);e.classList.toggle("has",!!cart[e.dataset.qa])});
const card=p=>`<article class="card" data-id="${p.id}"><div class="im"><button class="hrt ${wish.includes(p.id)?"on":""}" data-w="${p.id}" aria-label="Save">♥</button>${pimg(p)}<div class="qa ${cart[p.id]?"has":""}" data-qa="${p.id}">${qaHtml(p.id)}</div></div><div class="ci"><h3>${p.name}</h3>${rl(p)}<div class="off"><b>${p.off}% OFF</b></div><div class="pr"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s></div></div></article>`;
function mosaic(){const d=[...PRODUCTS].sort((a,b)=>b.off-a.off),k=seen.map(byId).filter(Boolean),pick=[...k,...PRODUCTS.filter(p=>p.rating>=4.4)][0],best=[...PRODUCTS].sort((a,b)=>b.reviews-a.reviews)[0];
 const mini=(t,p)=>`<article class="mini opn" data-id="${p.id}"><h3>${t}</h3><div class="mi">${pimg(p,0,300)}</div><span class="ob">${p.off}% off</span></article>`;
 return `<button class="t A" data-show="All" data-sort="ds"><small>LUMORA DEALS</small><h2>Flat ₹100 off<br>on orders above ₹499</h2><p>Free delivery · 7-day returns</p><span class="pic">${im("images/banner-1.jpg","","✦",U("1607082348824-0a96f2a4b9da",800))}</span></button>
 <button class="t B" data-show="Home & Kitchen"><h2>Up to 50% off</h2><p>Home &amp; Kitchen essentials</p><span class="pic">${im("images/banner-2.jpg","","✦",U("1556909114-f6e7ad7d3136",600))}</span></button>
 <div class="t C"><h2>Continue shopping deals</h2><div class="g">${d.slice(0,4).map(x=>`<div class="mp opn" data-id="${x.id}">${pimg(x,0,240)}<span class="ob">${x.off}% off</span></div>`).join("")}</div></div>
 <button class="t D" data-show="Toys"><small>HOLIDAY TOY LIST</small><h2>Up to 70% off<br>Trending toys</h2><span class="pic">${im("images/banner-3.jpg","","✦",U("1558060370-d644479cb6f7",600))}</span></button>
 ${mini(k.length?"Keep shopping for":"Top rated for you",pick)}${mini("Deal for you",d[4])}${mini("Best seller",best)}`}
const row=(t,s,k,a)=>a.length?`<section class="rw"><div class="rh"><div><h2>${t}</h2><p>${s}</p></div><div class="ar">${k?`<button class="sa" data-show="All" data-sort="${k}">See all ›</button>`:""}<button data-sc="-1" aria-label="Previous">‹</button><button data-sc="1" aria-label="Next">›</button></div></div><div class="rs">${a.map(card).join("")}</div></section>`:"";
function score(p,t){const n=p.name.toLowerCase(),h=(p.cat+" "+p.kw+" "+p.desc.join(" ")).toLowerCase();let s=0;
 for(const w of t.toLowerCase().split(/\s+/).filter(Boolean)){if(n.startsWith(w))s+=3;else if(n.includes(" "+w))s+=2;else if(n.includes(w))s+=1.5;else if(h.includes(w))s+=1;else return 0}return s}
function list(){let a=wl?wish.map(byId).filter(Boolean):PRODUCTS.filter(p=>cat=="All"||p.cat==cat);
 if(term)a=a.map(p=>[p,score(p,term)]).filter(x=>x[1]).sort((x,y)=>y[1]-x[1]).map(x=>x[0]);
 if(rate)a=a.filter(p=>p.rating>=rate);const[lo,hi]=price.split("-").map(Number);if(hi)a=a.filter(p=>p.price>=lo&&p.price<=hi);
 const f={pl:(x,y)=>x.price-y.price,ph:(x,y)=>y.price-x.price,rt:(x,y)=>y.rating-x.rating,ds:(x,y)=>y.off-x.off}[$("#sort").value];return f?[...a].sort(f):a}
const radios=(n,o,c)=>o.map(([v,l])=>`<label><input type="radio" name="${n}" value="${v}" ${v==c?"checked":""}>${l}</label>`).join("");
function render(){$("#home").hidden=res;$("#results").hidden=!res;$("#wcnt").textContent=wish.length;$("#wcnt").hidden=!wish.length;
 $("#cats").innerHTML=`<button class="hot" data-go="deals">Today's deals</button>`+CATS.slice(1).map(c=>`<button data-show="${c}">${c}</button>`).join("");
 if(!res){$("#hero").innerHTML=mosaic();$("#rows").innerHTML=row("Today's deals","Biggest price drops","ds",[...PRODUCTS].sort((a,b)=>b.off-a.off).slice(0,12))+row("Best sellers","Loved by thousands","rel",[...PRODUCTS].sort((a,b)=>b.reviews-a.reviews).slice(0,12))+row("Top rated","4.4★ and above","rt",PRODUCTS.filter(p=>p.rating>=4.4))+row("Pick up where you left off","Recently viewed","",seen.map(byId).filter(Boolean));return}
 const a=list();$("#title").textContent=wl?"Your wishlist":term?`Results for “${term}”`:cat=="All"?"All products":cat;$("#res").textContent=`${a.length} products`;
 $("#grid").innerHTML=a.length?a.map(card).join(""):`<div class="empty"><b>Nothing found</b>Try another keyword or clear the filters.</div>`;
 $("#fcat").innerHTML=radios("fc",CATS.map(c=>[c,c]),cat);
 $("#fprice").innerHTML=radios("fp",[["0-0","Any price"],["0-500","Under ₹500"],["500-2000","₹500 – ₹2,000"],["2000-10000","₹2,000 – ₹10,000"],["10000-999999","Above ₹10,000"]],price);
 $("#frate").innerHTML=radios("fr",[[0,"All ratings"],[4,"4★ & above"],[3,"3★ & above"]],rate)}
function show(c="All",t="",o={}){cat=c;term=t;wl=false;res=true;rate=o.rate||0;price=o.price||"0-0";$("#q").value=t;$("#scat").value=c;render();scrollTo({top:0,behavior:"smooth"})}
function home(){res=false;cat="All";term="";wl=false;$("#q").value="";$("#scat").value="All";render();scrollTo({top:0})}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove("show"),1900)}
function panel(s,o){$(s).classList.toggle("open",o);const any=$$(".drawer.open,.side.open").length>0;$("#ov").hidden=!any;document.body.style.overflow=any||!$("#modal").hidden?"hidden":""}
const closeAll=()=>["#drawer","#dept","#side"].forEach(s=>panel(s,false));
function totals(){let s=0,c=0;for(const id in cart){s+=byId(id).price*cart[id];c+=cart[id]}const sh=s&&s<499?49:0;return[s,sh,s+sh,c]}
function add(id,n=1){cart[id]=(cart[id]||0)+n;if(cart[id]<=0)delete cart[id];sv("cart",cart);drawCart();syncQ()}
function drawCart(){const[s,sh,t,c]=totals(),ids=Object.keys(cart);
 $("#items").innerHTML=ids.length?ids.map(id=>{const p=byId(id),q=cart[id];return `<div class="it"><div class="th">${pimg(p,0,160)}</div><div><h4>${p.name}</h4><div class="pp">${inr(p.price*q)}</div><span class="qty"><button data-q="${id}:-1">−</button><span>${q}</span><button data-q="${id}:1">+</button></span><button class="rm" data-rm="${id}">Remove</button></div></div>`}).join(""):`<div class="cempty"><b>Your bag is empty</b>Find something you’ll love.</div>`;
 $("#fdp").innerHTML="";
 $("#cnt").textContent=c;$("#cnt").hidden=!c;$("#sub").textContent=inr(s);$("#tot").textContent=inr(s);$("#checkout").disabled=!s}
const dist=r=>{const w=[5,4,3,2,1].map(s=>Math.exp(-((s-r)**2)/(r>4.3?.8:1.4))),t=w.reduce((a,b)=>a+b);return w.map(x=>Math.round(x/t*100))};
function openP(id){const p=byId(id);seen=[p.id,...seen.filter(x=>x!=p.id)].slice(0,10);sv("seen",seen);
 const d=new Date(Date.now()+2*864e5).toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"});
 $("#mc").className="mc";$("#mc").innerHTML=`<button class="x" data-closem>✕</button><div class="crumb">Home › ${p.cat} › ${p.name}</div><div class="pg"><div class="gal"><div class="thumbs">${[0,1,2].map(i=>`<button class="${i?"":"on"}" data-th="${id}:${i}">${pimg(p,i,120)}</button>`).join("")}</div><div class="big" id="big">${pimg(p,0,720)}</div></div>
 <div class="pi"><span class="cat" style="color:var(--mut);font-weight:700;text-transform:uppercase;letter-spacing:1px;font-size:12px">${p.cat}</span><h2>${p.name}</h2>${rl(p)}<div class="pr"><em style="margin:0 8px 0 0">−${p.off}%</em><b>${inr(p.price)}</b><br><small style="color:var(--mut)">M.R.P.: <s>${inr(p.mrp)}</s> · Inclusive of all taxes</small></div><div class="offers"><b>Offers for you</b><span>🏷 10% instant discount on card payments (up to ₹1,000)</span><span>🏷 No-cost EMI on orders above ₹3,000</span></div><b>About this item</b><ul>${p.desc.map(x=>`<li>${x}</li>`).join("")}</ul><b>Ratings</b><div class="dist">${dist(p.rating).map((v,i)=>`<div><span>${5-i} star</span><span class="b"><i style="width:${v}%"></i></span><span>${v}%</span></div>`).join("")}</div></div>
 <div class="bb"><div class="pr"><b>${inr(p.price)}</b></div><small>${p.price>=499?"FREE delivery":"Delivery ₹49"} <b>${d}</b><br>Deliver to ${pin}</small><span class="stock">In stock</span><select id="pq" aria-label="Quantity">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<option>${n}</option>`).join("")}</select><button class="btn" data-add="${p.id}">Add to bag</button><button class="btn acc" data-buy="${p.id}">Buy now</button><button class="btn ghost" data-w="${p.id}">♥ Save to wishlist</button><small>🔒 Secure transaction · 7-day returns</small></div></div>
 <div class="more">${row("Customers also viewed","More in "+p.cat,"",PRODUCTS.filter(x=>x.cat==p.cat&&x.id!=p.id).slice(0,8))}</div>`;
 $("#modal").hidden=false;$("#modal").scrollTop=0;document.body.style.overflow="hidden"}
const closeM=()=>{$("#modal").hidden=true;document.body.style.overflow="";render()};
function checkout(){closeAll();const t=totals()[2];$("#mc").className="mc co";$("#mc").innerHTML=`<button class="x" data-closem>✕</button><h2>Checkout</h2><form id="cf"><input type="text" required placeholder="Full name"><input type="tel" required placeholder="Mobile number" pattern="[0-9]{10}"><input type="text" required placeholder="Address (house, street, area)"><input type="text" required placeholder="Pincode" pattern="[0-9]{6}"><fieldset><legend>Payment method</legend><label><input type="radio" name="pm" checked>UPI</label><label><input type="radio" name="pm">Credit / Debit card</label><label><input type="radio" name="pm">Cash on delivery</label></fieldset><div class="row t"><span>Order total</span><b>${inr(t)}</b></div><button class="btn acc full">Place order</button></form>`;
 $("#modal").hidden=false;document.body.style.overflow="hidden";
 $("#cf").onsubmit=e=>{e.preventDefault();const id="LM"+Date.now().toString().slice(-8);cart={};sv("cart",cart);drawCart();$("#mc").innerHTML=`<button class="x" data-closem>✕</button><div class="ok"><div>✓</div><h2>Order placed!</h2><p>Your order <b>${id}</b> is confirmed.<br>Thank you for shopping with Lumora.</p><br><button class="btn" data-closem data-home2>Continue shopping</button></div>`}}
// static sections
$("#pin").textContent=pin;$("#scat").innerHTML=CATS.map(c=>`<option value="${c}">${c=="All"?"All departments":c}</option>`).join("");
$("#dlist").innerHTML=CATS.map(c=>`<button data-show="${c}"><span class="t">${c=="All"?"":im(U(CATID[c],100),c)}</span>${c=="All"?"All products":c}</button>`).join("");
$("#cc").innerHTML=CATS.slice(1).map(c=>`<button class="cx" data-show="${c}">${im(U(CATID[c],500),c)}<span>${c}<em>Explore →</em></span></button>`).join("");
$("#chips").innerHTML=[["Under ₹500","All","0-500",0],["Electronics deals","Electronics","",0],["Rated 4★ & above","All","",4],["Premium picks","All","10000-999999",0]].map(c=>`<button class="chip" data-show="${c[1]}" data-price="${c[2]}" data-rate="${c[3]}">${c[0]}<span>›</span></button>`).join("");
// search
const q=$("#q"),sug=$("#sug");let si=-1;
function suggest(){const v=q.value.trim();if(!v){sug.hidden=true;return}
 const m=PRODUCTS.map(p=>[p,score(p,v)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]);
 sug.innerHTML=m.length?m.map(p=>`<li data-id="${p.id}"><span class="t">${pimg(p,0,80)}</span><span>${p.name}</span><small>${p.cat}</small></li>`).join(""):`<li style="color:var(--mut)">No matches for “${v}”</li>`;sug.hidden=false;si=-1}
q.addEventListener("input",suggest);
q.addEventListener("keydown",e=>{const li=$$("#sug li[data-id]");if(e.key=="ArrowDown"||e.key=="ArrowUp"){e.preventDefault();si=(si+(e.key=="ArrowDown"?1:-1)+li.length)%li.length;li.forEach((l,i)=>l.classList.toggle("on",i==si))}else if(e.key=="Enter"&&si>=0&&li[si]){e.preventDefault();sug.hidden=true;openP(li[si].dataset.id)}else if(e.key=="Escape")sug.hidden=true});
$("#sf").onsubmit=e=>{e.preventDefault();sug.hidden=true;show($("#scat").value,q.value.trim())};
// events
document.addEventListener("click",e=>{const T=e.target,c=s=>T.closest(s);if(!c(".search"))sug.hidden=true;
 let x;
 if(x=c("[data-add]")){add(x.dataset.add,c(".bb")?+$("#pq").value:1);toast("Added to your bag ✓");return}
 if(x=c("[data-buy]")){add(x.dataset.buy,+$("#pq").value);checkout();return}
 if(x=c("[data-w]")){const id=+x.dataset.w;wish=wish.includes(id)?wish.filter(v=>v!=id):[...wish,id];sv("wish",wish);x.classList.toggle("on");$("#wcnt").textContent=wish.length;$("#wcnt").hidden=!wish.length;toast(wish.includes(id)?"Saved to wishlist ♥":"Removed from wishlist");return}
 if(x=c("[data-q]")){const[i,d]=x.dataset.q.split(":");add(i,+d);return}
 if(x=c("[data-rm]")){delete cart[x.dataset.rm];sv("cart",cart);drawCart();syncQ();return}
 if(x=c("[data-th]")){const[i,n]=x.dataset.th.split(":");$("#big").innerHTML=pimg(byId(i),+n,720);$$(".thumbs button").forEach((b,j)=>b.classList.toggle("on",j==n));return}
 if(x=c("[data-sc]")){const r=x.closest(".rw").querySelector(".rs");r.scrollBy({left:+x.dataset.sc*r.clientWidth*.8,behavior:"smooth"});return}
 if(c("[data-home2]")){closeM();home();return}
 if(c("[data-closem]")){closeM();return}
 if(c("[data-close]")){closeAll();return}
 if(c("[data-home]")){e.preventDefault();if(!$("#modal").hidden)closeM();home();return}
 if(x=c("[data-show]")){if(!$("#modal").hidden)closeM();closeAll();$("#sort").value=x.dataset.sort||"rel";show(x.dataset.show,"",{price:x.dataset.price,rate:+x.dataset.rate||0});return}
 if(c("[data-go]")){home();setTimeout(()=>$("#rows").scrollIntoView({behavior:"smooth"}),50);return}
 if(T==$("#modal")){closeM();return}
 if((x=c(".card,.opn"))&&!c(".hrt")&&!c("[data-qa]"))openP(x.dataset.id)});
sug.addEventListener("mousedown",e=>{const l=e.target.closest("li[data-id]");if(l){sug.hidden=true;openP(l.dataset.id)}});
document.addEventListener("change",e=>{const n=e.target.name;if(n=="fc"){cat=e.target.value;wl=false;term=""}if(n=="fp")price=e.target.value;if(n=="fr")rate=+e.target.value;if(n)render()});
$("#sort").onchange=render;$("#clear").onclick=()=>{cat="All";term="";rate=0;price="0-0";wl=false;q.value="";render()};
$("#cartBtn").onclick=()=>panel("#drawer",true);$("#deptBtn").onclick=()=>panel("#dept",true);$("#ov").onclick=closeAll;
$("#wishBtn").onclick=()=>{if(!wish.length)return toast("Your wishlist is empty");wl=true;res=true;cat="All";term="";render();scrollTo({top:0})};
$("#openF").onclick=()=>panel("#side",true);$("#closeF").onclick=$("#applyF").onclick=()=>panel("#side",false);
$("#loc").onclick=()=>{const v=prompt("Enter your delivery pincode or city",pin);if(v&&v.trim()){pin=v.trim();sv("pin",pin);$("#pin").textContent=pin}};
$("#checkout").onclick=checkout;
addEventListener("keydown",e=>{if(e.key=="Escape"){if(!$("#modal").hidden)closeM();closeAll()}});
render();drawCart();

(()=>{const w=$("#sphw"),h=$("#sph"),q=$("#q"),words=['"Flowers"','"Electronics"','"Headphones"','"Sneakers"','"Coffee"'];let i=0;if(!w||!h||!q)return;const sync=()=>h.classList.toggle("hide",q.value.length>0||document.activeElement===q);q.addEventListener("input",sync);q.addEventListener("focus",sync);q.addEventListener("blur",sync);setInterval(()=>{if(h.classList.contains("hide"))return;i=(i+1)%words.length;w.textContent=words[i];w.style.animation="none";void w.offsetWidth;w.style.animation=""},2400)})();

const RAZORPAY_KEY_ID = "rzp_test_REPLACE_ME";
document.getElementById("checkout")?.addEventListener("click", () => {
  const total = Object.entries(cart).reduce((sum, [id, q]) => sum + ((byId[id]?.price || 0) * q), 0);
  if (!total) return;
  if (typeof Razorpay === "undefined") return alert("Razorpay SDK failed to load. Host on GitHub Pages (HTTPS).");
  const rzp = new Razorpay({
    key: RAZORPAY_KEY_ID,
    amount: Math.round(total * 100),
    currency: "INR",
    name: "Lumora",
    description: "Order Payment",
    handler: (res) => {
      alert("Payment successful! ID: " + res.razorpay_payment_id);
      Object.keys(cart).forEach(k => delete cart[k]);
      localStorage.removeItem("mk.cart");
      location.reload();
    },
    theme: { color: "#4f46e5" }
  });
  rzp.open();
});
