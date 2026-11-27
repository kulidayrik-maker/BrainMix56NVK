import SEED from './seed.js';
// Паролі вчителів (усі починаються з NVK56VCHITEL). Зберігаються ТІЛЬКИ на сервері.
// 'admin' = класний керівник (Укр. мова): повний доступ до всього.
const TP={
 'NVK56VCHITEL385':'admin',
 'NVK56VCHITEL-MAT-714':'math','NVK56VCHITEL-DEU-258':'de','NVK56VCHITEL-ESP-639':'es',
 'NVK56VCHITEL-IST-472':'hist','NVK56VCHITEL-ZBD-815':'zbd','NVK56VCHITEL-PRY-396':'nat',
 'NVK56VCHITEL-LIT-527':'lit','NVK56VCHITEL-INF-683':'inf','NVK56VCHITEL-ZAR-941':'zar','NVK56VCHITEL-ART-274':'art'};
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json'}});
const E=s=>J({err:s},400),enc=new TextEncoder();
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
async function sig(env,t){const k=await crypto.subtle.importKey('raw',enc.encode(env.SECRET||'change-me-in-settings'),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(await crypto.subtle.sign('HMAC',k,enc.encode(t)))}
const sha=async t=>b64(await crypto.subtle.digest('SHA-256',enc.encode(t)));
async function mk(env,p){const b=btoa(unescape(encodeURIComponent(JSON.stringify({...p,e:Date.now()+6048e5}))));return b+'.'+await sig(env,b)}
async function ck(env,req){const [b,s]=(req.headers.get('authorization')||'').slice(7).split('.');if(!s||s!==await sig(env,b))return null;try{const p=JSON.parse(decodeURIComponent(escape(atob(b))));return p.e>Date.now()?p:null}catch{return null}}

export async function onRequest({request:req,env,params}){
 const path=[].concat(params.path||[]).join('/'),body=req.method==='POST'?await req.json().catch(()=>({})):{};
 const A=await ck(env,req),K=env.BM;
 if(!K)return E('KV namespace BM не підключено');
 const db=JSON.parse(await K.get('db')||'null')||{q:SEED.q,olymp:[],shop:SEED.shop};
 if(!db.shop||!db.shop[0]||!db.shop[0].s)db.shop=SEED.shop;
 const lb=JSON.parse(await K.get('lb')||'{}');
 const sv=()=>K.put('db',JSON.stringify(db)),sl=()=>K.put('lb',JSON.stringify(lb));
 const gu=async n=>{const u=JSON.parse(await K.get('u:'+n)||'null');if(u&&(typeof u.eq!=='object'||!u.eq))u.eq={};return u},su=(n,u)=>K.put('u:'+n,JSON.stringify(u));
 const pub=u=>({nick:u.nick,coins:u.coins,xp:u.xp,own:u.own,eq:u.eq,st:u.st,lang:u.lang});
 const can=s=>A&&A.r==='t'&&(A.s==='admin'||A.s===s),adm=A&&A.r==='t'&&A.s==='admin';
 const sync=(u)=>{lb[u.nick]={c:u.coins,x:u.xp,a:u.eq}};
 const nick=String(body.nick||'').trim().slice(0,16);

 if(path==='data')return J({subjects:SEED.subjects,q:db.q,shop:db.shop,olymp:db.olymp});
 if(path==='lb')return J(lb);
 if(path==='reg'){
  if(nick.length<2||String(body.pass||'').length<4)return E('Нік ≥2, пароль ≥4 символи');
  if(await gu(nick))return E('Цей нік уже зайнятий');
  const u={nick,h:await sha(nick+body.pass),coins:20,xp:0,own:[],eq:'',st:{}};
  await su(nick,u);sync(u);await sl();return J({tok:await mk(env,{r:'s',n:nick}),me:pub(u)});}
 if(path==='login'){const u=await gu(nick);
  if(!u||u.h!==await sha(nick+body.pass))return E('Невірний нік або пароль');
  return J({tok:await mk(env,{r:'s',n:nick}),me:pub(u)});}
 if(path==='login-t'){const s=TP[String(body.pass||'').trim()];
  if(!s)return E('Невірний пароль вчителя');
  return J({tok:await mk(env,{r:'t',s}),role:s});}

 if(!A)return J({err:'Потрібен вхід'},401);

 const gm=path.match(/^game\/(\w+)(?:\/(\w+))?$/);
 if(gm){
  const gd=(c,a,b)=>env.GAME.get(env.GAME.idFromName(c)).fetch('https://g/'+a,{method:'POST',body:JSON.stringify(b)}).then(r=>r.json());
  const RR=async(a,b)=>{const r=await gd(gm[1],a,b);return r.err?E(r.err):J(r)};
  if(gm[1]==='new'){
   if(!can(body.subject))return J({err:'Це не твій предмет'},403);
   const L=(db.q[body.subject]||[]).flat();if(!L.length)return E('У предмета немає питань');
   const code=String(100000+Math.floor(Math.random()*900000));
   await gd(code,'init',{qs:L.sort(()=>Math.random()-.5).slice(0,Math.min(+body.n||10,30)),per:Math.min(Math.max(+body.per||20,5),60),subject:body.subject,mode:['team','race'].includes(body.mode)?body.mode:'classic',dur:Math.min(Math.max(+body.mins||5,1),30)*60});
   return J({code});}
  const a=gm[2]||'state';
  if(['start','next','end'].includes(a)){if(A.r!=='t')return J({err:'Тільки вчитель'},403);return RR(a,{s:A.s})}
  const u=A.r==='s'?await gu(A.n):null;
  if(a==='state')return RR('state',{nick:u?u.nick:''});
  if(!u)return E('Тільки учні');
  if(a==='join')return RR('join',{nick:u.nick,eq:u.eq});
  if(a==='fifty')return RR('fifty',{nick:u.nick});
  if(a==='answer')return RR('answer',{nick:u.nick,k:body.k});
  if(a==='claim'){const r=await gd(gm[1],'state',{nick:u.nick});
   if(r.phase!=='end'||!r.me)return E('Гра ще триває');
   u.gc=u.gc||[];if(u.gc.includes(gm[1]))return J({gain:0,me:pub(u)});
   const rk=r.players.findIndex(x=>x.n===u.nick),g=([30,20,10][rk]||5)+r.me.c*2;
   u.gc.push(gm[1]);u.coins+=g;u.xp+=g;sync(u);await su(u.nick,u);await sl();return J({gain:g,rank:rk+1,me:pub(u)});}
  return E('?');}
 if(A.r==='s'){
  const u=await gu(A.n);if(!u)return J({err:'Немає акаунта'},401);
  if(path==='me')return J(pub(u));
  if(path==='score'){
   const t=Math.min(+body.t||0,20),c=Math.min(+body.c||0,t);
   const g=body.mode==='blitz'?c*3:body.mode==='game'?c*2:c*2+(t&&c===t?5:0);
   u.coins+=g;u.xp+=g;
   if(body.mode==='quiz'){const k=body.s+':'+body.l;u.st[k]=Math.max(u.st[k]||0,c)}
   sync(u);await su(u.nick,u);await sl();return J({gain:g,me:pub(u)});}
  if(path==='olres'){
   const o=db.olymp.find(x=>x.id===body.id);
   if(!o||o.until<Date.now())return E('Олімпіаду завершено');
   o.res=o.res||{};if(o.res[u.nick])return E('Ти вже брав(ла) участь');
   const c=Math.min(+body.c||0,o.qs.length);o.res[u.nick]={c,ms:+body.ms||0};
   const g=c*5;u.coins+=g;u.xp+=g;sync(u);
   await sv();await su(u.nick,u);await sl();return J({gain:g,me:pub(u)});}
  if(path==='buy'){
   const it=db.shop.find(x=>x.id===body.id);
   if(!it)return E('Немає такого товару');
   if(!u.own.includes(it.id)){if(u.coins<it.p)return E('Не вистачає монет');u.coins-=it.p;u.own.push(it.id)}
   if(u.eq[it.s]===it.id)delete u.eq[it.s];else u.eq[it.s]=it.id;sync(u);await su(u.nick,u);await sl();return J({me:pub(u)});}
  if(path==='wheel'){const d=new Date().toISOString().slice(0,10);if(u.wd===d)return E('Сьогодні вже крутив(ла) — приходь завтра!');
   const P=[5,10,15,20,30,50,10,5],k=Math.floor(Math.random()*P.length);u.wd=d;u.coins+=P[k];u.xp+=P[k];sync(u);await su(u.nick,u);await sl();return J({k,gain:P[k],me:pub(u)});}
  if(path==='setlang'){if(!['de','es'].includes(body.lang))return E('?');u.lang=body.lang;await su(u.nick,u);return J({me:pub(u)});}
  if(path==='setlook'){const h=+body.hair;if(Number.isInteger(h)&&h>=0&&h<6)u.eq.hair=h;if(/^#[0-9a-f]{6}$/i.test(body.hc))u.eq.hc=body.hc;sync(u);await su(u.nick,u);await sl();return J({me:pub(u)});}
  if(path==='setcol'){if(!/^#[0-9a-f]{6}$/i.test(body.col))return E('?');u.eq.col=body.col;sync(u);await su(u.nick,u);await sl();return J({me:pub(u)});}
  return E('?');
 }
 // ===== вчитель =====
 if(path==='saveq'){
  if(!can(body.subject))return J({err:'Це не твій предмет'},403);
  db.q[body.subject]=body.levels;await sv();return J({ok:1});}
 if(path==='olymp'){
  if(body.del){const o=db.olymp.find(x=>x.id===body.del);
   if(!o||!can(o.subject))return J({err:'Заборонено'},403);
   db.olymp=db.olymp.filter(x=>x.id!==body.del);await sv();return J({ok:1});}
  if(!can(body.subject))return J({err:'Це не твій предмет'},403);
  if(!body.qs||!body.qs.length)return E('Додай питання');
  db.olymp.push({id:'o'+Date.now(),title:String(body.title).slice(0,60),subject:body.subject,
   until:Date.now()+(+body.days||3)*864e5,qs:body.qs,res:{}});
  await sv();return J({ok:1});}
 if(!adm)return J({err:'Тільки класний керівник'},403);
 if(path==='shop'){db.shop=body.items;await sv();return J({ok:1});}
 if(path==='coins'){const u=await gu(nick);if(!u)return E('Немає такого учня');
  u.coins=Math.max(0,u.coins+(+body.delta||0));sync(u);await su(nick,u);await sl();return J({ok:1,coins:u.coins});}
 if(path==='deluser'){delete lb[nick];await K.delete('u:'+nick);await sl();return J({ok:1});}
 return E('?');
}
