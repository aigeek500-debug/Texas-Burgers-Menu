const $=s=>document.querySelector(s);
const assetImg=n=>'assets/images/'+n;
const modelBase='assets/models/';
let data;
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function openViewer(title,glb,usdz,note='Rotate the model to inspect it. On a compatible phone, tap “View in AR”.'){
 $('#viewerTitle').textContent=title;$('#viewerNote').textContent=note;
 const mv=$('#modelViewer');mv.removeAttribute('src');mv.removeAttribute('ios-src');mv.src=modelBase+glb;
 if(usdz)mv.setAttribute('ios-src',modelBase+usdz);
 $('#viewer').classList.add('open');$('#viewer').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}
function closeViewer(){$('#viewer').classList.remove('open');$('#viewer').setAttribute('aria-hidden','true');document.body.style.overflow='';const mv=$('#modelViewer');mv.removeAttribute('src');mv.removeAttribute('ios-src');}
$('#viewerClose').addEventListener('click',closeViewer);
$('#viewer').addEventListener('click',e=>{if(e.target.id==='viewer')closeViewer()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeViewer()});
$('#menuToggle').addEventListener('click',()=>$('#nav').classList.toggle('open'));
$('#nav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));
$('#year').textContent=new Date().getFullYear();
fetch('data/menu.json').then(r=>{if(!r.ok)throw new Error('Menu data unavailable');return r.json()}).then(d=>{data=d;render()}).catch(()=>{$('#menuGroups').textContent='The menu could not be loaded. Please refresh the page.'});
function dealCard(d,withImage){
 const image=withImage?`<img class="deal-poster" src="${assetImg('promos/'+d.poster)}" alt="${esc(d.name)} promotional artwork" loading="lazy">`:'';
 return `<article class="deal-card ${withImage?'has-poster':'no-poster'}">${image}<div class="deal-body"><div class="deal-meta"><span>${esc(d.group)}</span><span class="deal-code">${withImage?'FEATURED':'VALUE OFFER'}</span></div><h3>${esc(d.name)}</h3><div class="price">${esc(d.price)}</div><p class="included">${esc(d.items)}</p>${d.note?`<p class="deal-note">${esc(d.note)}</p>`:''}${d.choices?`<div class="deal-choices"><strong>Double Decker combinations</strong><ul>${d.choices.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>`:''}</div></article>`;
}
function render(){
 const cats=[...new Set(data.items.map(i=>i.cat))];
 $('#categoryNav').innerHTML=cats.map((c,i)=>`<button class="cat-link ${i===0?'active':''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
 $('#menuGroups').innerHTML=cats.map(cat=>`<section class="menu-group" id="cat-${cat.replace(/\W/g,'')}"><div class="group-heading"><h3>${esc(cat)}</h3><span>${data.items.filter(i=>i.cat===cat).length.toString().padStart(2,'0')} ITEMS</span></div><div class="food-grid">${data.items.filter(i=>i.cat===cat).map(item=>`<article class="food-card"><div class="food-image"><img src="${assetImg(item.photo)}" alt="${esc(item.name)}" loading="lazy"><span>3D / AR</span></div><div class="food-info"><div>${item.doubleDecker?'<span class="item-tag">DOUBLE DECKER</span>':''}<h4>${esc(item.name)}</h4></div><div class="food-bottom"><div class="price">${esc(item.price)}</div><button data-food="${esc(item.name)}" aria-label="View ${esc(item.name)} in 3D and AR">VIEW MODEL ↗</button></div></div></article>`).join('')}</div></section>`).join('');
 const pictured=data.deals.filter(d=>d.poster);const textOnly=data.deals.filter(d=>!d.poster);
 $('#pictureDealGrid').innerHTML=pictured.map(d=>dealCard(d,true)).join('');
 $('#textDealGrid').innerHTML=textOnly.map(d=>dealCard(d,false)).join('');
 document.querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-cat]').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById('cat-'+b.dataset.cat.replace(/\W/g,'')).scrollIntoView({behavior:'smooth',block:'start'})}));
 document.querySelectorAll('[data-food]').forEach(b=>b.addEventListener('click',()=>{const item=data.items.find(i=>i.name===b.dataset.food);if(item)openViewer(item.name,item.model,item.usdz,'Supplied 3D model matched to this menu item. AR works only on supported devices and browsers.')}));
}
