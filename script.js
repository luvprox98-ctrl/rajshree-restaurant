(()=>{
const WA='919131142099'; // CHANGE: your WhatsApp number (country code + number, no + or spaces)
const $=s=>document.querySelector(s),pg=(location.pathname.split('/').pop()||'index').replace('.html','');
const M=`Starters|Paneer Tikka|Char-grilled cottage cheese in a spiced hung-curd marinade|260|1|🧀
Starters|Hara Bhara Kebab|Spinach and green-pea patties, pan-seared|220|1|🥬
Starters|Crispy Corn|Golden corn tossed with pepper and chaat masala|180|1|🌽
Starters|Chicken Tikka|Tandoori chicken in a saffron-yoghurt marinade|320|0|🍗
Starters|Amritsari Fish Fry|Crisp gram-flour fish with ajwain and lemon|350|0|🐟
Main Course|Dal Makhani|Black lentils slow-cooked overnight with butter and cream|240|1|🍲
Main Course|Shahi Paneer|Cottage cheese in a rich cashew-cream gravy|290|1|🍛
Main Course|Kadhai Paneer|Paneer and capsicum in freshly ground kadhai masala|270|1|🫑
Main Course|Mix Veg|Seasonal vegetables in a home-style onion-tomato masala|210|1|🥕
Main Course|Butter Chicken|Tandoori chicken in a velvety tomato-butter sauce|340|0|🍗
Main Course|Mutton Rogan Josh|Kashmiri-style slow-cooked mutton curry|420|0|🍖
Breads|Butter Naan|Soft tandoor-baked bread brushed with butter|50|1|🫓
Breads|Garlic Naan|Naan topped with roasted garlic and coriander|70|1|🧄
Breads|Tandoori Roti|Whole-wheat bread from the clay oven|25|1|🫓
Breads|Lachha Paratha|Flaky, layered whole-wheat paratha|55|1|🥖
Rice & Biryani|Veg Dum Biryani|Basmati layered with vegetables, sealed and slow-cooked|250|1|🍚
Rice & Biryani|Chicken Dum Biryani|Hyderabadi-style biryani with tender chicken|320|0|🍛
Rice & Biryani|Jeera Rice|Basmati tempered with cumin and ghee|140|1|🍚
Chinese|Veg Hakka Noodles|Wok-tossed noodles with crunchy vegetables|190|1|🍜
Chinese|Chilli Paneer|Crispy paneer in a fiery garlic-soy glaze|250|1|🌶️
Chinese|Chicken Manchurian|Fried chicken in a tangy Indo-Chinese gravy|280|0|🥘
Desserts|Gulab Jamun|Two warm milk dumplings in cardamom syrup|90|1|🍡
Desserts|Rasmalai|Soft paneer discs in saffron milk|120|1|🍮
Desserts|Gajar Halwa|Slow-cooked carrot pudding with nuts|140|1|🥕
Desserts|Kulfi Falooda|Pistachio kulfi with rose syrup and vermicelli|130|1|🍨
Beverages|Masala Chai|Ginger-cardamom tea, brewed strong|40|1|☕
Beverages|Sweet Lassi|Thick chilled yoghurt drink|90|1|🥛
Beverages|Fresh Lime Soda|Sweet, salted or mixed|70|1|🍋
Beverages|Mango Shake|Alphonso mango blended with ice cream|110|1|🥭`.split('\n').map(l=>{const[c,n,d,p,v,e]=l.split('|');return{c,n,d,p:+p,v:v=='1',e}});
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;600&family=Rozha+One&display=swap">');
const L=[['index.html','Home'],['menu.html','Menu'],['about.html','Our story'],['contact.html','Book a table']];
$('#hd').innerHTML=`<div class="wrap nav"><a class="logo" href="index.html">🪔 Rajshree</a><button id="burger" aria-label="Open menu">☰</button><nav>${L.map(([h,t])=>`<a href="${h}" class="${h.startsWith(pg)?'on':''}">${t}</a>`).join('')}</nav></div>`;
$('#burger').onclick=()=>$('nav').classList.toggle('open');
$('#ft').innerHTML=`<div class="wrap"><div class="grid"><div><h3>Rajshree Restaurant</h3>North Indian, tandoor and Indo-Chinese cooking, made fresh since 2008.</div><div><h3>Open daily</h3>Mon–Fri: 11:30 am – 11:00 pm<br>Sat–Sun: 11:30 am – 11:30 pm</div><div><h3>Find us</h3>Main Market Road, Your City<br>+91 91311 42099<br>hello@rajshreerestaurant.in</div></div><div class="copy">© ${new Date().getFullYear()} Rajshree Restaurant. All rights reserved.</div></div>`;
const row=i=>`<li><span class="e">${i.e}</span><div class="i"><b><span class="tag ${i.v?'':'nv'}" title="${i.v?'Vegetarian':'Non-vegetarian'}"></span>${i.n}</b><small>${i.d}</small></div><div class="r"><span>₹${i.p}</span><button class="btn alt" data-n="${i.n}">Add</button></div></li>`;
const sp=i=>`<div class="box"><span class="big">${i.e}</span><h3>${i.n}</h3><p>${i.d}</p><p><b style="color:var(--rani)">₹${i.p}</b> <button class="btn alt" data-n="${i.n}" style="margin-left:8px">Add</button></p></div>`;
if($('#specials'))$('#specials').innerHTML=['Butter Chicken','Paneer Tikka','Veg Dum Biryani','Gulab Jamun'].map(n=>sp(M.find(i=>i.n==n))).join('');
if($('#list')){
 const cats=['All',...new Set(M.map(i=>i.c))];let cat='All',veg=false;
 $('#tabs').innerHTML=cats.map(c=>`<button data-c="${c}">${c}</button>`).join('');
 const show=()=>{const q=$('#q').value.toLowerCase(),r=M.filter(i=>(cat=='All'||i.c==cat)&&(!veg||i.v)&&(i.n+i.d).toLowerCase().includes(q));
  $('#list').innerHTML=r.map(row).join('');$('#none').hidden=r.length>0;
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.c==cat));$('#veg').classList.toggle('on',veg)};
 $('#tabs').onclick=e=>{if(e.target.dataset.c){cat=e.target.dataset.c;show()}};
 $('#veg').onclick=()=>{veg=!veg;show()};$('#q').oninput=show;show();
}
let C={};try{C=JSON.parse(localStorage.getItem('rj')||'{}')}catch(e){}
document.body.insertAdjacentHTML('beforeend','<button class="btn alt" id="cartbtn">🛒 Order (<span id="cn">0</span>)</button><aside id="cart" aria-label="Your order"></aside>');
const pr=n=>(M.find(i=>i.n==n)||{p:0}).p;
function draw(){
 const k=Object.keys(C).filter(n=>C[n]>0),t=k.reduce((s,n)=>s+pr(n)*C[n],0);
 $('#cn').textContent=k.reduce((s,n)=>s+C[n],0);
 const m=encodeURIComponent('Hello Rajshree, I would like to order:\n'+k.map(n=>`${C[n]} x ${n}`).join('\n')+`\nTotal: ₹${t}`);
 $('#cart').innerHTML=`<button class="btn alt" data-x="1" style="float:right;padding:4px 12px">Close</button><h3>Your order</h3>`+(k.length?k.map(n=>`<div class="line"><span>${n}<br><small>₹${pr(n)} each</small></span><span class="q"><button data-m="${n}" aria-label="Remove one">−</button> ${C[n]} <button data-p="${n}" aria-label="Add one">+</button></span></div>`).join('')+`<h3 style="margin:16px 0">Total ₹${t}</h3><a class="btn" style="position:relative;top:-10px" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${m}">Send order on WhatsApp</a>`:'<p style="margin-top:14px">Nothing here yet. Add a dish from the menu.</p>');
}
document.addEventListener('click',e=>{const t=e.target,d=t.dataset,k=d.n||d.p;
 if(k){C[k]=(C[k]||0)+1;if(d.n){t.textContent='Added';setTimeout(()=>t.textContent='Add',900)}}
 else if(d.m)C[d.m]=Math.max(0,C[d.m]-1);
 else if(t.id=='cartbtn'||d.x)$('#cart').classList.toggle('open');
 else return;
 try{localStorage.setItem('rj',JSON.stringify(C))}catch(e){}
 draw();
});
const f=$('#rf');
if(f){f.elements.d.min=new Date().toISOString().split('T')[0];
 f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
  open(`https://wa.me/${WA}?text=`+encodeURIComponent(`Table reservation at Rajshree\nName: ${v.n}\nPhone: ${v.p}\nDate: ${v.d}\nTime: ${v.t}\nGuests: ${v.g}\nNote: ${v.m||'None'}`),'_blank')}}
draw();
})();
