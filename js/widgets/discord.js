App.discord=(()=>{
 const COL={online:'#43b581',idle:'#faa61a',dnd:'#f04747',offline:'#747f8d'};
 const LBL={online:'Online',idle:'Idle',dnd:'Do Not Disturb',offline:'Offline'};
 const HEAD=['Playing','Streaming','Listening to','Watching','','Competing in'];
 const tints={};let sig='';
 const html=()=>'<section class="gd dc"><div class="gh">Discord</div><div class="gb" id="dcb"><div class="dcl">Loading...</div></div></section>';
 const safe=u=>{try{const x=new URL(u);return x.protocol==='https:'?x.href:''}catch(e){return ''}};
 const avatar=u=>u.avatar?`https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.${u.avatar.startsWith('a_')?'gif':'png'}?size=128`:'https://cdn.discordapp.com/embed/avatars/0.png';
 const asset=(a,k)=>{
  const v=a&&a.assets&&a.assets[k];if(!v)return '';
  if(v.startsWith('mp:external/')){const m=v.match(/^mp:external\/[^/]+\/(https?)\/(.+)$/);return m?safe(m[1]+'://'+m[2]):''}
  if(v.startsWith('mp:'))return safe('https://media.discordapp.net/'+v.slice(3));
  if(v.startsWith('spotify:'))return safe('https://i.scdn.co/image/'+v.slice(8));
  return a.application_id?`https://cdn.discordapp.com/app-assets/${a.application_id}/${v}.png`:'';
 };
 const clock=ms=>{const s=Math.max(0,Math.floor(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return (h?h+':'+String(m).padStart(2,'0'):m)+':'+x};
 const img=(u,c)=>u?`<img class="${c}" src="${esc(u)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.hidden=true">`:'';
 function tint(src,key){
  if(tints[key]){return tints[key]}
  const i=new Image();i.crossOrigin='anonymous';
  i.onload=()=>{try{
   const c=document.createElement('canvas');c.width=c.height=10;
   const x=c.getContext('2d');x.drawImage(i,0,0,10,10);
   const p=x.getImageData(0,0,10,10).data;let r=0,g=0,b=0,n=0;
   for(let k=0;k<p.length;k+=4){const mx=Math.max(p[k],p[k+1],p[k+2]),mn=Math.min(p[k],p[k+1],p[k+2]),w=1+(mx-mn)/16;r+=p[k]*w;g+=p[k+1]*w;b+=p[k+2]*w;n+=w}
   r/=n;g/=n;b/=n;
   const mx=Math.max(r,g,b);if(mx<90){const f=90/Math.max(mx,1);r*=f;g*=f;b*=f}
   tints[key]=`rgb(${r|0},${g|0},${b|0})`;
   const el=$('.dp');if(el)el.style.setProperty('--bn',tints[key]);
  }catch(e){}};
  i.src=src;return '';
 }
 function act(a,d){
  if(a.name==='Spotify'&&d.spotify){
   const s=d.spotify,t=s.timestamps||{};
   return `<div class="dpx"><h6>Listening to Spotify</h6><div class="dpr"><div class="art">${img(safe(s.album_art_url),'l')}</div><div class="dpt2"><b title="${esc(s.song)}">${esc(s.song)}</b><span>by ${esc(s.artist)}</span><span>on ${esc(s.album)}</span></div></div>${t.start&&t.end?`<div class="pw" data-ps="${+t.start}" data-pe="${+t.end}"><div class="pg"><i></i></div><div class="pt"><span data-pc>0:00</span><span>${clock(t.end-t.start)}</span></div></div>`:''}</div>`;
  }
  const big=asset(a,'large_image'),sm=asset(a,'small_image'),st=a.timestamps&&a.timestamps.start;
  return `<div class="dpx"><h6>${esc(HEAD[a.type]||'Playing')}</h6><div class="dpr">${big?`<div class="art">${img(big,'l')}${img(sm,'s')}</div>`:''}<div class="dpt2"><b title="${esc(a.name)}">${esc(a.name)}</b>${a.details?`<span>${esc(a.details)}</span>`:''}${a.state?`<span>${esc(a.state)}</span>`:''}${st?`<span class="el" data-s="${+st}"></span>`:''}</div></div></div>`;
 }
 function render(d){
  const u=d.discord_user,s=d.discord_status,acts=d.activities||[];
  const key=JSON.stringify([u,s,acts,d.spotify]);
  if(key===sig)return;sig=key;
  const custom=acts.find(a=>a.type===4),list=acts.filter(a=>a.type!==4).slice(0,2);
  const av=avatar(u);
  let cs='';
  if(custom&&(custom.state||custom.emoji)){
   const e=custom.emoji,em=e?(e.id?img(`https://cdn.discordapp.com/emojis/${e.id}.${e.animated?'gif':'png'}?size=32`,''):esc(e.name||'')):'';
   cs=`<div class="dps">${em}${custom.state?`<span>${esc(custom.state)}</span>`:''}</div>`;
  }
  const g=u.primary_guild,tag=g&&g.tag&&g.identity_guild_id&&g.badge?`<span class="dpt">${img(`https://cdn.discordapp.com/clan-badges/${g.identity_guild_id}/${g.badge}.png?size=16`,'')}${esc(g.tag)}</span>`:'';
  const dec=u.avatar_decoration_data&&u.avatar_decoration_data.asset?img(`https://cdn.discordapp.com/avatar-decoration-presets/${u.avatar_decoration_data.asset}.png?size=96`,'dec'):'';
  const bn=tint(av,u.id+(u.avatar||''));
  $('#dcb').innerHTML=`<div class="dp"${bn?` style="--bn:${esc(bn)}"`:''}><div class="dpb"></div><div class="dpm"><div class="dav"><img src="${esc(av)}" alt="" onerror="this.hidden=true">${dec}<i style="background:${COL[s]||COL.offline}" title="${esc(LBL[s]||s)}"></i></div><div class="dpi"><div class="dpn"><b>${esc(u.global_name||u.display_name||u.username)}</b>${tag}</div><span class="dpu">${esc(u.username)} &middot; ${esc(LBL[s]||s)}</span>${cs}${list.length?'<hr>'+list.map(a=>act(a,d)).join(''):''}</div></div></div>`;
  tick();
 }
 function tick(){
  const n=Date.now();
  document.querySelectorAll('#dcb [data-s]').forEach(e=>{e.textContent=clock(n-e.dataset.s)+' elapsed'});
  document.querySelectorAll('#dcb .pw').forEach(w=>{
   const a=+w.dataset.ps,b=+w.dataset.pe,c=Math.min(Math.max(n-a,0),b-a);
   $('i',w).style.width=(c/(b-a)*100)+'%';$('[data-pc]',w).textContent=clock(c);
  });
 }
 async function poll(){
  try{
   const r=await fetch('https://api.lanyard.rest/v1/users/'+encodeURIComponent(App.cfg.discordId));
   const j=await r.json();
   if(!j.success)throw new Error('no data');
   render(j.data);
  }catch(e){if(!$('.dp'))$('#dcb').innerHTML='<div class="dcl">Status unavailable.</div>'}
 }
 const start=()=>{poll();setInterval(poll,2e4);setInterval(tick,1e3)};
 return{html,start};
})();
