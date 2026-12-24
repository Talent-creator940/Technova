const PRODUCTS=[
{id:1,cat:"Websites",name:"Business Website",price:120,img:"photo-1467232004584-a241de8bcf5d",desc:"6 pages, prices, photos, WhatsApp ordering, Google location"},
{id:2,cat:"Websites",name:"Online Shop",price:200,img:"photo-1441986300917-64674bd600d8",desc:"Products, cart, EcoCash, delivery and lay-bye"},
{id:3,cat:"Systems",name:"Stock Management + POS",price:300,img:"photo-1556740738-b6a63e27c4df",desc:"Till, stock control, receipts, daily reports",demo:"stock"},
{id:4,cat:"Systems",name:"School Management System",price:350,img:"photo-1580582932707-520aed937b7b",desc:"Students, fees, marks, parent messages",demo:"school"},
{id:5,cat:"Websites",name:"Salon / Barber Booking Website",price:120,img:"photo-1560066984-138dadb4c035",desc:"Services, prices, gallery, WhatsApp booking"},
{id:6,cat:"Domains",name:".co.zw Domain",price:5,img:"photo-1639762681485-074b7f938ba0",desc:"Registered in your name for 1 year"},
{id:7,cat:"Security",name:"Business Security Audit",price:120,img:"photo-1563013544-824ae1b704d3",desc:"Passwords, accounts, WiFi, backup, written report"},
{id:8,cat:"Design",name:"Logo + Business Card",price:35,img:"photo-1626785774573-4b799315345d",desc:"Logo options, print-ready card, WhatsApp profile"}];
let cart=[];
function productCard(p){return `<div class="card"><img class="cover" src="https://images.unsplash.com/${p.img}?auto=format&fit=crop&w=800&q=80" onerror="this.onerror=null;this.src='https://image.pollinations.ai/prompt/${encodeURIComponent(p.name+" Zimbabwe business")}?width=800&height=600&nologo=true'"><small>${p.cat}</small><h3>${p.name}</h3><p>${p.desc}</p><p class="price">$${p.price}</p><button class="btn primary" onclick="addCart(${p.id})">Add to Cart</button>${p.demo?`<button class="btn gold" onclick="openSystem('${p.demo}','dashboard')">Try Live System</button>`:`<button class="btn" onclick="showPage('catalog')">See Example</button>`}</div>`}
function renderShop(cat="All",q=""){document.getElementById("shopGrid").innerHTML=PRODUCTS.filter(p=>(cat==="All"||p.cat===cat)&&(p.name+p.cat+p.desc).toLowerCase().includes(q.toLowerCase())).map(productCard).join("")||"<p>No product found. WhatsApp us.</p>"}
function filterShop(q){const s=document.querySelector(".chip.sel");renderShop(s?s.textContent:"All",q)}
function setFilter(btn,cat){document.querySelectorAll(".chip").forEach(x=>x.classList.remove("sel"));btn.classList.add("sel");renderShop(cat)}
function addCart(id){cart.push(PRODUCTS.find(p=>p.id===id));updateCart();toggleCart(true);toast("Added to cart")}
function removeCart(i){cart.splice(i,1);updateCart()}
function updateCart(){const t=cart.reduce((s,p)=>s+p.price,0);cartCount.textContent=cart.length;cartTotalTop.textContent=t;cartTotal.textContent="Total $"+t;cartItems.innerHTML=cart.length?cart.map((p,i)=>`<p><b>${p.name}</b> $${p.price} <button onclick="removeCart(${i})">✕</button></p>`).join("")+"<p>Deposit 50% EcoCash, balance when live.</p>":"<p>Cart empty</p>"}
function toggleCart(o){document.getElementById("cartDrawer").classList.toggle("open",o)}
function checkoutWA(){if(!cart.length)return toast("Cart empty");wa("Hello Tinashe, I want to order:\n"+cart.map(p=>"- "+p.name+" $"+p.price).join("\n")+"\nTotal $"+cart.reduce((s,p)=>s+p.price,0)+"\nMy business is: ")}
document.addEventListener("DOMContentLoaded",()=>{const cats=["All","Websites","Systems","Domains","Security","Design"];shopFilters.innerHTML=cats.map((c,i)=>`<button class="chip ${i===0?"sel":""}" onclick="setFilter(this,'${c}')">${c}</button>`).join("");homeGrid.innerHTML=PRODUCTS.slice(0,4).map(productCard).join("");renderShop();updateCart()});