App.msg=(()=>{
 const W='msg',K='msgLast';
 const ok=()=>{const m=App.cfg.message||{};return !!(m.endpoint&&m.key)};
 function ui(){
  if(App.wm.wins[W]){App.wm.raise(W);return}
  const w=App.wm.open(W,'Leave a message',{left:'calc((100vw - 212px) / 2 - 190px)',top:'16vh',width:'380px',height:'400px'},0,'assets/icons/user.png');
  w.body.innerHTML=`<form class="mf" novalidate><label><span>Name <small>(optional)</small></span><input name="name" maxlength="60" autocomplete="off"></label><label><span>Contact <small>(optional, only if you want a reply)</small></span><input name="email" maxlength="120" autocomplete="off"></label><label>Message<textarea name="message" rows="6" maxlength="1500" required></textarea></label><input class="hp" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="mr"><span class="ms" role="status"></span><button type="submit" class="bt">Send</button></div></form>`;
  const f=$('form',w.body),st=$('.ms',w.body),b=$('.bt',w.body);
  f.onsubmit=async e=>{
   e.preventDefault();
   const d=Object.fromEntries(new FormData(f));
   if(!d.message.trim()){st.textContent='Write something first :)';return}
   if(d.botcheck)return;
   if(!ok()){st.textContent='Messages are not set up yet.';return}
   try{if(Date.now()-(+localStorage.getItem(K)||0)<3e4){st.textContent='Slow down a little :)';return}}catch(x){}
   b.disabled=true;st.textContent='Sending...';
   try{
    const r=await fetch(App.cfg.message.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:App.cfg.message.key,subject:'New message from your website',from_name:'Website',name:d.name||'Anonymous',email:d.email||undefined,message:d.message,botcheck:''})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||j.success===false)throw new Error(j.message||'failed');
    try{localStorage.setItem(K,Date.now())}catch(x){}
    f.reset();st.textContent='Sent! Thank you <3';
   }catch(x){st.textContent='Could not send. Try again later.'}
   b.disabled=false;
  };
  $('textarea',w.body).focus();
 }
 return{ui};
})();
