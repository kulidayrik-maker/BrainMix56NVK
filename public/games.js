/* BrainMix — 10 міні-ігор */
document.head.insertAdjacentHTML('beforeend',`<style>
.mg{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.mc{min-height:92px;border-radius:14px;background:linear-gradient(135deg,#8b6cff,#4f8cff);display:flex;align-items:center;justify-content:center;text-align:center;padding:6px;font-size:12px;font-weight:700;cursor:pointer;transition:.2s}.mc:before{content:'?';font-size:32px}.mc span{display:none}.mc.up{background:#1e2a4a}.mc.up:before{display:none}.mc.up span{display:block}.mc.hit{background:#39db8a40;outline:2px solid var(--g)}
.sky{position:relative;height:340px;overflow:hidden;border-radius:16px;background:linear-gradient(#0b1b3a,#1e4a8a)}.bl{position:absolute;bottom:-80px;width:23%;min-height:64px;padding:8px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;display:flex;align-items:center;justify-content:center;text-align:center;font-size:13px;font-weight:800;cursor:pointer;color:#fff;animation:rise linear forwards;box-shadow:inset -6px -8px 14px #0004}@keyframes rise{to{transform:translateY(-450px)}}
.sg{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:340px;margin:16px auto}.sp{height:130px;border-radius:20px;cursor:pointer;opacity:.45;transition:.1s}.sp.lt{opacity:1;transform:scale(1.06);box-shadow:0 0 40px #fff8}
.arena{position:relative;height:340px;border-radius:16px;background:#0c1224;overflow:hidden;touch-action:manipulation}.tg{position:absolute;border-radius:50%;background:radial-gradient(#fff 0 12%,#e21b3c 13% 35%,#fff 36% 55%,#e21b3c 56%);cursor:crosshair;animation:pop .2s}
.sch{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;max-width:420px;margin:14px auto}.sch button{height:62px;border-radius:14px;border:1px solid #fff2;background:#ffffff10;color:var(--t);font:inherit;font-size:22px;font-weight:900;cursor:pointer}.sch .ok{background:#39db8a40;opacity:.5}.sch .no{background:#ff647a60}
.lad{display:flex;gap:6px;margin:12px 0;flex-wrap:wrap}.lad span{width:32px;height:32px;border-radius:50%;background:#ffffff12;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px}.lad .dn{background:var(--g);color:#031}.lad .cu{background:var(--y);color:#310;transform:scale(1.15)}
@media(max-width:600px){.mg{grid-template-columns:repeat(3,1fr)}}</style>`);
let GS='all',FIN=0,ESC_KEY=null;const TMS=[],z=ms=>new Promise(r=>setTimeout(r,ms)),rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const ti=(f,ms)=>{const i=setInterval(f,ms);TMS.push(i);return i};
function GCL(){TMS.forEach(clearInterval);TMS.length=0;if(ESC_KEY){document.removeEventListener('keydown',ESC_KEY);ESC_KEY=null}window.esMove=null;window.esTap=null}
const pool=()=>GS==='all'?qpool():(S.d.q[GS]||[]).flat();
const pickq=n=>shuf(pool()).slice(0,n);
const GAMES=[['memo','🧩','Мемо-пари','Знайди питання та відповідь',270],['ball','🎈','Кульки','Лопай правильну кульку',200],['tf','✅','Правда чи ні','40 секунд — швидко!',140],['math','➗','Математичний спринт','60 секунд прикладів',30],['simon','🧠','Simon','Запам’ятай послідовність',330],['aim','🎯','Мішені','Влучай у цілі',0],['type','⌨️','Швидкий друк','Набирай слова',180],['schulte','🔢','Таблиця чисел','Тицяй від 1 до 25',60],['champ','👑','Хто стане чемпіоном','Драбина з 10 питань',50],['race','🚗','Гонка з роботом','Обжени 🤖',100]];
function games(){V(`<div class=card><h1>🕹 Ігри</h1><p class=m>14 міні-ігор: тренуй мозок і заробляй 🪙 (до 30 за гру). Питання беруться з предметів.</p><div class=lv style="margin:0"><button class="btn ${GS==='all'?'p':''}" onclick="GS='all';games()">Усі предмети</button>${mySubs().map(s=>`<button class="btn ${GS===s.id?'p':''}" onclick="GS='${s.id}';games()">${s.e}</button>`).join('')}</div></div><div class=grid>${GAMES.map(g=>`<button class=tile style="--h:${g[4]}" onclick="gplay('${g[0]}')"><span class=e>${g[1]}</span><b>${g[2]}</b><span class=m style="font-size:12px">${g[3]}</span></button>`).join('')}</div>`)}
function gplay(id){GCL();FIN=0;if(['memo','ball','tf','champ','race'].includes(id)&&pool().length<8)return tst('Мало питань для цього предмета');window['g_'+id]()}
async function fin(c,id){if(FIN)return;FIN=1;GCL();c=Math.max(0,Math.min(15,Math.round(c)));let g=0;
 try{const j=await api('score',{mode:'game',c,t:15});S.me=j.me;head();g=j.gain}catch(x){tst(x)}
 if(c>=10)boom();sfx(c>=5);V(`<div class=card style="text-align:center"><div class=big>${c}</div><div style="font-size:34px">${c>=12?'🏆🎉':c>=7?'⭐⭐':'💪'}</div><p class=m>очок із 15</p><h2>+${g} 🪙</h2><div class=lv style="justify-content:center"><button class="btn p" onclick="gplay('${id}')">🔁 Ще раз</button><button class=btn onclick="go('games')">До ігор</button></div></div>`)}
const hdr=(n,x='')=>`<div class=row><b>${n}</b><span class=pill id=tt></span><span class=pill id=ts>✔ 0</span>${x}</div>`;
const tick=(t,f)=>ti(()=>{t--;const l=$('#tt');if(l)l.textContent='⏱ '+t;if(t<=0)f()},1000);
/* 1 */ function g_memo(){const p=pickq(6),cs=shuf(p.flatMap((x,i)=>[{i,t:x[0]},{i,t:x[1]}]));let a=null,mv=0,ok=0,lock=0;
 V(`<div class=card><div class=row><b>🧩 Мемо-пари</b><span class=pill id=mv>Ходи: 0</span></div><p class=m>Знайди питання та його правильну відповідь</p><div class=mg>${cs.map(c=>`<div class=mc><span>${e(c.t)}</span></div>`).join('')}</div></div>`);
 const el=[...document.querySelectorAll('.mc')];
 el.forEach((d,k)=>d.onclick=()=>{if(lock||d.classList.contains('up'))return;d.classList.add('up');if(a===null){a=k;return}
  mv++;$('#mv').textContent='Ходи: '+mv;const b=a;a=null;
  if(cs[b].i===cs[k].i){ok++;sfx(1);el[b].classList.add('hit');d.classList.add('hit');if(ok===6)setTimeout(()=>fin(15-(mv-6),'memo'),700)}
  else{lock=1;sfx(0);setTimeout(()=>{el[b].classList.remove('up');d.classList.remove('up');lock=0},900)}})}
/* 2 */ function g_ball(){const Q=pickq(10);let i=0,ok=0,life=3;
 const nx=()=>{if(i>=Q.length||life<1)return fin(ok*1.5,'ball');const x=Q[i],a=shuf(x.slice(1).map((t,k)=>[t,!k]));
  V(`<div class=card><div class=row><b>🎈 Кульки</b><span class=pill id=ts></span></div><h2>${e(x[0])}</h2><div class=sky id=sky></div></div>`);
  const st=()=>$('#ts').textContent='❤️ '+life+' · ✔ '+ok;st();
  a.forEach((q,k)=>{const b=document.createElement('div');b.className='bl';b.style.cssText=`left:${k*25+1}%;background:hsl(${k*85+10} 80% 52%);animation-duration:${8+k*1.3}s`;b.textContent=q[0];
   b.onclick=()=>{if(q[1]){ok++;i++;sfx(1);nx()}else{life--;sfx(0);b.remove();st();if(life<1)setTimeout(nx,300)}};
   b.onanimationend=()=>{if(q[1]){life--;i++;nx()}else b.remove()};$('#sky').append(b)})};nx()}
/* 3 */ function g_tf(){const P=pickq(30);let i=0,ok=0,cur;
 V(`<div class=card>${hdr('✅ Правда чи ні')}<div id=tfb style="text-align:center;margin-top:14px"></div></div>`);
 const nx=()=>{if(i>=P.length)return fin(ok*.75,'tf');const x=P[i],tr=Math.random()<.5;cur=tr;$('#tfb').innerHTML=`<h2>${e(x[0])}</h2><div style="font-size:26px;font-weight:900;margin:14px 0">${e(tr?x[1]:x[2+rnd(0,2)])}</div><div class=ga><button class=a3 onclick="tfa(1)">✅ Правда</button><button class=a0 onclick="tfa(0)">❌ Неправда</button></div>`};
 window.tfa=v=>{const r=!!v===cur;if(r)ok++;sfx(r);i++;$('#ts').textContent='✔ '+ok;nx()};tick(40,()=>fin(ok*.75,'tf'));nx()}
/* 4 */ function g_math(){let ok=0,r;
 V(`<div class=card style="text-align:center">${hdr('➗ Спринт')}<div class=big id=mq style="margin:20px 0"></div><input id=ma type=number inputmode=numeric style="max-width:200px;text-align:center;font-size:28px"><br><button class="btn p" onclick="mchk()">OK</button></div>`);
 const nx=()=>{const o=rnd(0,3);let a,b,s;if(o===0){a=rnd(12,99);b=rnd(12,99);s='+';r=a+b}else if(o===1){a=rnd(30,150);b=rnd(10,a-1);s='−';r=a-b}else if(o===2){a=rnd(3,12);b=rnd(3,12);s='×';r=a*b}else{b=rnd(2,10);r=rnd(2,12);a=b*r;s=':'}
  $('#mq').textContent=`${a} ${s} ${b} = ?`;$('#ma').value='';$('#ma').focus()};
 window.mchk=()=>{const v=$('#ma').value;if(v!==''&&+v===r){ok++;sfx(1);$('#ts').textContent='✔ '+ok}else sfx(0);nx()};
 $('#ma').onkeydown=ev=>{if(ev.key==='Enter')mchk()};tick(60,()=>fin(ok*.75,'math'));nx()}
/* 5 */ function g_simon(){const seq=[];let inp=[],busy=1;
 V(`<div class=card style="text-align:center"><div class=row><b>🧠 Simon</b><span class=pill id=sl></span></div><div class=sg>${[0,1,2,3].map(i=>`<div class="sp a${i}" id=sp${i}></div>`).join('')}</div><p class=m>Дивись і повторюй!</p></div>`);
 const lit=async i=>{const p=$('#sp'+i);if(!p)return;p.classList.add('lt');sfx(1);await z(350);p.classList.remove('lt');await z(150)};
 const round=async()=>{busy=1;inp=[];seq.push(rnd(0,3));const l=$('#sl');if(l)l.textContent='Рівень '+seq.length;await z(600);for(const i of seq)await lit(i);busy=0};
 [0,1,2,3].forEach(i=>$('#sp'+i).onclick=()=>{if(busy||FIN)return;lit(i);inp.push(i);if(i!==seq[inp.length-1]){busy=1;sfx(0);setTimeout(()=>fin((seq.length-1)*1.5,'simon'),500)}else if(inp.length===seq.length)round()});round()}
/* 6 */ function g_aim(){let hit=0;
 V(`<div class=card>${hdr('🎯 Мішені')}<div class=arena id=ar></div></div>`);
 ti(()=>{const ar=$('#ar');if(!ar)return;const d=document.createElement('div'),s=rnd(46,72);d.className='tg';d.style.cssText=`width:${s}px;height:${s}px;left:${rnd(0,ar.clientWidth-s)}px;top:${rnd(0,ar.clientHeight-s)}px`;d.onpointerdown=()=>{hit++;sfx(1);$('#ts').textContent='✔ '+hit;d.remove()};ar.append(d);setTimeout(()=>d.remove(),1200)},550);tick(30,()=>fin(hit*.6,'aim'))}
/* 7 */ const WORDS=['школа','математика','україна','херсон','планета','книга','друг','вчитель','музика','природа','історія','література','німецька','іспанська','мистецтво','інформатика','олімпіада','перерва','щоденник','зошит','олівець','портфель','канікули','лабораторія','географія','біологія','спорт','клас','урок','оцінка'];
function g_type(){let ok=0,w;V(`<div class=card style="text-align:center">${hdr('⌨️ Швидкий друк')}<div class=big id=tw style="font-size:46px;margin:18px 0"></div><input id=tin autocomplete=off autocapitalize=off style="max-width:340px;text-align:center;font-size:24px"></div>`);
 const nx=()=>{w=WORDS[rnd(0,WORDS.length-1)];$('#tw').textContent=w;$('#tin').value='';$('#tin').focus()};
 $('#tin').oninput=ev=>{if(ev.target.value.trim().toLowerCase()===w){ok++;sfx(1);$('#ts').textContent='✔ '+ok;nx()}};tick(45,()=>fin(ok*.9,'type'));nx()}
/* 8 */ function g_schulte(){const N=shuf([...Array(25)].map((_,i)=>i+1));let nx=1,t0=0;
 V(`<div class=card style="text-align:center"><div class=row><b>🔢 Таблиця чисел</b><span class=pill id=tt>Знайди: 1</span><span class=pill id=ts>0.0с</span></div><div class=sch>${N.map(n=>`<button data-n=${n}>${n}</button>`).join('')}</div></div>`);
 document.querySelectorAll('.sch button').forEach(b=>b.onclick=()=>{if(!t0){t0=Date.now();ti(()=>{const s=$('#ts');if(s)s.textContent=((Date.now()-t0)/1000).toFixed(1)+'с'},100)}
  if(+b.dataset.n===nx){b.classList.add('ok');b.disabled=1;nx++;sfx(1);$('#tt').textContent='Знайди: '+nx;if(nx>25)fin(15-((Date.now()-t0)/1000-30)/2,'schulte')}
  else{b.classList.add('no');setTimeout(()=>b.classList.remove('no'),300);sfx(0)}})}
/* 9 */ function g_champ(){const Q=pickq(10);let i=0,used=0;
 const nx=()=>{if(i>=Q.length)return fin(15,'champ');const x=Q[i],a=shuf(x.slice(1).map((t,k)=>[t,!k]));
  V(`<div class=card><div class=row><b>👑 Хто стане чемпіоном?</b><button class=btn id=f50 ${used?'disabled':''}>50/50</button></div><div class=lad>${Q.map((_,k)=>`<span class="${k<i?'dn':k===i?'cu':''}">${k+1}</span>`).join('')}</div><h2>${e(x[0])}</h2><div class=ans>${a.map((q,k)=>`<button id=cb${k}>${e(q[0])}</button>`).join('')}</div></div>`);
  $('#f50').onclick=()=>{used=1;let n=0;a.forEach((q,k)=>{if(!q[1]&&n<2){n++;$('#cb'+k).style.visibility='hidden'}});$('#f50').disabled=1};
  a.forEach((q,k)=>$('#cb'+k).onclick=()=>{document.querySelectorAll('.ans button').forEach(b=>b.disabled=1);
   a.forEach((r,j)=>{if(r[1])$('#cb'+j).classList.add('ok')});sfx(q[1]);
   if(q[1]){i++;setTimeout(nx,800)}else{$('#cb'+k).classList.add('no');setTimeout(()=>fin(i*1.5,'champ'),1400)}})};nx()}
/* 10 */ function g_race(){const Q=pickq(14),G=8;let i=0,me=0,bot=0,lock=0;
 V(`<div class=card><div class=row><b>🚗 Гонка з роботом</b><span class=pill id=ts>Ти: 0/8</span></div><div class=lane><span class=ln>Ти</span><div class=track><div class=run id=rm style="left:0">${av(S.me.eq,40)}</div><span class=flag>🏁</span></div></div><div class=lane><span class=ln>🤖 Робот</span><div class=track><div class=run id=rb style="left:0;top:-4px;font-size:34px">🤖</div><span class=flag>🏁</span></div></div><div id=rq style="margin-top:20px"></div></div>`);
 const upd=()=>{const a=$('#rm'),b=$('#rb');if(!a)return;a.style.left=me/G*86+'%';b.style.left=bot/G*86+'%';$('#ts').textContent='Ти: '+me+'/'+G};
 const nx=()=>{if(i>=Q.length)return fin(me*1.5,'race');const x=Q[i],a=shuf(x.slice(1).map((t,k)=>[t,!k]));
  $('#rq').innerHTML=`<h2>${e(x[0])}</h2><div class=ans>${a.map((q,k)=>`<button id=rb${k}>${e(q[0])}</button>`).join('')}</div>`;
  a.forEach((q,k)=>$('#rb'+k).onclick=()=>{if(lock)return;lock=1;sfx(q[1]);i++;
   if(q[1]){me++;upd();if(me>=G)return fin(15,'race');setTimeout(()=>{lock=0;nx()},300)}else{$('#rb'+k).classList.add('no');setTimeout(()=>{lock=0;nx()},1200)}})};
 ti(()=>{bot++;upd();if(bot>=G)fin(Math.max(2,me*1.2),'race')},5200);nx()}
/* ===== 11–14 ===== */
GAMES.push(['anag','🔤','Анаграми','Склади слово з літер',300],['seq','🔮','Числовий ряд','Знайди наступне число',220],['cap','🌍','Столиці та прапори','Вгадай столицю',160],['wheel','🎡','Колесо фортуни','Безкоштовно раз на день!',45]);
function g_anag(){let ok=0,w;V(`<div class=card style="text-align:center">${hdr('🔤 Анаграми')}<p class=m>Склади слово з літер</p><div class=big id=aw style="font-size:44px;letter-spacing:.2em;margin:16px 0"></div><input id=ain autocomplete=off autocapitalize=off style="max-width:340px;text-align:center;font-size:24px"><br><button class=btn onclick="anx()">Пропустити ⏭</button></div>`);
 const nx=()=>{w=WORDS[rnd(0,WORDS.length-1)];let s;do{s=shuf([...w]).join('')}while(s===w);$('#aw').textContent=s.toUpperCase();$('#ain').value='';$('#ain').focus()};
 window.anx=nx;$('#ain').oninput=ev=>{if(ev.target.value.trim().toLowerCase()===w){ok++;sfx(1);$('#ts').textContent='✔ '+ok;nx()}};tick(60,()=>fin(ok*1.2,'anag'));nx()}
function opts(o,ans,next){document.querySelectorAll('.ans button').forEach((b,k)=>b.onclick=()=>{document.querySelectorAll('.ans button').forEach(x=>x.disabled=1);const r=o[k]===ans;sfx(r);b.classList.add(r?'ok':'no');document.querySelectorAll('.ans button').forEach((x,j)=>{if(o[j]===ans)x.classList.add('ok')});setTimeout(()=>next(r),r?600:1100)})}
function g_seq(){let i=0,ok=0;const nx=()=>{if(i>=10)return fin(ok*1.5,'seq');const a=rnd(1,9),d=rnd(2,9),t=rnd(0,3),f=[k=>a+d*k,k=>a*2**k,k=>(k+a)**2,k=>a+d*k+k*k][t],s=[0,1,2,3,4,5].map(f),ans=s[5],S2=new Set([ans]);
  while(S2.size<4){const v=ans+rnd(-9,9);if(v>0)S2.add(v)}const o=shuf([...S2]);
  V(`<div class=card><div class=row><b>🔮 Числовий ряд</b><span class=pill>${i+1}/10 · ✔ ${ok}</span></div><div class=big style="font-size:38px;text-align:center;margin:22px 0">${s.slice(0,5).join(' , ')} , ❓</div><div class=ans>${o.map(v=>`<button>${v}</button>`).join('')}</div></div>`);
  opts(o,ans,r=>{if(r)ok++;i++;nx()})};nx()}
const CAP=[['🇺🇦','Київ'],['🇫🇷','Париж'],['🇩🇪','Берлін'],['🇪🇸','Мадрид'],['🇮🇹','Рим'],['🇵🇱','Варшава'],['🇬🇧','Лондон'],['🇵🇹','Лісабон'],['🇹🇷','Анкара'],['🇯🇵','Токіо'],['🇨🇳','Пекін'],['🇺🇸','Вашингтон'],['🇨🇦','Оттава'],['🇧🇷','Бразиліа'],['🇦🇷','Буенос-Айрес'],['🇪🇬','Каїр'],['🇬🇷','Афіни'],['🇳🇱','Амстердам'],['🇸🇪','Стокгольм'],['🇳🇴','Осло'],['🇦🇹','Відень'],['🇨🇭','Берн'],['🇨🇿','Прага'],['🇷🇴','Бухарест']];
function g_cap(){let i=0,ok=0;const Q=shuf(CAP).slice(0,10);const nx=()=>{if(i>=10)return fin(ok*1.5,'cap');const x=Q[i],o=shuf([x[1],...shuf(CAP.filter(c=>c!==x)).slice(0,3).map(c=>c[1])]);
  V(`<div class=card><div class=row><b>🌍 Столиці та прапори</b><span class=pill>${i+1}/10 · ✔ ${ok}</span></div><div style="font-size:100px;text-align:center">${x[0]}</div><h2 style="text-align:center">Яка столиця цієї країни?</h2><div class=ans>${o.map(t=>`<button>${t}</button>`).join('')}</div></div>`);
  opts(o,x[1],r=>{if(r)ok++;i++;nx()})};nx()}
function g_wheel(){const P=[5,10,15,20,30,50,10,5],C=['#8b6cff','#35c9ff','#39db8a','#ffd76a','#ff9f5b','#ff647a','#d7a7ff','#4f8cff'];
 V(`<div class=card style="text-align:center"><h1>🎡 Колесо фортуни</h1><p class=m>Одне безкоштовне обертання щодня!</p><div style="position:relative;width:min(320px,86vw);margin:26px auto"><div style="position:absolute;top:-20px;left:50%;transform:translateX(-50%);font-size:36px;z-index:2">🔻</div><div id=wh style="aspect-ratio:1;border-radius:50%;border:6px solid #fff;position:relative;background:conic-gradient(${C.map((c,i)=>`${c} ${i*45}deg ${i*45+45}deg`).join(',')});transition:transform 5s cubic-bezier(.12,.7,.1,1);box-shadow:0 0 60px #8b6cff99">${P.map((p,i)=>`<div style="position:absolute;inset:0;transform:rotate(${i*45+22.5}deg)"><b style="position:absolute;top:12px;left:50%;transform:translateX(-50%);font-size:22px;color:#111">${p}</b></div>`).join('')}</div></div><button class="btn p" id=sp>🎡 Крутити!</button></div>`);
 $('#sp').onclick=async()=>{$('#sp').disabled=1;try{const j=await api('wheel',{});$('#wh').style.transform=`rotate(${1800-(j.k*45+22.5)}deg)`;await z(5300);S.me=j.me;head();boom();sfx(1);$('#sp').outerHTML=`<h2>+${j.gain} 🪙</h2><button class=btn onclick="go('games')">До ігор</button>`}catch(x){tst(x);$('#sp').disabled=0}}}

/* 15. Втеча від робота — аркадний режим на плитках */
GAMES.push(['escape','🤖','Втеча від робота','Збирай батареї, біжи зеленими плитами й уникай електрики!',360]);
function g_escape(){
 const N=7,need=3;let player={r:6,c:0},robot={r:0,c:6},exit={r:0,c:0},time=55,hp=3,got=0,ended=0;
 const batteries=[{r:5,c:3},{r:3,c:1},{r:1,c:4}],haz=Array.from({length:N},()=>Array(N).fill(false));
 const hasBattery=(r,c)=>batteries.some(b=>!b.taken&&b.r===r&&b.c===c);
 const safePoint=(r,c)=>(r===player.r&&c===player.c)||(r===robot.r&&c===robot.c)||(r===exit.r&&c===exit.c)||hasBattery(r,c);
 const say=t=>{const x=$('#esmsg');if(x)x.textContent=t};
 function hazards(){for(let r=0;r<N;r++)for(let c=0;c<N;c++)haz[r][c]=!safePoint(r,c)&&Math.random()<.23;}
 function render(){const board=$('#esboard');if(!board||ended)return;let out='';
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){
   const isP=player.r===r&&player.c===c,isR=robot.r===r&&robot.c===c,isX=exit.r===r&&exit.c===c,isB=hasBattery(r,c),electric=haz[r][c]&&!isP;
   let icon=isP?av(S.me.eq,35):isR?'<span class="robot-bob">🤖</span>':isB?'🔋':isX?(got>=need?'🚪':'🔒'):electric?'⚡':'';
   const cls=isP?'player':isR?'robot':isB?'battery':isX?'exit':electric?'electric':'safe';
   out+=`<button class="escape-cell ${cls}" aria-label="Ряд ${r+1}, клітинка ${c+1}" onclick="esTap(${r},${c})">${icon}</button>`;
  }
  board.innerHTML=out;
  const h=$('#eshp'),t=$('#estime'),k=$('#eskeys');if(h)h.textContent='❤️ '.repeat(hp)+'🖤 '.repeat(3-hp);if(t)t.textContent='⏱ '+time+'с';if(k)k.textContent='🔋 '+got+'/'+need;
 }
 function finish(win){if(ended)return;ended=1;GCL();if(win){fin(15,'escape')}else{fin(Math.min(14,got*3+Math.floor((55-time)/8)),'escape')}}
 function hurt(message){hp--;sfx(0);say(message+' ❤️ '+hp);if(hp<=0){render();finish(false)}else render()}
 function move(dr,dc){if(ended||FIN)return;const r=player.r+dr,c=player.c+dc;if(r<0||r>=N||c<0||c>=N)return;
  if(haz[r][c]){hurt('⚡ Електрична плитка! Шукай зелену.');return}
  player={r,c};sfx(1);
  const b=batteries.find(x=>!x.taken&&x.r===r&&x.c===c);if(b){b.taken=1;got++;boom();say('🔋 Батарейку знайдено! Ще '+(need-got));}
  if(r===exit.r&&c===exit.c){if(got>=need){render();finish(true);return}else say('🔒 Знайди ще '+(need-got)+' батарей(ки), щоб відкрити вихід!')}
  if(r===robot.r&&c===robot.c){render();finish(false);return}render();
 }
 function tap(r,c){const dr=r-player.r,dc=c-player.c;if(Math.abs(dr)+Math.abs(dc)===1)move(dr,dc)}
 function robotStep(){if(ended)return;const opts=[];if(robot.r<player.r)opts.push([1,0]);if(robot.r>player.r)opts.push([-1,0]);if(robot.c<player.c)opts.push([0,1]);if(robot.c>player.c)opts.push([0,-1]);opts.sort(()=>Math.random()-.5);const [dr,dc]=opts[0]||[0,0];robot={r:robot.r+dr,c:robot.c+dc};if(robot.r===player.r&&robot.c===player.c){render();finish(false);return}render();}
 V(`<div class="card" style="text-align:center"><div class="row"><b>🤖 Втеча від робота</b><span class="pill" id="estime">⏱ 55с</span></div><p class="m">Збирай <b>3 батарейки</b> 🔋 та дістанься до виходу 🚪. Зелені плитки безпечні, червоні ⚡ б'ють струмом. Робот женеться за тобою!</p><div class="escape-hud"><span class="pill" id="eshp">❤️❤️❤️</span><span class="pill" id="eskeys">🔋 0/3</span><span class="pill">🟩 Безпечно</span><span class="pill">🟥 Електрика</span></div><div class="escape-board" id="esboard" aria-label="Ігрове поле"></div><p id="esmsg" class="m">Керуй стрілками або натискай сусідню плитку. Не дай роботу наздогнати тебе!</p><div class="escape-controls"><button class="up" onclick="esMove(-1,0)" aria-label="Вгору">▲</button><button class="left" onclick="esMove(0,-1)" aria-label="Ліворуч">◀</button><button class="down" onclick="esMove(1,0)" aria-label="Вниз">▼</button><button class="right" onclick="esMove(0,1)" aria-label="Праворуч">▶</button></div><p class="m" style="font-size:12px">Клавіатура: WASD або стрілки · Час: 55 секунд</p></div>`);
 window.esMove=move;window.esTap=tap;hazards();render();
 ESC_KEY=ev=>{const m={ArrowUp:[-1,0],w:[-1,0],W:[-1,0],ArrowDown:[1,0],s:[1,0],S:[1,0],ArrowLeft:[0,-1],a:[0,-1],A:[0,-1],ArrowRight:[0,1],d:[0,1],D:[0,1]};if(m[ev.key]){ev.preventDefault();move(...m[ev.key])}};document.addEventListener('keydown',ESC_KEY);
 ti(()=>{if(ended)return;time--;const t=$('#estime');if(t)t.textContent='⏱ '+time+'с';if(time<=0)finish(false)},1000);
 ti(()=>{if(ended)return;hazards();render()},2600);
 ti(robotStep,1050);
}
