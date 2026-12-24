const NEWS=[["OFFER","Business Website $120 + Free .co.zw Domain","Five slots available this week. Deposit 50%, balance when live."],["NEW","School and Stock Systems Available","View full student, fees, till, stock and report pages in Examples."],["BUSINESS","Clear Prices Win Customers","Customers order faster when services, photos and prices are easy to find."]];
document.addEventListener("DOMContentLoaded",()=>{
 const h=NEWS.map(n=>`<div class="card"><span class="badge">${n[0]}</span><h3>${n[1]}</h3><p>${n[2]}</p></div>`).join("");
 if(document.getElementById("newsList"))newsList.innerHTML=`<div class="grid">${h}</div>`;
 if(document.getElementById("newsPreview"))newsPreview.innerHTML=h;
 const r=document.getElementById("reviewsFaq");
 if(r)r.innerHTML=`<h2>What Customers Say</h2><div class="grid"><div class="card">⭐⭐⭐⭐⭐<p>Customers now see prices and book on WhatsApp without calling first.</p><b>Salon Owner, Harare</b></div><div class="card">⭐⭐⭐⭐⭐<p>Stock reports show exactly what sold each day.</p><b>Shop Owner, Mbare</b></div><div class="card">⭐⭐⭐⭐⭐<p>Fees balances are clear for every learner.</p><b>School Administrator, Chitungwiza</b></div></div>
 <h2>Questions</h2><div class="card"><b>Do I own my website?</b><p>Yes. Your domain is registered in your name.</p><b>How do I pay?</b><p>50% deposit, balance when the work is live and approved.</p><b>Do you train us?</b><p>Yes, training and WhatsApp support are included.</p></div>`;
});