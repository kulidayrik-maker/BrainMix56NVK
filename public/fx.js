/* BrainMix FX — візуальні ефекти: зорі, 3D-картки, рівні, «круто» усіма мовами */
document.head.insertAdjacentHTML('beforeend',`<style>
#v>*{animation:rin .5s cubic-bezier(.2,.8,.2,1) both}#v>*:nth-child(2){animation-delay:.06s}#v>*:nth-child(3){animation-delay:.12s}@keyframes rin{from{opacity:0;transform:translateY(16px) scale(.98)}}
.tile,.it,.mode{transform-style:preserve-3d;will-change:transform}
.tile{position:relative;overflow:hidden}.tile:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,#fff3 50%,transparent 70%);transform:translateX(-130%);transition:.8s;pointer-events:none}.tile:hover:after{transform:translateX(130%)}
.btn.p{background-image:linear-gradient(90deg,#8b6cff,#4f8cff,#35c9ff,#8b6cff);background-size:250% 100%;animation:sh 7s linear infinite}@keyframes sh{to{background-position:250% 0}}
.card{position:relative}.card:before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;background:linear-gradient(140deg,#ffffff40,transparent 40%,#8b6cff55);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
nav{position:sticky;top:6px;z-index:5;background:#0a0f20cc;backdrop-filter:blur(14px);padding:8px;border-radius:18px;border:1px solid #ffffff14}
.logo i{background-size:200%;animation:sh 5s linear infinite;background-image:linear-gradient(90deg,#a694ff,#35c9ff,#a694ff)}
#cool{transition:opacity .25s;min-height:38px}.big{text-shadow:0 0 30px #8b6cff88}.chip,.pill{backdrop-filter:blur(6px)}
</style>`);
(()=>{const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;z-index:-1;pointer-events:none';document.body.prepend(c);const x=c.getContext('2d');let W,H,S=[];
 const R=()=>{W=c.width=innerWidth;H=c.height=innerHeight;S=Array.from({length:Math.min(130,W/8)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.3,v:Math.random()*.3+.05,p:Math.random()*6}))};R();addEventListener('resize',R);
 (function f(t){x.clearRect(0,0,W,H);S.forEach(s=>{s.y-=s.v;if(s.y<0)s.y=H;x.globalAlpha=.35+.45*Math.sin(t/700+s.p);x.fillStyle='#cfd8ff';x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()});requestAnimationFrame(f)})(0)})();
document.addEventListener('pointermove',ev=>{const t=ev.target.closest&&ev.target.closest('.tile,.it,.mode');document.querySelectorAll('.tilt').forEach(n=>{if(n!==t){n.classList.remove('tilt');n.style.transform=''}});
 if(!t||ev.pointerType==='touch')return;const r=t.getBoundingClientRect(),px=(ev.clientX-r.left)/r.width-.5,py=(ev.clientY-r.top)/r.height-.5;t.classList.add('tilt');t.style.transform=`perspective(700px) rotateX(${-py*10}deg) rotateY(${px*12}deg) translateY(-4px)`});
const CO=['Дуже круто','So cool','Trop cool','Sehr cool','Muy genial','Molto figo','Muito legal','めっちゃすごい','완전 멋져','太酷了','Çok havalı','رائع جدًا','Πολύ ωραίο','Bardzo fajnie','Foarte tare','Echt gaaf','Jättecoolt','Kjempekult','Mega fedt','Todella siistiä','Nagyon menő','ממש מגניב','เจ๋งมาก','Cực ngầu','Keren banget','Astig na astig','Много яко','Баш кул!'];let ci=0,LV=null;
setInterval(()=>{const d=document.getElementById('cool');if(d){d.style.opacity=0;setTimeout(()=>{d.textContent='✨ '+CO[++ci%CO.length]+' ✨';d.style.opacity=1},250)}},2300);
const _h=head;head=function(){_h();if(S.me){const l=Math.floor(S.me.xp/100)+1;if(LV!==null&&l>LV){boom();tst('🎉 Новий рівень '+l+'!')}LV=l}else LV=null};
