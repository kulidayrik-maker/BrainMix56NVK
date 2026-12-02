/* Mindo SOUND + FX — звуки, музика й ефекти (все синтезується в браузері, без файлів) */
document.head.insertAdjacentHTML('beforeend',`<style>
.shk{animation:shk .45s}@keyframes shk{20%{transform:translateX(-12px)}40%{transform:translateX(10px)}60%{transform:translateX(-7px)}80%{transform:translateX(5px)}}
.hot{color:#ff647a!important;border-color:#ff647a!important;animation:hot .5s infinite alternate}@keyframes hot{to{transform:scale(1.18)}}
.fly{position:fixed;z-index:12;pointer-events:none;font-weight:950;font-size:30px;color:#ffd76a;text-shadow:0 2px 10px #000;transform:translateX(-50%);animation:fly 1.1s ease-out forwards}@keyframes fly{to{transform:translate(-50%,-100px);opacity:0}}
.rn{position:fixed;top:-50px;z-index:11;pointer-events:none;animation:rn linear forwards}@keyframes rn{to{transform:translateY(112vh) rotate(540deg)}}
.bp{position:fixed;width:9px;height:9px;border-radius:50%;z-index:12;pointer-events:none;transition:transform .7s ease-out,opacity .7s}
.hitf{animation:hitf .55s}@keyframes hitf{30%{filter:brightness(2.4) saturate(3);transform:scale(1.18) rotate(-7deg)}60%{transform:scale(.95) rotate(4deg)}}
.chest{font-size:60px!important;justify-content:center;min-height:150px!important;animation:bob 1.6s ease-in-out infinite;transition:.15s}.chest:nth-child(2){animation-delay:.25s}.chest:nth-child(3){animation-delay:.5s}.chest:hover{transform:scale(1.1) rotate(-3deg)}@keyframes bob{50%{translate:0 -9px}}
#snd{position:fixed;left:12px;bottom:12px;z-index:9;display:flex;gap:8px}#snd button{width:42px;height:42px;border-radius:50%;border:1px solid #ffffff2a;background:#0a0f20cc;backdrop-filter:blur(8px);color:#fff;font-size:19px;cursor:pointer}#snd button.off{opacity:.45}
</style>`);
window.FX=(()=>{
 const bg=new Audio('/serene-echoes.mp3'),clickAudio=new Audio('/button-click.mp3');bg.loop=true;bg.preload='auto';bg.volume=.22;clickAudio.preload='auto';clickAudio.volume=.32;
 let C,mg,mb,noise,on=localStorage.bmS!=='0',mus=localStorage.bmM!=='0',relaxOn=localStorage.bmRelax==='1',cur=false,timer,step=0,nxt=0;
 const N=s=>261.63*2**(s/12);
 const ctx=()=>{try{if(!C){C=new(window.AudioContext||window.webkitAudioContext)();mg=C.createGain();mg.gain.value=.9;mg.connect(C.destination);mb=C.createGain();mb.gain.value=.55;mb.connect(mg);
  const n=C.sampleRate>>1,b=C.createBuffer(1,n,C.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;noise=b}
  if(C.state==='suspended')C.resume();return C}catch{return null}};
 const tone=(f,t,d,ty='sine',v=.15,to=0,dest)=>{const c=ctx();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(dest||mg);o.start(t);o.stop(t+d+.05)};
 const hiss=(t,d,v=.2,dest)=>{const c=ctx();if(!c)return;const s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();s.buffer=noise;f.type='highpass';f.frequency.value=dest?6000:700;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(dest||mg);s.start(t);s.stop(t+d)};
 const SND={
  ok:t=>[0,4,7,12].forEach((s,i)=>tone(N(s+12),t+i*.07,.2,'triangle',.18)),
  no:t=>{tone(230,t,.4,'sawtooth',.12,80);tone(170,t+.12,.35,'square',.05,60)},
  tick:t=>tone(1000,t,.06,'square',.05),
  click:t=>tone(700,t,.05,'triangle',.07,480),
  next:t=>{tone(300,t,.28,'sine',.1,950);hiss(t,.2,.05)},
  join:t=>[0,7].forEach((s,i)=>tone(N(s+12),t+i*.1,.16,'triangle',.12)),
  coin:t=>{tone(N(23),t,.08,'square',.08);tone(N(28),t+.08,.32,'square',.08)},
  chest:t=>{tone(180,t,.42,'sawtooth',.05,1200);[12,16,19,24,28].forEach((s,i)=>tone(N(s+12),t+.38+i*.06,.22,'triangle',.1))},
  bomb:t=>{hiss(t,.7,.4);tone(130,t,.7,'sawtooth',.22,28)},
  steal:t=>{[7,3,0].forEach((s,i)=>tone(N(s),t+i*.13,.14,'square',.07));tone(N(12),t+.45,.25,'triangle',.1)},
  swap:t=>{tone(300,t,.25,'sine',.13,900);tone(900,t+.25,.25,'sine',.13,300)},
  hit:t=>{hiss(t,.18,.45);tone(190,t,.28,'square',.16,45)},
  win:t=>[0,4,7,12,7,12,16].forEach((s,i)=>tone(N(s+12),t+i*.12,.32,'triangle',.18))
 };
 const MP={
  lobby:{bpm:92,hat:0,bass:[0,,0,,5,,5,,7,,7,,5,,3,],lead:[12,,16,,19,,16,,14,,17,,21,,17,]},
  quiz:{bpm:134,hat:1,bass:[0,0,,0,0,0,,0,3,3,,3,5,5,,5],lead:[24,,19,,22,,19,,24,,19,,26,,22,]},
  relax:{bpm:64,hat:0,bass:[0,,,,,7,,,,,5,,,,,3],lead:[12,,,16,,,19,,,16,,,14,,,12],bassVol:.07,leadVol:.026,leadWave:'sine',bassWave:'sine',leadLength:1.9}
 };
 const sched=()=>{const p=MP[cur];if(!p||!C)return;const d=60/p.bpm/2;
  while(nxt<C.currentTime+.25){const i=step%16,b=p.bass[i],l=p.lead[i];
   if(b!=null)tone(N(b-12),nxt,d*1.8,p.bassWave||'triangle',p.bassVol||.24,0,mb);if(l!=null)tone(N(l),nxt,d*(p.leadLength||1.5),p.leadWave||'square',p.leadVol||.04,0,mb);if(p.hat&&i%2)hiss(nxt,.05,.06,mb);step++;nxt+=d}};
 const fxe=(cls,txt,x,y)=>{const s=document.createElement('span');s.className=cls;s.textContent=txt;s.style.left=x+'px';s.style.top=y+'px';document.body.append(s);setTimeout(()=>s.remove(),1200)};
 const mid=el=>{const r=(el||document.body).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
 const F={
  snd(k){if(!on)return;if(k==='click'){clickAudio.currentTime=0;clickAudio.play().catch(()=>{});return}const c=ctx();if(c&&SND[k])SND[k](c.currentTime)},
  music(k){if(!on||!mus){cur=false;bg.pause();return}cur='ambient';bg.volume=relaxOn?.12:.22;if(bg.paused)bg.play().catch(()=>{})},
  shake(el){if(!el)return;el.classList.remove('shk');void el.offsetWidth;el.classList.add('shk')},
  float(txt,el){const[x,y]=mid(el);fxe('fly',txt,x,y)},
  burst(el){const[x,y]=mid(el);for(let i=0;i<16;i++){const d=document.createElement('span');d.className='bp';d.style.cssText=`left:${x}px;top:${y}px;background:hsl(${Math.random()*360} 90% 60%)`;document.body.append(d);
   const a=Math.random()*6.28,k=50+Math.random()*80;requestAnimationFrame(()=>{d.style.transform=`translate(${Math.cos(a)*k}px,${Math.sin(a)*k}px)`;d.style.opacity=0});setTimeout(()=>d.remove(),800)}},
  rain(em,n=24){for(let i=0;i<n;i++){const s=document.createElement('span');s.className='rn';s.textContent=em;
   s.style.cssText=`left:${Math.random()*100}vw;font-size:${20+Math.random()*26}px;animation-duration:${1.4+Math.random()*1.6}s;animation-delay:${Math.random()*.5}s`;document.body.append(s);setTimeout(()=>s.remove(),4000)}},
  hit(el,dmg){if(!el)return;el.classList.remove('hitf');void el.offsetWidth;el.classList.add('hitf');F.float('-'+dmg+' ❤️',el);F.snd('hit')},
  chest(r){if(!r)return;const m={g:['coin','🪙'],bomb:['bomb','💥'],steal:['steal','🕵️'],swap:['swap','🔄'],x2:['win','💎']}[r.t]||['coin','🪙'];
   F.snd('chest');setTimeout(()=>{F.snd(m[0]);F.rain(m[1],r.t==='g'?Math.min(45,10+Math.round((r.v||0)/5)):22)},520)}
 };
 const ui=()=>{const d=document.createElement('div');d.id='snd';d.innerHTML='<button id=s1 title="Звуки"></button><button id=s2 title="Музичний супровід"></button><button id=s3 title="Спокійна фонова музика" aria-label="Спокійна фонова музика">🌿</button>';document.body.append(d);
  const up=()=>{s1.textContent=on?'🔊':'🔇';s1.classList.toggle('off',!on);s2.textContent='🎵';s2.classList.toggle('off',!mus||!on);s3.classList.toggle('off',!relaxOn||!on||!mus)};up();
  s1.onclick=()=>{on=!on;localStorage.bmS=on?'1':'0';if(!on)F.music(false);else F.music('ambient');up();F.snd('click')};
  s2.onclick=()=>{mus=!mus;localStorage.bmM=mus?'1':'0';if(!mus)F.music(false);else F.music('ambient');up()};
  s3.onclick=()=>{relaxOn=!relaxOn;localStorage.bmRelax=relaxOn?'1':'0';if(mus&&on)bg.volume=relaxOn?.12:.22;up()}};
 document.addEventListener('click',e=>{ctx();if(e.target.closest('nav button,.btn,.tile,.mode,.it'))F.snd('click')},true);
 ui();document.addEventListener('pointerdown',()=>{if(on&&mus&&bg.paused)F.music('ambient')},{once:true});return F})();
