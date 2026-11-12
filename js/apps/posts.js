App.posts=(()=>{
 const W='posts';
 let list=[],err='';
 const name=()=>String(App.cfg.statusCafe||'').trim().replace(/^@/,'');
 const fmt=d=>{const x=new Date(d);return isNaN(x)?'':x.toLocaleString([],{dateStyle:'medium',timeStyle:'short'})};
 const text=h=>new DOMParser().parseFromString(String(h||''),'text/html').body.textContent.trim();
 async function load(){
  const n=name();
  if(!n){list=[];err='No posts yet.';draw();return}
  try{
   const r=await fetch('https://status.cafe/users/'+encodeURIComponent(n)+'.atom',{cache:'no-store'});
   if(!r.ok)throw new Error('Could not load posts ('+r.status+').');
   const x=new DOMParser().parseFromString(await r.text(),'application/xml');
   list=[...x.querySelectorAll('entry')].map(e=>({t:text(e.querySelector('content')&&e.querySelector('content').textContent),d:(e.querySelector('published')||e.querySelector('updated')||{}).textContent})).filter(p=>p.t);
   err=list.length?'':'No posts yet.';
  }catch(e){list=[];err=e.message||'Could not load posts.'}
  draw();
 }
 function draw(){
  const b=$('#pl');if(!b)return;
  b.innerHTML=list.length?list.map(p=>`<article class="po"><header><b>${esc(fmt(p.d))}</b></header><p>${esc(p.t)}</p></article>`).join(''):`<p class="msg">${esc(err||'Loading...')}</p>`;
 }
 function ui(){
  if(App.wm.wins[W]){App.wm.raise(W);return}
  const w=App.wm.open(W,'Posts',{left:'calc((100vw - 212px) * .58 + 6px)',top:'5vh',width:'calc((100vw - 212px) * .42 - 18px)',height:'calc(100vh - 100px)'},0,'assets/icons/posts.png');
  w.body.innerHTML='<div class="ex"><div class="cmd"><button id="pr">Refresh</button><button id="pm">Leave a message</button></div><div class="view" id="pl"><p class="msg">Loading...</p></div></div>';
  $('#pr',w.body).onclick=load;
  $('#pm',w.body).onclick=()=>App.msg.ui();
  load();
 }
 return{ui,load};
})();
