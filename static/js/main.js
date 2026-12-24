function wa(t){location.href="https://wa.me/263777647498?text="+encodeURIComponent(t)}
function showPage(id){document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));const e=document.getElementById(id);if(e)e.classList.add("active");scrollTo(0,0)}
function toast(m){const t=document.createElement("div");t.textContent=m;t.style.cssText="position:fixed;top:95px;left:50%;transform:translateX(-50%);background:#0f2a43;color:#fff;padding:10px 16px;border-radius:999px;font-weight:800;z-index:500";document.body.appendChild(t);setTimeout(()=>t.remove(),2400)}
function openPop(h){document.getElementById("tcPopBody").innerHTML=h;document.getElementById("tcOverlay").classList.add("open")}
function closePop(){document.getElementById("tcOverlay").classList.remove("open")}

function calcQuote(){
 const typeEl=document.getElementById("qType");
 if(!typeEl)return 120;
 let total=+typeEl.value;
 if(document.getElementById("qBook")&&qBook.checked)total+=40;
 if(document.getElementById("qPay")&&qPay.checked)total+=80;
 if(document.getElementById("qChat")&&qChat.checked)total+=80;
 if(document.getElementById("qGoogle")&&qGoogle.checked)total+=40;
 if(document.getElementById("qLogo")&&qLogo.checked)total+=35;
 document.getElementById("qTotal").textContent="$"+total;
 document.getElementById("qDeposit").textContent="$"+(total/2);
 document.getElementById("qBalance").textContent="$"+(total/2);
 return total;
}
function sendQuote(){
 const total=calcQuote();
 const type=document.getElementById("qType").selectedOptions[0].text;
 let extras=[];
 if(qBook.checked)extras.push("Online Booking");
 if(qPay.checked)extras.push("EcoCash / Card Payments");
 if(qChat.checked)extras.push("Customer Help Chat");
 if(qGoogle.checked)extras.push("Google Profile");
 if(qLogo.checked)extras.push("Logo + Business Card");
 wa("Hello Tinashe, I built my quote on your website:\nPackage: "+type+"\nExtras: "+(extras.join(", ")||"None")+"\nTotal: $"+total+"\nDeposit today: $"+(total/2)+"\nBalance when live: $"+(total/2)+"\nMy business is: ");
}
function sendDemo(){
 const name=document.getElementById("demoName").value.trim();
 const biz=document.getElementById("demoBiz").value.trim();
 const phone=document.getElementById("demoPhone").value.trim();
 const type=document.getElementById("demoType").value;
 if(!name||!biz)return toast("Enter your name and business name");
 wa("Hello Tinashe, I want a FREE demo in 24 hours.\nName: "+name+"\nBusiness: "+biz+"\nType: "+type+"\nMy WhatsApp: "+phone);
}
function calcDeposit(){
 const el=document.getElementById("dPackage");
 if(!el)return 120;
 const total=+el.value;
 document.getElementById("dToday").textContent="$"+(total/2);
 document.getElementById("dLater").textContent="$"+(total/2);
 return total;
}
function sendDeposit(){
 const total=calcDeposit();
 const pack=document.getElementById("dPackage").selectedOptions[0].text;
 wa("Hello Tinashe, I want to start with deposit.\nPackage: "+pack+"\nDeposit today: $"+(total/2)+"\nBalance when live: $"+(total/2)+"\nMy business is: ");
}

document.addEventListener("DOMContentLoaded",()=>{
 const m=document.getElementById("marquee");
 if(m)m.innerHTML=Array(2).fill(["WEBSITES $120","STOCK POS $300","SCHOOL SYSTEM $350","ONLINE SHOP $200","DOMAIN $5","ECOCASH ACCEPTED"].map(x=>`<span>✦ ${x}</span>`).join("")).join("");
 calcQuote();
 calcDeposit();
});
addEventListener("scroll",()=>{const h=document.documentElement;const p=document.getElementById("progress");if(p)p.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+"%"});
