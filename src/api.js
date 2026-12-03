import SEED from './seed.js';
// Паролі вчителів (усі починаються з NVK56VCHITEL). Зберігаються ТІЛЬКИ на сервері.
// 'admin' = класний керівник (Укр. мова): повний доступ до всього.
const TP={
 'NVK56VCHITEL385':'admin',
 'NVK56VCHITEL-MAT-714':'math','NVK56VCHITEL-DEU-258':'de','NVK56VCHITEL-ESP-639':'es',
 'NVK56VCHITEL-IST-472':'hist','NVK56VCHITEL-ZBD-815':'zbd','NVK56VCHITEL-PRY-396':'nat',
 'NVK56VCHITEL-LIT-527':'lit', // Українська література
 'NVK56VCHITEL-ENG-352':'en', // Англійська мова
 'NVK56VCHITEL-INF-683':'inf','NVK56VCHITEL-ZAR-941':'zar','NVK56VCHITEL-ART-274':'art'};
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json'}});
const E=s=>J({err:s},400),enc=new TextEncoder();
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
async function sig(env,t){if(typeof env.SECRET!=='string'||env.SECRET.length<32)throw new Error('Worker secret SECRET is missing or too short');const k=await crypto.subtle.importKey('raw',enc.encode(env.SECRET),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(await crypto.subtle.sign('HMAC',k,enc.encode(t)))}
const sha=async t=>b64(await crypto.subtle.digest('SHA-256',enc.encode(t)));
async function mk(env,p){const b=btoa(unescape(encodeURIComponent(JSON.stringify({...p,e:Date.now()+6048e5}))));return b+'.'+await sig(env,b)}
async function ck(env,req){const [b,s]=(req.headers.get('authorization')||'').slice(7).split('.');if(!s||s!==await sig(env,b))return null;try{const p=JSON.parse(decodeURIComponent(escape(atob(b))));return p.e>Date.now()?p:null}catch{return null}}

const LGS=['de','es'];
const CHRISTMAS_TREE_BG={id:'b8',s:'bg',e:'🎄',n:'Новорічна ялинка',p:65,k:'#103f3b,#164e36',v:33};
const OVERSIZE_DROP=[{id:'o21',s:'outfit',e:'👕',n:'Оверсайз «Молочні шнурівки»',p:145,v:34},{id:'o22',s:'outfit',e:'🧥',n:'Оверсайз «Графітова хвиля»',p:155,v:34},{id:'o23',s:'outfit',e:'👖',n:'Вільні штани «Синій денім»',p:110,v:34}];
const GOLD_DRAGON={id:'p8',s:'pet',e:'🐉',n:'Золотий дракон',p:1000,v:18};
const CAPYBARA_SHOP={id:'pcap',s:'pet',e:'🦫',n:'Капібара з апельсином',p:350,v:32};const SANTA_SHOP=[{id:'f6',s:'face',e:'🧔🏻',n:'Борода Діда Мороза',p:90,v:21},{id:'santa_suit',s:'outfit',e:'🎅',n:'Костюм Діда Мороза',p:180,v:21}];
const SANTA_LIMITED=[{id:'winter_cape',s:'outfit',e:'🧥',n:'Святковий плащ Північного сяйва',p:0,v:22,limited:true},{id:'a12',s:'aura',e:'🌌',n:'Аура Полярного сяйва',p:0,v:22,limited:true}];
const MINECRAFT_SHOP={id:'o10',s:'outfit',e:'🧥',n:'Пуховик «Кріпер і земля»',p:160,v:23};
const SINGING_MONSTERS_SHOP=[{id:'p9',s:'pet',e:'🐸🎶',n:'Співочий монстрик',p:180,v:24},{id:'a13',s:'aura',e:'🎼',n:'Мелодія острова',p:140,v:24}];
const KVIZORIA_MINDO_SHIRT={id:'o11',s:'outfit',e:'👕',n:'Футболка «Kvizoriya × Mindo»',p:120,v:25,collab:true};
const WINTER_PLAID_PAJAMAS={id:'o12',s:'outfit',e:'🧦',n:'Новорічний костюм «Червона клітинка»',p:150,v:26,winter:true};
const ORANGE_HOLIDAY_SHIRT={id:'o16',s:'outfit',e:'👔',n:'Святкова сорочка «Помаранчевий настрій»',p:145,v:28};
const HERO_STYLE_DROP=[
 {id:'o13',s:'outfit',e:'🌌',n:'Худі «Космічна хвиля»',p:170,v:27},
 {id:'o14',s:'outfit',e:'🪽',n:'Куртка «Зоряний мандрівник»',p:190,v:27},
 {id:'o15',s:'outfit',e:'🌸',n:'Светр «Рожеві хмаринки»',p:160,v:27},
 {id:'a14',s:'aura',e:'🌸',n:'Аура сакури',p:150,v:27},
 {id:'a15',s:'aura',e:'🪐',n:'Неонова орбіта',p:180,v:27},
 {id:'a16',s:'aura',e:'🦋',n:'Кришталеві метелики',p:170,v:27},
 {id:'x7',s:'anim',e:'💫',n:'Зоряний танок',p:120,v:27},
 {id:'x8',s:'anim',e:'🪩',n:'Диско-рух',p:130,v:27}
];
const WINTER_DROP=[
 {id:'o17',s:'outfit',e:'🧥',n:'Пуховик «Зимовий дослідник»',p:190,v:29,winter:true},
 {id:'f7',s:'face',e:'🧣',n:'Шарф «Сніжинка»',p:65,v:29,winter:true},
 {id:'h9',s:'hat',e:'🧢',n:'Тепла шапка «Сніжок»',p:75,v:29,winter:true},
 {id:'o18',s:'outfit',e:'⛄',n:'Костюм «Сніговичок»',p:220,v:29,winter:true},
 {id:'o19',s:'outfit',e:'🌌',n:'Куртка «Полярне сяйво»',p:200,v:29,winter:true},
 {id:'o20',s:'outfit',e:'🥾',n:'Черевики «Сліди на снігу»',p:80,v:29,winter:true},
 {id:'gl1',s:'gloves',e:'🧤',n:'Рукавички «Теплі лапки»',p:60,v:29,winter:true},
 {id:'a17',s:'aura',e:'❄️',n:'Аура «Сніговий вихор»',p:160,v:29,winter:true},
 {id:'p10',s:'pet',e:'🐻‍❄️',n:'Ведмежа Полюс',p:240,v:29,winter:true},
 {id:'x9',s:'anim',e:'❄️',n:'Танець сніжинок',p:140,v:29,winter:true}
];
const SIX_SEVEN_ANIM={id:'x10',s:'anim',e:'🙌',n:'Жест «6–7»',p:167,v:31};
const PROMO_CODES={MINDOOPENING:{coins:120,title:'Промокод MINDOOPENING'}};
const WINTER_START='2026-11-30',WINTER_END='2026-12-31';
const localDay=(date=new Date())=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Kyiv',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date),v=Object.fromEntries(p.map(x=>[x.type,x.value]));return `${v.year}-${v.month}-${v.day}`};
const shiftDay=(day,n)=>{const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const winterDate=localDay;
const winterDay=d=>Math.floor((Date.parse(d+'T12:00:00Z')-Date.parse(WINTER_START+'T12:00:00Z'))/864e5)+1;
const winterPrize=n=>n===12?{item:'winter_cape',name:'Святковий плащ Північного сяйва',icon:'🧥'}:n===24?{item:'a12',name:'Аура Полярного сяйва',icon:'🌌'}:{coins:n===32?200:n%7===0?100:25+n*5};
const coinGain=(u,n)=>Math.round(n*(u.eq&&u.eq.pet==='p8'?2:1));
// ===== v14: серії днів, завдання дня, статистика для звітів =====
const td=()=>localDay(),yd=()=>shiftDay(td(),-1);
const SUBJ=SEED.subjects.map(s=>s.id),BON={3:5,7:15,14:30,30:60};
const QS=[{id:'c10',r:10,ok:d=>d.c>=10},{id:'m2',r:10,ok:d=>d.m.length>=2},{id:'n3',r:15,ok:d=>d.n>=3}];
const dqv=u=>u.dq&&u.dq.d===td()?u.dq:{d:td(),c:0,m:[],n:0,cl:[]};
const skv=u=>{const s=u.sk;return{n:s&&(s.d===td()||s.d===yd())?s.n:0,t:!!(s&&s.d===td()),best:s&&s.best||0,bd:s&&s.bd===td()?s.bb:0}};
function act(u,kind,s,c,t,w){
 u.last=Date.now();const d=u.dq=dqv(u);d.n++;if(!d.m.includes(kind))d.m.push(kind);
 if(kind!=='game'&&t>0){d.c+=c;u.tot=u.tot||[0,0];u.tot[0]+=c;u.tot[1]+=t;
  if(SUBJ.includes(s)){u.ac=u.ac||{};const a=u.ac[s]||[0,0];u.ac[s]=[a[0]+c,a[1]+t]}
  if(Array.isArray(w)){u.ms=u.ms||{};for(const x of w.slice(0,20)){const k=(SUBJ.includes(s)?s:'-')+'|'+String(x).slice(0,80);u.ms[k]=(u.ms[k]||0)+1}
   const ks=Object.keys(u.ms);if(ks.length>40)for(const k of ks.sort((a,b)=>u.ms[a]-u.ms[b]).slice(0,ks.length-40))delete u.ms[k]}}
 const k=u.sk||{d:'',n:0,best:0};
 if(k.d!==td()){k.n=k.d===yd()?k.n+1:1;k.d=td();k.best=Math.max(k.best||0,k.n);if(BON[k.n]){u.coins+=coinGain(u,BON[k.n]);u.xp+=BON[k.n];k.bd=td();k.bb=BON[k.n]}}
 u.sk=k}
function cleanQs(raw){
 if(!Array.isArray(raw)||!raw.length)return{err:'Додай питання'};
 if(raw.length>50)return{err:'Максимум 50 питань'};
 const qs=[];
 for(const [i,r] of raw.entries()){
  const x=Array.isArray(r)?r.slice(0,5).map(s=>String(s||'').trim().slice(0,200)):[];
  if(x.length<5||x.some(s=>!s))return{err:'Питання '+(i+1)+': заповни всі поля'};
  if(new Set(x.slice(1).map(s=>s.toLowerCase())).size<4)return{err:'Питання '+(i+1)+': відповіді мають бути різними'};
  qs.push(x)}
 return{qs}}
function cleanLevels(raw){
 if(!Array.isArray(raw)||raw.length>100)return{err:'Некоректний список рівнів'};
 const levels=[];
 for(const [i,level] of raw.entries()){
  if(!Array.isArray(level))return{err:'Рівень '+(i+1)+': некоректний формат'};
  if(!level.length)continue;
  const r=cleanQs(level);if(r.err)return{err:'Рівень '+(i+1)+': '+r.err};levels.push(r.qs)
 }
 return{levels}}

export async function onRequest({request:req,env,params}){
 const path=[].concat(params.path||[]).join('/'),parsed=req.method==='POST'?await req.json().catch(()=>({})):{};
 const body=parsed&&typeof parsed==='object'&&!Array.isArray(parsed)?parsed:{};
 const A=await ck(env,req),K=env.BM;
 if(!K)return E('KV namespace BM не підключено');
 const dbr=await K.get('db'),db=JSON.parse(dbr||'null')||{q:SEED.q,olymp:[],shop:SEED.shop};
 let islandsChanged=false;
 if(!db.islands||typeof db.islands!=='object'||Array.isArray(db.islands)){db.islands={};islandsChanged=true}
 if(db.island){
  const old=db.island;
  if(old.subject&&SUBJ.includes(old.subject)&&!db.islands[old.subject])db.islands[old.subject]=old;
  db.island=null;islandsChanged=true;
 }
 for(const s of SEED.subjects)if(!db.islands[s.id]){
  db.islands[s.id]={id:'is'+s.id,title:`5-А ${s.n}`,subject:s.id,created:Date.now(),candies:0,multiplier:1,bonus:0,lights:false,houses:[],claims:{},upgrades:[]};islandsChanged=true
 }else if(db.islands[s.id].title!==`5-А ${s.n}`){db.islands[s.id].title=`5-А ${s.n}`;islandsChanged=true}
 if(!db.q.en)db.q.en=SEED.q.en;
 if(!db.shop||!db.shop[0]||!db.shop[0].s)db.shop=SEED.shop;
 const lb=JSON.parse(await K.get('lb')||'{}');
 const sv=()=>K.put('db',JSON.stringify(db)),sl=()=>K.put('lb',JSON.stringify(lb));
 if(islandsChanged)await sv();
 if(dbr&&(db.sv||0)<16){for(const it of SEED.shop)if(it.v>(db.sv||0)&&!db.shop.some(x=>x.id===it.id))db.shop.push(it);db.sv=16;await sv()}
 if((db.sv||0)<17){if(!db.shop.some(x=>x.id===GOLD_DRAGON.id))db.shop.push(GOLD_DRAGON);db.sv=17;await sv()}
 if((db.sv||0)<18){
  const old=db.shop.findIndex(x=>/крол|rabbit/i.test(String(x.n||''))),gold=db.shop.findIndex(x=>x.id===GOLD_DRAGON.id);
  if(gold>=0)db.shop[gold]=GOLD_DRAGON;else if(old>=0)db.shop[old]=GOLD_DRAGON;else db.shop.push(GOLD_DRAGON);
  db.shop=db.shop.filter(x=>x.id===GOLD_DRAGON.id||!/крол|rabbit/i.test(String(x.n||''))).filter((x,i)=>i===db.shop.findIndex(y=>y.id===x.id));db.sv=18;await sv()
 }
 if((db.sv||0)<21){for(const it of SANTA_SHOP)if(!db.shop.some(x=>x.id===it.id))db.shop.push(it);db.sv=21;await sv()}
 if((db.sv||0)<22){for(const it of SANTA_LIMITED){const i=db.shop.findIndex(x=>x.id===it.id);if(i<0)db.shop.push(it);else db.shop[i]=it}db.sv=22;await sv()}
 if((db.sv||0)<23){const i=db.shop.findIndex(x=>x.id===MINECRAFT_SHOP.id);if(i<0)db.shop.push(MINECRAFT_SHOP);else db.shop[i]=MINECRAFT_SHOP;db.sv=23;await sv()}
 if((db.sv||0)<24){for(const it of SINGING_MONSTERS_SHOP){const i=db.shop.findIndex(x=>x.id===it.id);if(i<0)db.shop.push(it);else db.shop[i]=it}db.sv=24;await sv()}
 if((db.sv||0)<25){const i=db.shop.findIndex(x=>x.id===KVIZORIA_MINDO_SHIRT.id);if(i<0)db.shop.push(KVIZORIA_MINDO_SHIRT);else db.shop[i]=KVIZORIA_MINDO_SHIRT;db.sv=25;await sv()}
 if((db.sv||0)<26){const i=db.shop.findIndex(x=>x.id===WINTER_PLAID_PAJAMAS.id);if(i<0)db.shop.push(WINTER_PLAID_PAJAMAS);else db.shop[i]=WINTER_PLAID_PAJAMAS;db.sv=26;await sv()}
 if((db.sv||0)<27){for(const it of HERO_STYLE_DROP){const i=db.shop.findIndex(x=>x.id===it.id);if(i<0)db.shop.push(it);else db.shop[i]=it}db.sv=27;await sv()}
 if((db.sv||0)<28){const i=db.shop.findIndex(x=>x.id===ORANGE_HOLIDAY_SHIRT.id);if(i<0)db.shop.push(ORANGE_HOLIDAY_SHIRT);else db.shop[i]=ORANGE_HOLIDAY_SHIRT;db.sv=28;await sv()}
 if((db.sv||0)<30){for(const it of WINTER_DROP){const i=db.shop.findIndex(x=>x.id===it.id);if(i<0)db.shop.push(it);else db.shop[i]=it}db.sv=30;await sv()}
 if((db.sv||0)<31){const i=db.shop.findIndex(x=>x.id===SIX_SEVEN_ANIM.id);if(i<0)db.shop.push(SIX_SEVEN_ANIM);else db.shop[i]=SIX_SEVEN_ANIM;db.sv=31;await sv()}  if((db.sv||0)<32){const i=db.shop.findIndex(x=>x.id===CAPYBARA_SHOP.id);if(i<0)db.shop.push(CAPYBARA_SHOP);else db.shop[i]=CAPYBARA_SHOP;db.sv=32;await sv()}
  if((db.sv||0)<33||!db.shop.some(x=>x.id===CHRISTMAS_TREE_BG.id)){const i=db.shop.findIndex(x=>x.id===CHRISTMAS_TREE_BG.id);if(i<0)db.shop.push(CHRISTMAS_TREE_BG);else db.shop[i]=CHRISTMAS_TREE_BG;db.sv=33;await sv()}
  if((db.sv||0)<34){for(const it of OVERSIZE_DROP)if(!db.shop.some(x=>x.id===it.id))db.shop.push(it);db.sv=34;await sv()}
 const gu=async n=>{const u=JSON.parse(await K.get('u:'+n)||'null');if(u&&(typeof u.eq!=='object'||!u.eq))u.eq={};return u},su=(n,u)=>K.put('u:'+n,JSON.stringify(u));
 const pub=u=>({nick:u.nick,coins:u.coins,xp:u.xp,own:u.own,eq:u.eq,st:u.st,lang:u.lang,br:Math.max(0,3-(u.bd&&u.bd.d===td()?u.bd.n:0)),wheelReady:u.wd!==td(),bc:u.bc||[],sk:skv(u),dq:dqv(u)});
 const can=s=>A&&A.r==='t'&&(A.s==='admin'||A.s===s),adm=A&&A.r==='t'&&A.s==='admin';
 const sync=(u)=>{lb[u.nick]={c:u.coins,x:u.xp,a:u.eq}};
 const islandPub=i=>i?({id:i.id,title:i.title,subject:i.subject,candies:i.candies||0,multiplier:i.multiplier||1,bonus:i.bonus||0,lights:!!i.lights,houses:i.houses||[],upgrades:i.upgrades||[]}):null;
 const nick=String(body.nick||'').trim().slice(0,16);

 if(path==='data')return J({subjects:SEED.subjects,q:db.q,shop:db.shop,olymp:db.olymp,boss:db.boss||null});
 if(path==='lb')return J(lb);
 if(path==='island'){
  const islands=SEED.subjects.map(s=>islandPub(db.islands[s.id])).filter(Boolean);
  if(A&&A.r==='s'){const u=await gu(A.n);if(!u)return J({err:'Немає акаунта'},401);const today=winterDate();return J({islands,today,currentIsland:u.currentIsland||'',claimedSubjects:u.islandDays||{},personalCandies:u.islandCandy||0,nick:u.nick})}
  if(A&&A.r==='t'){const allowedIslands=islands.filter(i=>A.s==='admin'||can(i.subject));return J({islands:allowedIslands,canManageSubjects:allowedIslands.map(i=>i.subject)})}
  return J({err:'Потрібен вхід'},401)}
 if(path==='reg'){
  if(nick.length<2||String(body.pass||'').length<4)return E('Нік ≥2, пароль ≥4 символи');
  if(await gu(nick))return E('Цей нік уже зайнятий');
  const u={nick,h:await sha(nick+body.pass),coins:120,xp:0,own:[],eq:'',st:{}};
  await su(nick,u);sync(u);await sl();return J({tok:await mk(env,{r:'s',n:nick}),me:pub(u)});}
 if(path==='login'){const u=await gu(nick);
  if(!u||u.h!==await sha(nick+body.pass))return E('Невірний нік або пароль');
  return J({tok:await mk(env,{r:'s',n:nick}),me:pub(u)});}
 if(path==='login-t'){const s=TP[String(body.pass||'').trim()];
  if(!s)return E('Невірний пароль вчителя');
  return J({tok:await mk(env,{r:'t',s}),role:s});}

 if(!A)return J({err:'Потрібен вхід'},401);

 const gm=path.match(/^game\/(\w+)(?:\/([\w-]+))?$/);
 if(gm){
  const gd=(c,a,b)=>env.GAME.get(env.GAME.idFromName(c)).fetch('https://g/'+a,{method:'POST',body:JSON.stringify(b)}).then(r=>r.json());
  const RR=async(a,b)=>{const r=await gd(gm[1],a,b);return r.err?E(r.err):J(r)};
  if(gm[1]==='new'){
   const subject=String(body.subject||'');
   if(A.r==='t'&&!can(subject))return J({err:'Це не твій предмет'},403);
   if(A.r==='s'){
    const u=await gu(A.n);
    if(!u||!SEED.subjects.some(s=>s.id===subject))return J({err:'Обери доступний предмет'},403);
    if(['de','es'].includes(subject)&&u.lang!==subject)return J({err:'Обери свою іноземну мову'},403);
   }
   if(A.r!=='s'&&A.r!=='t')return J({err:'Потрібен вхід'},401);
   let qs;
   if(Array.isArray(body.qs)&&body.qs.length){const r=cleanQs(body.qs);if(r.err)return E(r.err);qs=r.qs}
   else{
    const L=(db.q[body.subject]||[]).flat();if(!L.length)return E('У предмета немає питань');
    qs=L.sort(()=>Math.random()-.5).slice(0,Math.min(+body.n||10,30))}
   const code=String(100000+Math.floor(Math.random()*900000));
   await gd(code,'init',{qs,per:Math.min(Math.max(+body.per||20,5),60),subject,owner:A.r==='s'?A.n:'',mode:['team','race','heist','robotrun','freeze','king','tree','snowball','lava'].includes(body.mode)?body.mode:'classic',dur:Math.min(Math.max(+body.mins||5,1),30)*60});
   return J({code});}
  const a=gm[2]||'state';
  if(['start','next','end','vote-close','pause','resume'].includes(a)){
   if(A.r==='t')return RR(a,{s:A.s,mode:body.mode});
   if(A.r==='s')return RR(a,{host:A.n,mode:body.mode});
   return J({err:'Потрібен вхід'},401);
  }
  // Нік береться з підписаного токена — без читання KV на кожен запит (економить ліміти Cloudflare)
   const nk=A.r==='s'?A.n:'';
   if(a==='state')return RR('state',{nick:nk});
   if(!nk)return E('Тільки учні');
   if(a==='join'){const u=await gu(nk);if(!u)return J({err:'Немає акаунта'},401);return RR('join',{nick:u.nick,eq:u.eq});}
   if(a==='vote')return RR('vote',{nick:nk,mode:String(body.mode||'')});
   if(a==='move')return RR('move',{nick:nk,dx:body.dx??body.x??0,dy:body.dy??body.y??0});
   if(a==='boost')return RR('boost',{nick:nk});
   if(a==='fifty')return RR('fifty',{nick:nk});
   if(a==='chest')return RR('chest',{nick:nk,k:+body.k});
   if(a==='throw')return RR('throw',{nick:nk,target:String(body.target||'')});
   if(a==='answer')return RR('answer',{nick:nk,k:body.k,qi:body.qi});
   if(a==='claim'){const u=await gu(nk);if(!u)return J({err:'Немає акаунта'},401);const r=await gd(gm[1],'state',{nick:u.nick});
   if(r.phase!=='end'||!r.me)return E('Гра ще триває');
   u.gc=u.gc||[];if(u.gc.includes(gm[1]))return J({gain:0,me:pub(u)});
   const rk=r.players.findIndex(x=>x.n===u.nick),g=([30,20,10][rk]||5)+r.me.c*2;
   let house=false,islandMessage='';
   if(['tree','snowball'].includes(r.mode)){
    const target=db.islands[r.subject],current=db.islands[u.currentIsland];
    if(target&&u.currentIsland===r.subject){
     target.houses=target.houses||[];
     if(!target.houses.some(h=>h.nick===u.nick)){target.houses.push({nick:u.nick,at:winterDate(),gift:'🎁'});house=true;await sv()}
     islandMessage=house?`Будиночок додано на острів «${target.title}»!`:`Твій будиночок уже є на острові «${target.title}».`;
    }else if(target){islandMessage=`Гра була з предмета «${SEED.subjects.find(s=>s.id===r.subject)?.n||r.subject}», але обрано острів «${current?.title||'не обрано'}». Будиночок цього разу не зараховано.`}
   }
   u.gc.push(gm[1]);const gain=coinGain(u,g);u.coins+=gain;u.xp+=g;act(u,'live','',r.me.c||0,0);sync(u);await su(u.nick,u);await sl();return J({gain,rank:rk+1,house,islandMessage,me:pub(u)});}
  return E('?');}
 if(A.r==='s'){
  const u=await gu(A.n);if(!u)return J({err:'Немає акаунта'},401);
  if(path==='me')return J(pub(u));
  if(path==='island/select'){
   const subject=String(body.subject||'');if(!SUBJ.includes(subject))return E('Обери предмет острова');
   if(['de','es'].includes(subject)&&u.lang!==subject)return E('Обери свою іноземну мову спочатку');
   u.currentIsland=subject;await su(u.nick,u);return J({ok:1,currentIsland:subject});
  }
  if(path==='island/claim'){
   const subject=String(body.subject||'');if(!SUBJ.includes(subject))return E('Обери предмет острова');
   if(u.currentIsland!==subject)return E('Спочатку обери цей острів у списку предметів');
   const i=db.islands[subject];if(!i)return E('Острів цього предмета не знайдено');
   const today=winterDate();i.claims=i.claims||{};u.islandDays=u.islandDays||{};
   if((u.islandDay===today&&!Object.keys(u.islandDays).length)||u.islandDays[subject]===today||i.claims[u.nick]===today)return E('Цукерки на цьому острові вже зібрані сьогодні — повертайся завтра!');
   const amount=(5+(i.bonus||0))*(i.multiplier||1);i.candies=(i.candies||0)+amount;i.claims[u.nick]=today;
   u.islandDay=today;u.islandDays[subject]=today;u.islandCandy=(u.islandCandy||0)+amount;await sv();await su(u.nick,u);
   return J({gain:amount,island:islandPub(i),claimedToday:true,personalCandies:u.islandCandy});
  }
  if(path==='santa'){
   const today=winterDate(),day=winterDay(today),win=today>=WINTER_START&&today<=WINTER_END;
   const santa=u.santa||{last:'',claimed:[]},claimed=Array.isArray(santa.claimed)?santa.claimed:[],prizes=Array.from({length:32},(_,i)=>{const n=i+1,r=winterPrize(n);return{day:n,...r,claimed:claimed.includes(n)}});
   if(req.method!=='POST')return J({day:win?day:0,active:win,claimedToday:santa.last===today,prizes,end:WINTER_END});
   if(!win)return E('Святкова скринька відкриється 30 листопада');
   if(santa.last===today)return E('Сьогодні подарунок уже забрано — повертайся завтра!');
   const reward=winterPrize(day);let gain=0;
   if(reward.coins){gain=coinGain(u,reward.coins);u.coins+=gain}
   else if(!u.own.includes(reward.item))u.own.push(reward.item);
   santa.last=today;santa.claimed=Array.from(new Set([...claimed,day]));u.santa=santa;sync(u);await su(u.nick,u);await sl();
   const prizesNow=prizes.map(x=>({...x,claimed:santa.claimed.includes(x.day)}));
   return J({ok:1,gain,reward,day,claimedToday:true,prizes:prizesNow,me:pub(u)});
  }
  if(path==='score'){
   if(!['quiz','blitz','game'].includes(body.mode))return E('Невідомий режим гри');
   if(body.mode==='quiz'&&(!SUBJ.includes(body.s)||!Number.isInteger(+body.l)||+body.l<0||!Array.isArray(db.q[body.s]?.[+body.l])))return E('Некоректний предмет або рівень');
   const t=Math.max(0,Math.min(20,Math.floor(Number(body.t)||0))),c=Math.max(0,Math.min(t,Math.floor(Number(body.c)||0)));
   const total=body.mode==='quiz'?Math.min(t,db.q[body.s][+body.l].length):t,correct=Math.min(c,total);
   const g=body.mode==='blitz'?correct*3:body.mode==='game'?correct*2:correct*2+(total&&correct===total?5:0);
   const gain=coinGain(u,g);u.coins+=gain;u.xp+=g;
   if(body.mode==='quiz'){const k=body.s+':'+body.l;u.st[k]=Math.max(u.st[k]||0,correct)}
   act(u,body.mode,body.mode==='quiz'?body.s:'',correct,total,body.w);
   sync(u);await su(u.nick,u);await sl();return J({gain,me:pub(u)});}
  if(path==='olres'){
   const o=db.olymp.find(x=>x.id===body.id);
   if(!o||o.until<Date.now())return E('Олімпіаду завершено');
   o.res=o.res||{};if(o.res[u.nick])return E('Ти вже брав(ла) участь');
   const c=Math.max(0,Math.min(o.qs.length,Math.floor(Number(body.c)||0))),ms=Math.max(0,Math.min(1800000,Math.floor(Number(body.ms)||0)));o.res[u.nick]={c,ms};
   const g=c*5,gain=coinGain(u,g);u.coins+=gain;u.xp+=g;act(u,'olymp',o.subject,c,o.qs.length);sync(u);
   await sv();await su(u.nick,u);await sl();return J({gain,me:pub(u)});}
  if(path==='buy'){
   const it=db.shop.find(x=>x.id===body.id);
   if(!it)return E('Немає такого товару');
   if(it.limited&&!u.own.includes(it.id))return E('Цю святкову нагороду можна отримати лише в календарі Діда Мороза');
   if(!Number.isSafeInteger(it.p)||it.p<0)return E('Цей товар має некоректну ціну');
   if(!u.own.includes(it.id)){if(u.coins<it.p)return E('Не вистачає мідкоїнів');u.coins-=it.p;u.own.push(it.id)}
   if(u.eq[it.s]===it.id)delete u.eq[it.s];else u.eq[it.s]=it.id;sync(u);await su(u.nick,u);await sl();return J({me:pub(u)});}
  if(path==='promo'){
   const code=String(body.code||'').trim().toUpperCase().replace(/[^A-Z0-9_-]/g,'').slice(0,32),prize=PROMO_CODES[code];
   if(!prize)return E('Промокод не знайдено');u.promos=Array.isArray(u.promos)?u.promos:[];
   if(u.promos.includes(code))return E('Ти вже використав(ла) цей промокод');
   const gain=coinGain(u,prize.coins);u.promos.push(code);u.coins+=gain;sync(u);await su(u.nick,u);await sl();return J({gain,title:prize.title,me:pub(u)});
  }
  if(path==='wheel'){const d=td();if(u.wd===d)return E('Сьогодні вже крутив(ла) — приходь завтра!');
   const P=[5,10,15,20,30,50,10,5],k=Math.floor(Math.random()*P.length),gain=coinGain(u,P[k]);u.wd=d;u.coins+=gain;u.xp+=P[k];sync(u);await su(u.nick,u);await sl();return J({k,gain,me:pub(u)});}
  if(path==='bossfight'){
   const b=db.boss;if(!b)return E('Боса немає');
   if(b.hp<=0)return E('Боса вже переможено!');if(b.until<Date.now())return E('Час бою вийшов');
   if(LGS.includes(b.subject)&&u.lang!==b.subject)return E('Цей бос для іншої мови');
   const d=td();if(!u.bd||u.bd.d!==d)u.bd={d,n:0};
   if(u.bd.n>=3)return E('Сьогодні раунди закінчились — приходь завтра');
   const t=Math.max(0,Math.min(5,Math.floor(Number(body.t)||0))),c=Math.max(0,Math.min(t,Math.floor(Number(body.c)||0))),dm=Math.min(c,b.hp);
   u.bd.n++;b.hp-=dm;b.hits[u.nick]=(b.hits[u.nick]||0)+dm;if(b.hp<=0)b.won=Date.now();
   const g=c*2,gain=coinGain(u,g);u.coins+=gain;u.xp+=g;act(u,'boss',b.subject,c,t);sync(u);
   await sv();await su(u.nick,u);await sl();return J({gain,hp:b.hp,me:pub(u)});}
  if(path==='bossclaim'){
   const b=db.boss;if(!b||b.hp>0)return E('Бос ще живий');
   const h=b.hits[u.nick]||0;if(!h)return E('Ти не бився з босом');
   u.bc=u.bc||[];if(u.bc.includes(b.id))return E('Нагороду вже отримано');
   const top=Object.entries(b.hits).sort((x,y)=>y[1]-x[1])[0][0]===u.nick,g=40+(top?30:0),gain=coinGain(u,g);
   u.bc.push(b.id);u.coins+=gain;u.xp+=g;sync(u);await su(u.nick,u);await sl();return J({gain,top,me:pub(u)});}
  if(path==='qclaim'){const q=QS.find(x=>x.id===body.id),d=dqv(u);if(!q||d.cl.includes(q.id)||!q.ok(d))return E('Ще не виконано');u.dq=d;d.cl.push(q.id);const gain=coinGain(u,q.r);u.coins+=gain;u.xp+=q.r;sync(u);await su(u.nick,u);await sl();return J({gain,me:pub(u)});}
  if(path==='setlang'){if(!LGS.includes(body.lang))return E('?');u.lang=body.lang;await su(u.nick,u);return J({me:pub(u)});}
  if(path==='setlook'){const h=+body.hair;if(Number.isInteger(h)&&h>=0&&h<11)u.eq.hair=h;if(/^#[0-9a-f]{6}$/i.test(body.hc))u.eq.hc=body.hc;sync(u);await su(u.nick,u);await sl();return J({me:pub(u)});}
  if(path==='setcol'){if(!/^#[0-9a-f]{6}$/i.test(body.col))return E('?');u.eq.col=body.col;sync(u);await su(u.nick,u);await sl();return J({me:pub(u)});}
  return E('?');
 }
 // ===== вчитель =====
 if(path==='live-sets'){
  const subject=String(body.subject||new URL(req.url).searchParams.get('subject')||'');
  if(!SUBJ.includes(subject)||!can(subject))return J({err:'Це не твій предмет'},403);
  const key='liveq:'+subject,sets=JSON.parse(await K.get(key)||'[]');
  if(body.action==='delete'){const next=sets.filter(x=>x.id!==String(body.id));await K.put(key,JSON.stringify(next));return J({sets:next})}
  if(body.action==='save'){
   const title=String(body.title||'').trim().slice(0,60);if(!title)return E('Вкажи назву теми уроку');
   const cleaned=cleanQs(body.qs);if(cleaned.err)return E(cleaned.err);
   const id=String(body.id||'');const item={id:id||'lq'+Date.now(),title,qs:cleaned.qs,updated:Date.now()};
   const i=sets.findIndex(x=>x.id===id);if(i>=0)sets[i]=item;else{if(sets.length>=100)return E('Максимум 100 збережених наборів');sets.unshift(item)}
   await K.put(key,JSON.stringify(sets));return J({sets})
  }
  return J({sets});
 }
 if(path==='saveq'){
  if(!SUBJ.includes(body.subject)||!can(body.subject))return J({err:'Це не твій предмет'},403);
  const cleaned=cleanLevels(body.levels);if(cleaned.err)return E(cleaned.err);
  db.q[body.subject]=cleaned.levels;await sv();return J({ok:1});}
 if(path==='olymp'){
  if(body.del){const o=db.olymp.find(x=>x.id===body.del);
   if(!o||!can(o.subject))return J({err:'Заборонено'},403);
   db.olymp=db.olymp.filter(x=>x.id!==body.del);await sv();return J({ok:1});}
  if(!SUBJ.includes(body.subject)||!can(body.subject))return J({err:'Це не твій предмет'},403);
  const cleaned=cleanQs(body.qs);if(cleaned.err)return E(cleaned.err);
  const title=String(body.title||'').trim().slice(0,60);if(!title)return E('Дай олімпіаді назву');
  const days=Math.max(1,Math.min(30,Math.floor(Number(body.days)||3)));
  db.olymp.push({id:'o'+Date.now(),title,subject:body.subject,
   until:Date.now()+days*864e5,qs:cleaned.qs,res:{}});
  await sv();return J({ok:1});}
 if(path==='island-create'){
  const subject=String(body.subject||''),title=String(body.title||'Новорічний острів').trim().slice(0,50);
  if(!can(subject))return J({err:'Це не твій предмет'},403);
  const i=db.islands[subject];if(!i)return E('Острів цього предмета не знайдено');
  const s=SEED.subjects.find(x=>x.id===subject);i.title=title||`5-А ${s?.n||subject}`;await sv();return J({ok:1,island:islandPub(i)});
 }
 if(path==='island-upgrade'){
  const subject=String(body.subject||''),i=db.islands[subject];if(!i)return E('Острів цього предмета не знайдено');
  if(!can(i.subject))return J({err:'Керувати островом може вчитель його предмета'},403);
  const offers={double:{cost:200,apply:()=>{i.multiplier=2}},bonus:{cost:120,apply:()=>{i.bonus=(i.bonus||0)+3}},lights:{cost:80,apply:()=>{i.lights=true}}},u=offers[body.upgrade];
  if(!Object.hasOwn(offers,body.upgrade))return E('Немає такого покращення');i.upgrades=i.upgrades||[];
  if(i.upgrades.includes(body.upgrade))return E('Це покращення вже придбано');
  if((i.candies||0)<u.cost)return E('У спільній скарбниці замало цукерок');
  i.candies-=u.cost;u.apply();i.upgrades.push(body.upgrade);await sv();
  return J({ok:1,island:islandPub(i)});
 }
 if(path==='boss'){
  if(body.del){if(db.boss&&!can(db.boss.subject))return J({err:'Заборонено'},403);db.boss=null;await sv();return J({ok:1});}
  if(!can(body.subject))return J({err:'Це не твій предмет'},403);
  const t=String(body.title||'').trim().slice(0,40);if(!t)return E('Дай босу назву');
  let qs=null;
  if(body.qs){const r=cleanQs(body.qs);if(r.err)return E(r.err);qs=r.qs}
  else{const has=body.subject==='all'?Object.values(db.q).some(L=>L.flat().length):(db.q[body.subject]||[]).flat().length;if(!has)return E('У предмета немає питань')}
  const hp=Math.min(Math.max(Math.round(+body.hp)||200,10),5000);
  db.boss={id:'b'+Date.now(),title:t,e:String(body.e||'🐉').slice(0,8),subject:body.subject,hp,max:hp,
   until:Date.now()+Math.min(Math.max(+body.days||7,1),30)*864e5,qs,hits:{}};
  await sv();return J({ok:1});}
 if(path==='report'){
  const L=await K.list({prefix:'u:'}),us=[];
  for(const k of L.keys){const u=JSON.parse(await K.get(k.name)||'null');if(u)us.push(u)}
  const rows=us.map(u=>({n:u.nick,c:u.coins,x:u.xp,sk:skv(u).n,la:u.last||0,tot:adm?u.tot||[0,0]:[0,0],ac:adm?u.ac||{}:(u.ac&&u.ac[A.s]?{[A.s]:u.ac[A.s]}:{})}));
  const ms={};for(const u of us)for(const [k,v] of Object.entries(u.ms||{})){if(!adm&&k.split('|')[0]!==A.s)continue;ms[k]=(ms[k]||0)+v}
  const top=Object.entries(ms).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,n])=>({s:k.split('|')[0],q:k.slice(k.indexOf('|')+1),n}));
  return J({rows,top});}
 if(!adm)return J({err:'Тільки класний керівник'},403);
 if(path==='users'){
  const users=[];let cursor;
  do{
   const page=await K.list({prefix:'u:',limit:1000,...(cursor?{cursor}:{})});
   for(const key of page.keys){const u=JSON.parse(await K.get(key.name)||'null');if(u)users.push({n:u.nick,c:Number(u.coins)||0})}
   cursor=page.list_complete?undefined:page.cursor;
  }while(cursor);
  users.sort((a,b)=>a.n.localeCompare(b.n,'uk',{sensitivity:'base'}));
  return J({users});
 }
 if(path==='shop'){
  if(!Array.isArray(body.items)||body.items.length>300)return E('Некоректний список товарів');
  const slots=new Set(['hat','face','outfit','pet','bg','anim','aura','gloves']),ids=new Set(),items=[];
  for(const x of body.items){
   if(!x||typeof x!=='object'||!slots.has(x.s)||typeof x.id!=='string'||! /^[\w-]{1,40}$/.test(x.id)||ids.has(x.id))return E('Перевір категорію та унікальний код кожного товару');
   const price=Number(x.p);if(!Number.isSafeInteger(price)||price<0||price>1000000)return E('Ціна має бути від 0 до 1 000 000 мідкоїнів');
   ids.add(x.id);items.push({...x,id:x.id,s:x.s,e:String(x.e||'🎁').slice(0,16),n:String(x.n||'Новий товар').trim().slice(0,60),p:price})
  }
  for(const it of SANTA_LIMITED)if(!ids.has(it.id))items.push(it);
  db.shop=items;await sv();return J({ok:1});}
 if(path==='coins'){const u=await gu(nick);if(!u)return E('Немає такого учня');
  const delta=Number(body.delta);if(!Number.isFinite(delta))return E('Введи коректну кількість мідкоїнів');
  u.coins=Math.max(0,Math.min(1000000000,u.coins+Math.trunc(delta)));sync(u);await su(nick,u);await sl();return J({ok:1,coins:u.coins});}
 if(path==='deluser'){delete lb[nick];await K.delete('u:'+nick);await sl();return J({ok:1});}
 return E('?');
}


