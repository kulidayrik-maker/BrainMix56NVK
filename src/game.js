// Live-гра: classic / team / race / heist / robotrun / freeze / king / tree / snowball. Одна кімната = один Durable Object.
const POOL=[{t:'g',v:30},{t:'g',v:50},{t:'g',v:75},{t:'g',v:100},{t:'g',v:150},{t:'g',v:200},{t:'bomb'},{t:'steal'},{t:'swap'},{t:'x2'}],
 pk=()=>({...POOL[Math.floor(Math.random()*POOL.length)]}),pick=l=>l[Math.floor(Math.random()*l.length)];
const sh=a=>[...a].sort(()=>Math.random()-.5),R=o=>new Response(JSON.stringify(o));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rand=(a,b)=>a+Math.random()*(b-a);

const ROBOT_GOAL = 15;
const GHOST_NEED = 3; // скільки правильних відповідей поспіль потрібно привиду, щоб повернутись
const ROBOT_COLS = 12;
const ROBOT_ROWS = 8;
const ROBOT_RUN_MS = 9000;
const ROBOT_WARNING_MS = 15000;
const ROBOT_SHOCK_MS = 2200;
const LIVE_MODES=['classic','team','race','heist','robotrun','freeze','king','tree','snowball','lava','workshop','giftquest','cocoa','peak','cyberhack'];

function robotAlive(g){return Object.values(g.players||{}).filter(p=>p.alive!==false)}
function startRobotQA(g){
 g.phase='qa';g.progress=0;g.goal=ROBOT_GOAL;g.safeTiles=[];g.wave=0;
 for(const p of Object.values(g.players)){
  p.alive=true;p.dir={x:0,y:0};p.dirUntil=0;p.lastMove=Date.now();
  p.lastRobotAns=null;p.x=rand(7,93);p.y=rand(7,93);
 }
}
function startRobotRun(g,now,first=false){
 g.phase='run';g.runStart=now;g.runEnd=now+ROBOT_RUN_MS;g.warningStart=0;g.warningEnd=0;g.electricStart=0;g.electricEnd=0;g.safeTiles=[];
 if(first){g.totalEnd=now+g.dur*1000;g.started=now;g.wave=1;}else{g.wave=(g.wave||1)+1;}
 for(const p of robotAlive(g)){p.dir={x:0,y:0};p.dirUntil=0;p.lastMove=now;}
}
function makeSafeTiles(g){
 const alive=robotAlive(g).length;
 // A reasonable number of glowing cells, shared by players without per-cell capacity.
 const count=Math.max(4,Math.min(14,Math.ceil(alive/3)+2));
 const cells=[];const used=new Set();
 while(cells.length<count){const c=Math.floor(Math.random()*ROBOT_COLS),r=Math.floor(Math.random()*ROBOT_ROWS),k=c+':'+r;if(used.has(k))continue;used.add(k);cells.push({c,r});}
 return cells;
}
function startRobotWarning(g,now){
 g.phase='warning';g.warningStart=now;g.warningEnd=now+ROBOT_WARNING_MS;g.safeTiles=makeSafeTiles(g);
 for(const p of robotAlive(g)){p.dir={x:0,y:0};p.dirUntil=now+700;p.lastMove=now;}
}
function playerTile(p){
 const c=Math.min(ROBOT_COLS-1,Math.max(0,Math.floor(clamp(p.x,0,99.999)/100*ROBOT_COLS)));
 const r=Math.min(ROBOT_ROWS-1,Math.max(0,Math.floor(clamp(p.y,0,99.999)/100*ROBOT_ROWS)));
 return {c,r};
}
function isOnSafeTile(g,p){const t=playerTile(p);return (g.safeTiles||[]).some(z=>z.c===t.c&&z.r===t.r)}
function startRobotElectric(g,now){
 g.phase='electric';g.electricStart=now;g.electricEnd=now+ROBOT_SHOCK_MS;
 let eliminated=0;
 for(const p of Object.values(g.players)){
  if(p.alive===false)continue;
  if(!isOnSafeTile(g,p)){p.alive=false;p.diedAt=now;p.dir={x:0,y:0};p.dirUntil=0;eliminated++;}
  else{p.dir={x:0,y:0};p.dirUntil=0;}
 }
 g.lastEliminated=eliminated;g.lastShockAt=now;
}
function finishRobotElectric(g,now){
 if(!robotAlive(g).length){g.phase='end';g.reason='caught';g.ended=now;return;}
 if(g.totalEnd&&now>=g.totalEnd){g.phase='end';g.reason='escaped';g.ended=now;return;}
 startRobotRun(g,now,false);
}
function advanceRobot(g,now){
 if(g.mode!=='robotrun'||g.phase==='lobby'||g.phase==='qa'||g.phase==='end')return false;
 let changed=false;
 // Movement is server-authoritative; the same room state is shared by all classmates.
 if(g.phase==='run'||g.phase==='warning'){
  for(const p of robotAlive(g)){
   const dt=clamp(now-(p.lastMove||now),0,800);p.lastMove=now;
   if(now>p.dirUntil&&p.dir&&(p.dir.x||p.dir.y)){p.dir={x:0,y:0};changed=true;}
   if(dt&&p.dir&&(p.dir.x||p.dir.y)){
    const nx=clamp(p.x+p.dir.x*0.032*dt,2,98),ny=clamp(p.y+p.dir.y*0.032*dt,2,98);
    if(nx!==p.x||ny!==p.y)changed=true;p.x=nx;p.y=ny;
   }
  }
  if(g.phase==='run'&&now>=g.runEnd){startRobotWarning(g,now);changed=true;}
  else if(g.phase==='warning'&&now>=g.warningEnd){startRobotElectric(g,now);changed=true;}
 }
 if(g.phase==='electric'&&now>=g.electricEnd){finishRobotElectric(g,now);changed=true;}
 if(g.phase!=='end'&&g.totalEnd&&now>=g.totalEnd){g.phase='end';g.reason=robotAlive(g).length?'escaped':'caught';g.ended=now;changed=true;}
 if(g.phase!=='end'&&g.phase!=='qa'&&g.phase!=='electric'&&!robotAlive(g).length){g.phase='end';g.reason='caught';g.ended=now;changed=true;}
 return changed;
}

export class Game{
 constructor(s){this.s=s}
 async fetch(req){
  const a=new URL(req.url).pathname.slice(1),b=await req.json().catch(()=>({})),now=Date.now();
  if(!this.g)this.g=await this.s.storage.get('g');
  let g=this.g;const save=()=>this.s.storage.put('g',this.g);
  if(a==='init'){
   g=this.g={mode:b.mode||'classic',phase:'vote',voteModes:LIVE_MODES,votingClosed:false,voteTie:[],qi:-1,per:b.per,dur:b.dur,subject:b.subject,owner:b.owner||'',t0:0,end:0,players:{},treeGoal:25,cocoa:0,cocoaGoal:0,
    qs:b.qs.map(q=>{const o=sh(q.slice(1).map((t,i)=>[t,i===0]));return{q:q[0],a:o.map(x=>x[0]),c:o.findIndex(x=>x[1])}})};
   await save();return R({ok:1});
  }
  if(!g)return R({err:'Гри з таким PIN не існує'});
  let changed=advanceRobot(g,now);const P=Object.values(g.players),robot=g.mode==='robotrun',race=g.mode==='race',n=g.qs.length;
  // автоматичні переходи: питання закінчується за таймером або коли відповіли всі; гонка — коли вийшов час або всі фінішували
  if(g.phase==='q'&&(now>=g.t0+g.per*1000||(P.length&&P.every(p=>p.ans[g.qi]))))g.phase='result';
  if(g.phase==='race'&&(now>=g.end||(P.length&&P.every(p=>p.i>=n))))g.phase='end';
  if(['start','next','end','vote-close','pause','resume'].includes(a)){
   if(!(b.s==='admin'||b.s===g.subject||(g.owner&&b.host===g.owner)))return R({err:'Керувати грою може лише її творець або вчитель цього предмета'});
   if(a==='pause'){
    if(!['q','race'].includes(g.phase))return R({err:'Поставити на паузу можна лише питання або гонку'});
    g.pausedPhase=g.phase;g.pausedLeft=g.phase==='q'?Math.max(0,g.t0+g.per*1000-now):Math.max(0,g.end-now);g.phase='paused';await save();return R({ok:1,left:g.pausedLeft});
   }
   if(a==='resume'){
    if(g.phase!=='paused'||!['q','race'].includes(g.pausedPhase))return R({err:'Гра зараз не на паузі'});
    if(g.pausedPhase==='q')g.t0=now-(g.per*1000-(g.pausedLeft||0));else g.end=now+(g.pausedLeft||0);
    g.phase=g.pausedPhase;delete g.pausedPhase;delete g.pausedLeft;await save();return R({ok:1});
   }
   if(a==='vote-close'){
    if(g.phase!=='vote')return R({err:'Голосування вже завершено'});
    if(!P.length)return R({err:'Дочекайся, поки приєднається хоча б один учень'});
    const counts=Object.fromEntries((g.voteModes||LIVE_MODES).map(id=>[id,0]));
    for(const pl of P)if(Object.hasOwn(counts,pl.vote))counts[pl.vote]++;
    const missing=P.filter(pl=>!pl.vote).length;if(missing)return R({err:`Ще ${missing} учн${missing===1?'ень не проголосував':'і не проголосували'}`});
    const high=Math.max(...Object.values(counts)),tied=Object.keys(counts).filter(id=>counts[id]===high);
    if(b.mode){if(!tied.includes(b.mode))return R({err:'Обери один із режимів, що набрали найбільше голосів'});}
    else if(tied.length>1){g.voteTie=tied;await save();return R({tie:true,tiedModes:tied,counts})}
    const winner=b.mode||tied[0];g.mode=winner;g.phase='lobby';g.voteWinner=winner;g.voteTie=[];g.votingClosed=true;await save();return R({ok:1,mode:winner,counts});
   }
   if(a==='start'&&g.phase!=='lobby')return R({err:g.phase==='vote'?'Спочатку проголосуйте за режим гри':'Гру вже не можна почати'});
   if(a==='start'&&g.phase==='lobby'){
    if(g.mode==='cyberhack'&&(!P.length||P.some(pl=>!pl.cyberPass)))return R({err:'Усі гравці мають обрати пароль перед стартом'});
    if(g.mode==='cocoa')g.cocoaGoal=Math.max(8,Math.min(30,P.length*2));
    if(g.voteModes&&!g.votingClosed)return R({err:'Спочатку заверши голосування за режим'});
    if(robot){if(!P.length)return R({err:'Спочатку дочекайся хоча б одного учня'});startRobotQA(g);}
    else if(race){g.phase='race';g.end=now+g.dur*1000}
    else{g.qi=0;g.phase='q';if(g.mode==='lava')g.lava=0}g.t0=now;
   }
   else if(a==='next'&&!race&&!robot){if(g.phase==='q')g.phase='result';else if(g.phase==='result'){
    if(g.mode==='cyberhack'&&P.some(pl=>pl.cyberPending))return R({err:'Зачекай, поки всі відкриють свою винагороду'});
    if(g.mode==='lava'){
     g.lava=(g.lava||0)+1;
     for(const pl of P)if(pl.alive!==false&&(pl.height||0)<=g.lava)pl.alive=false;
     if(P.filter(pl=>pl.alive!==false).length<=1){g.phase='end';g.lavaWinner=P.find(pl=>pl.alive!==false)?.nick||''}
    }
    g.qi++;if(g.qi>=n)g.phase='end';else if(g.phase!=='end'){g.phase='q';g.t0=now}
   }}
   else if(a==='end'){g.phase='end';if(robot){g.reason='host';g.ended=now}}
   await save();return R({ok:1});
  }
  const p=g.players[b.nick];
  if(a==='join'){
   if(g.phase==='end')return R({err:'Гру завершено'});
   if(!p&&!['vote','lobby'].includes(g.phase))return R({err:'Гра вже почалася — приєднання закрито'});
   if(!p&&g.votingClosed)return R({err:'Голосування завершено — приєднання закрито'});
   if(robot&&g.phase!=='lobby'&&!p)return R({err:'Гра вже почалася — приєднання закрито'});
   if(robot&&Object.keys(g.players).length>=40&&!p)return R({err:'У Robot Run можна до 40 гравців'});
   if(!p)g.players[b.nick]={s:0,st:0,c:0,ans:{},i:0,pu:0,hid:[],t:P.length%2,ch:{},ev:[],eq:{},vote:null,ice:0,height:g.mode==='lava'?1:0,nick:b.nick,
    ri:0,correct:0,wrong:0,charge:0,snowballs:0,snowCorrect:0,snowHits:0,snowSplats:0,snowLastAt:0,snowThrown:-1,toys:0,toyAction:-1,cyberPass:null,cyberPending:false,cyberOptions:[],cyberGuesses:{},cyberResult:null,cyberStage:"idle",cyberTarget:"",x:rand(7,93),y:rand(7,93),alive:true,dir:{x:0,y:0},lastMove:now,dirUntil:0,lastRobotAns:null};
   g.players[b.nick].eq=b.eq||g.players[b.nick].eq||{};await save();return R({ok:1});
  }
  if(a==='cyber-password'){
   if(g.mode!=='cyberhack'||g.phase!=='lobby'||!p||![0,1,2].includes(b.code))return R({err:'Пароль можна обрати лише в кімнаті Кіберзламу'});
   p.cyberPass=b.code;await save();return R({ok:1,ready:true});
  }
  if(a==='vote'){
   if(g.phase!=='vote')return R({err:'Голосування вже завершено'});
   if(!p)return R({err:'Спочатку приєднайся до гри'});
   if(!(g.voteModes||LIVE_MODES).includes(b.mode))return R({err:'Обери режим зі списку'});
   p.vote=b.mode;await save();return R({ok:1,mode:p.vote});
  }
  if(robot&&changed)await save();
  if(a==='answer'){
   if(robot){
    if(p&&p.alive===false&&['run','warning'].includes(g.phase)){
     const qi=Number.isInteger(+b.qi)?+b.qi:p.ri;if(qi!==p.ri)return R({err:'Це питання вже застаріло'});
     const q=g.qs[p.ri%n],ok=+b.k===q.c;p.lastRobotAns={ok,at:now};p.ri=(p.ri+1)%n;p.gh=ok?(p.gh||0)+1:0;
     let revived=false;
     if(p.gh>=GHOST_NEED){p.gh=0;p.alive=true;p.x=rand(7,93);p.y=rand(7,93);p.dir={x:0,y:0};p.dirUntil=0;p.lastMove=now;p.revived=(p.revived||0)+1;revived=true}
     await save();return R({ok:1,correct:ok,revived,gh:p.gh||0,need:GHOST_NEED});
    }
    if(g.phase!=='qa'||!p)return R({err:'Зараз не можна відповідати'});
    const qi=Number.isInteger(+b.qi)?+b.qi:p.ri;
    if(qi!==p.ri)return R({err:'Це питання вже застаріло'});
    const q=g.qs[p.ri%n],ok=+b.k===q.c;
    p.lastRobotAns={ok,at:now};
    if(ok){p.correct++;p.c++;p.s+=100;p.ri=(p.ri+1)%n;g.progress=Math.min(ROBOT_GOAL,g.progress+1);}
    else p.wrong++;
    if(g.progress>=ROBOT_GOAL)startRobotRun(g,now,true);
    await save();return R({ok:1,correct:ok,progress:g.progress,goal:ROBOT_GOAL,phase:g.phase});
   }
   if(race){if(g.phase==='race'&&p&&p.i<n){const q=g.qs[p.i],ok=b.k===q.c,pts=ok?100+Math.min(p.st,5)*20:0;
     p.st=ok?p.st+1:0;if(ok){p.c++;if(p.st%3===0)p.pu++}p.s+=pts;p.i++;p.hid=[];await save();return R({ok,c:q.c,pts})}
    return R({err:'Не можна відповісти'})}
   let knocked='';
   if(g.phase==='q'&&p&&!p.ans[g.qi]){const ok=b.k===g.qs[g.qi].c,sec=(now-g.t0)/1000;
    const hs=['heist','giftquest','cyberhack'].includes(g.mode),pts=hs?0:ok?Math.round(500+500*Math.max(0,1-sec/g.per))+Math.min(p.st,5)*50:0;
    p.st=ok?p.st+1:0;p.c+=ok?1:0;p.s+=pts;
    if(g.mode==='freeze')p.ice=Math.max(0,Math.min(3,(p.ice||0)+(ok?-1:1)));
    if(g.mode==='king'&&ok){
     p.height=Math.min(8,(p.height||0)+1);
     const rival=Object.entries(g.players).find(([name,other])=>name!==b.nick&&(other.height||0)===p.height);
     if(rival){knocked=rival[0];rival[1].height=Math.max(0,p.height-1)}
     if(p.height>=8)g.phase='end';
    }
    if(g.mode==='lava'){if(p.alive!==false)p.height=Math.max(0,(p.height||1)+(ok?1:-1));if(!ok)p.wrong=(p.wrong||0)+1;if(ok)p.correct=(p.correct||0)+1}
    if(g.mode==='tree'&&ok){g.treeCount=(g.treeCount||0)+1;if(g.treeCount>=g.treeGoal)g.phase='end'}
    if(g.mode==='snowball'&&ok){p.snowCorrect=(p.snowCorrect||0)+1;if(p.snowCorrect>=3){p.snowballs=(p.snowballs||0)+1;p.snowCorrect-=3}}
    if(g.mode==='workshop'&&ok)p.toys=(p.toys||0)+1;
    if(g.mode==='cocoa'&&ok){g.cocoa=(g.cocoa||0)+1;if(g.cocoa>=g.cocoaGoal)g.phase='end'}
    if(g.mode==='peak'&&ok)p.height=Math.min(n,(p.height||0)+1);
    if(g.mode==='cyberhack'){p.cyberPending=!!ok;p.cyberOptions=ok?sh(['credits','credits','multiplier','nothing','hack']).slice(0,3):[];p.cyberStage=ok?'reward':'done';p.cyberTarget='';p.cyberResult=ok?null:{type:'miss'};}
    p.ans[g.qi]={k:b.k,ok,pts};if(hs&&ok)p.ch[g.qi]={o:[0,1,2].map(pk),k:-1,r:null};await save()}
   return R({ok:1,knocked});
  }
  if(a==='throw'){
   const target=g.players[b.target];
   if(g.mode!=='snowball'||g.phase!=='result'||!p||!target||b.target===b.nick)return R({err:'Зараз не можна кидати сніжок'});
   if((p.snowballs||0)<1)return R({err:'У тебе немає сніжків — дай правильну відповідь у наступному раунді'});
   if(p.snowThrown===g.qi)return R({err:'У цьому раунді ти вже кинув(ла) сніжок'});
   p.snowballs--;p.snowThrown=g.qi;p.snowHits=(p.snowHits||0)+1;target.snowSplats=(target.snowSplats||0)+1;
   target.snowLastBy=b.nick;target.snowLastAt=now;await save();return R({ok:1,target:b.target});
  }
  if(a==='orange'){
   const target=g.players[b.target];
   if(!p||!target||b.target===b.nick||!p.eq||p.eq.pet!=='pcap')return R({err:'Немає капібари'});
   if(['lobby','vote','end','paused'].includes(g.phase))return R({err:'Зараз не можна'});
   if(now-(p.capAt||0)<18000)return R({err:'Капібара ще готує апельсин'});
   p.capAt=now;target.orangeBy=b.nick;target.orangeAt=now;await save();return R({ok:1,target:b.target});
  }
  if(a==='move'&&robot){
   if(!['run','warning'].includes(g.phase)||!p||p.alive===false)return R({err:'Ти вже не можеш рухатися'});
   let dx=clamp(Number(b.dx)||0,-1,1),dy=clamp(Number(b.dy)||0,-1,1),m=Math.hypot(dx,dy);
   if(m>1){dx/=m;dy/=m;}p.dir={x:dx,y:dy};p.dirUntil=now+1600;
   return R({ok:1}); // позиція живе в пам'яті Durable Object — без запису в сховище на кожен рух
  }
  if(a==='toy-steal'){
   const target=g.players[b.target];
   if(g.mode!=='workshop'||g.phase!=='result'||!p||!target||b.target===b.nick)return R({err:'Зараз не можна передати подарунок'});
   if(p.toyAction===g.qi)return R({err:'У цьому раунді ти вже використав(ла) свій хід'});
   if((target.toys||0)<1)return R({err:'У цього учня поки немає іграшок'});
   target.toys--;p.toys=(p.toys||0)+1;p.toyAction=g.qi;await save();return R({ok:1,toys:p.toys});
  }
  if(a==='cyber-reward'){
   if(g.mode!=='cyberhack'||g.phase!=='result'||!p||!p.cyberPending||p.cyberStage!=='reward'||![0,1,2].includes(b.choice))return R({err:'Зараз не можна відкрити цю винагороду'});
   const type=p.cyberOptions[b.choice];
   if(type==='hack'){const targets=Object.entries(g.players).filter(([name,x])=>name!==b.nick&&(x.s||0)>0);if(!targets.length){p.cyberPending=false;p.cyberStage='done';p.cyberResult={type:'empty'};}else{p.cyberStage='target';p.cyberResult={type:'hack'};}}
   else{let value=0;if(type==='credits'){value=150;p.s+=value;}else if(type==='multiplier'){value=p.s;p.s=Math.min(999999,p.s*2);}p.cyberPending=false;p.cyberStage='done';p.cyberResult={type,value};}
   await save();return R({ok:1,type,result:p.cyberResult});
  }
  if(a==='cyber-target'){
   const target=g.players[b.target];if(g.mode!=='cyberhack'||g.phase!=='result'||!p||!p.cyberPending||p.cyberStage!=='target'||!target||b.target===b.nick||(target.s||0)<1)return R({err:'Обери суперника зі скарбом'});
   p.cyberTarget=b.target;p.cyberStage='guess';await save();return R({ok:1,target:b.target,choices:[0,1,2].filter(code=>!(p.cyberGuesses[b.target]||[]).includes(code))});
  }
  if(a==='cyber-guess'){
   const target=g.players[p&&p.cyberTarget];if(g.mode!=='cyberhack'||g.phase!=='result'||!p||!p.cyberPending||p.cyberStage!=='guess'||!target||![0,1,2].includes(b.code))return R({err:'Спочатку обери суперника'});
   const tried=p.cyberGuesses[target.nick]||[];if(tried.includes(b.code))return R({err:'Цей варіант уже перевіряли'});
   if(target.cyberPass===b.code){const value=Math.min(target.s,Math.max(1,Math.round(target.s*.25)));target.s-=value;p.s+=value;p.cyberHacks=(p.cyberHacks||0)+1;p.cyberResult={type:'success',value,target:target.nick};}
   else{p.cyberGuesses[target.nick]=[...tried,b.code];p.cyberResult={type:'wrong',target:target.nick};}
   p.cyberPending=false;p.cyberStage='done';p.cyberTarget='';await save();return R({ok:1,result:p.cyberResult});
  }
  if(a==='chest'){const c=p&&p.ch&&p.ch[g.qi];
   if((g.mode==='heist'||g.mode==='giftquest')&&g.phase==='result'&&c&&c.k<0&&[0,1,2].includes(b.k)){
    const o=c.o[b.k],r={t:o.t,v:0},others=Object.entries(g.players).filter(([k])=>k!==b.nick),
     ev=(x,t)=>(x.ev=x.ev||[]).push({q:g.qi,t});
    if(o.t==='g'){p.s+=o.v;r.v=o.v}
    else if(o.t==='bomb'){const l=Math.round(p.s*.25);p.s-=l;r.v=-l}
    else if(o.t==='x2'){const x=Math.min(p.s,300);p.s+=x;r.v=x}
    else if(o.t==='steal'){const l=others.filter(([,x])=>x.s>0);
     if(!l.length){p.s+=25;r.t='g';r.v=25;r.no=1}
     else{const [tn,tp]=pick(l),m=Math.max(1,Math.round(tp.s*.3));tp.s-=m;p.s+=m;r.v=m;r.n=tn;ev(tp,'🕵️ '+b.nick+' вкрав у тебе '+m+' 🪙')}}
    else{if(!others.length){p.s+=25;r.t='g';r.v=25;r.no=1}
     else{const [tn,tp]=pick(others),d=tp.s-p.s;[p.s,tp.s]=[tp.s,p.s];r.v=d;r.n=tn;ev(tp,'🔄 '+b.nick+' помінявся з тобою скарбом')}}
    c.k=b.k;c.r=r;await save()}
   return R({ok:1});
  }
  if(a==='fifty'){if(race&&p&&p.pu>0&&!p.hid.length&&p.i<n){const c=g.qs[p.i].c;
    p.hid=sh([0,1,2,3].filter(i=>i!==c)).slice(0,2);p.pu--;await save()}return R({ok:1});}
  const cq=robot?((g.phase==='qa'||(p&&p.alive===false&&['run','warning'].includes(g.phase)))&&p?g.qs[p.ri%n]:null):(race?(p&&p.i<n?g.qs[p.i]:null):g.qs[g.qi]);
  const res=g.phase==='result';
  const robotLeft=robot?(g.phase==='run'?Math.max(0,(g.runEnd-now)/1000):g.phase==='warning'?Math.max(0,(g.warningEnd-now)/1000):g.phase==='electric'?Math.max(0,(g.electricEnd-now)/1000):0):0;
  const voteModes=g.voteModes||[],voteCounts=Object.fromEntries(voteModes.map(id=>[id,0])),voteNames=Object.fromEntries(voteModes.map(id=>[id,[]]));
  for(const [name,pl] of Object.entries(g.players))if(Object.hasOwn(voteCounts,pl.vote)){voteCounts[pl.vote]++;voteNames[pl.vote].push(name)}
  return R({mode:g.mode,phase:g.phase,qi:g.qi,n,report:g.phase==='end'?{players:P.map(pl=>{const answered=robot?(pl.correct||0)+(pl.wrong||0):race?(pl.i||0):Object.keys(pl.ans||{}).length,correct=pl.c||pl.correct||0;return{n:pl.nick,c:correct,wrong:Math.max(pl.wrong||0,answered-correct),score:pl.s||0,answered}}),questions:g.qs.map((q,i)=>({q:q.q,correct:q.c,answers:P.filter(pl=>pl.ans&&pl.ans[i]).length,correctCount:P.filter(pl=>pl.ans&&pl.ans[i]&&pl.ans[i].ok).length}))}:undefined,per:robot?(g.phase==='warning'?15:g.phase==='run'?ROBOT_RUN_MS/1000:g.phase==='electric'?ROBOT_SHOCK_MS/1000:1):(race?g.dur:g.per),
   votes:voteModes.length?{modes:voteModes,counts:voteCounts,names:voteNames,voted:P.filter(pl=>pl.vote).length,total:P.length,myVote:p&&p.vote||'',tiedModes:g.voteTie||[],closed:!!g.votingClosed}:undefined,
   left:g.phase==='paused'?Math.max(0,(g.pausedLeft||0)/1000):robot?robotLeft:(race?(g.phase==='race'?Math.max(0,(g.end-now)/1000):0):(g.phase==='q'?Math.max(0,(g.t0+g.per*1000-now)/1000):0)),
   players:Object.entries(g.players).map(([name,pl])=>({n:name,eq:pl.eq,s:pl.s,c:pl.c,i:pl.i,t:pl.t,d:!!pl.ans[g.qi],k:!!(pl.ch&&pl.ch[g.qi]&&pl.ch[g.qi].k>=0),o:res&&!!(pl.ans[g.qi]&&pl.ans[g.qi].ok),ice:pl.ice||0,height:pl.height||0,snowballs:pl.snowballs||0,snowCorrect:pl.snowCorrect||0,snowHits:pl.snowHits||0,snowSplats:pl.snowSplats||0,snowThrown:pl.snowThrown===g.qi,toys:pl.toys||0,toyAction:pl.toyAction===g.qi,cyberReady:!!pl.cyberPass,cyberPending:!!pl.cyberPending,cyberHacks:pl.cyberHacks||0,snowLastBy:pl.snowLastBy||'',snowLastAt:pl.snowLastAt||0,orangeBy:pl.orangeBy||'',orangeAt:pl.orangeAt||0,x:pl.x,y:pl.y,dx:pl.dir&&pl.dir.x||0,dy:pl.dir&&pl.dir.y||0,alive:pl.alive!==false,moving:!!(robot&&['run','warning'].includes(g.phase)&&pl.alive!==false&&now<pl.dirUntil&&Math.hypot(pl.dir.x,pl.dir.y)>.05),correct:pl.correct||0,wrong:pl.wrong||0,charge:0,last:pl.lastRobotAns&&pl.lastRobotAns.at,stun:false})).sort((x,y)=>(Number(y.alive)-Number(x.alive))||y.s-x.s),
   tm:g.mode==='team'?[0,1].map(t=>P.filter(x=>x.t===t).reduce((a,x)=>a+x.s,0)):undefined,
   tree:g.mode==='tree'?{decorations:g.treeCount||0,goal:g.treeGoal||25}:undefined,
   cocoa:g.mode==='cocoa'?{cups:g.cocoa||0,goal:g.cocoaGoal||8}:undefined,
   peak:g.mode==='peak'?{goal:n}:undefined,
   cyberPending:g.mode==='cyberhack'?P.filter(pl=>pl.cyberPending).length:undefined,
   lava:g.mode==='lava'?{level:g.lava||0,winner:g.lavaWinner||'',alive:P.filter(pl=>pl.alive!==false).length}:undefined,
   q:cq?{q:cq.q,a:cq.a,c:robot?undefined:res?cq.c:undefined,cnt:res?cq.a.map((_,i)=>P.filter(x=>x.ans[g.qi]&&x.ans[g.qi].k===i).length):undefined,i:robot?p.ri:undefined}:null,
   robot:robot?{progress:g.progress||0,goal:ROBOT_GOAL,wave:g.wave||0,runLeft:g.phase==='run'?Math.max(0,(g.runEnd-now)/1000):0,timeLeft:g.phase==='warning'?Math.max(0,(g.warningEnd-now)/1000):0,electricLeft:g.phase==='electric'?Math.max(0,(g.electricEnd-now)/1000):0,safeTiles:g.safeTiles||[],totalLeft:g.totalEnd?Math.max(0,(g.totalEnd-now)/1000):0,aliveCount:robotAlive(g).length,deadCount:Object.values(g.players).filter(pl=>pl.alive===false).length,lastEliminated:g.lastEliminated||0,reason:g.reason||''}:undefined,
   me:p?{cs:p.ch&&p.ch[g.qi]?(p.ch[g.qi].k<0?'open':'done'):'',cr:p.ch&&p.ch[g.qi]?p.ch[g.qi].r:null,ev:(p.ev||[]).filter(x=>x.q===g.qi).map(x=>x.t),s:p.s,st:p.st,c:p.c,i:robot?p.ri:p.i,pu:p.pu,hid:p.hid,t:p.t,ans:robot?p.lastRobotAns:p.ans[g.qi],ice:p.ice||0,height:p.height||0,snowballs:p.snowballs||0,snowCorrect:p.snowCorrect||0,snowHits:p.snowHits||0,snowSplats:p.snowSplats||0,snowThrown:p.snowThrown===g.qi,toys:p.toys||0,toyAction:p.toyAction===g.qi,cyber:{pass:p.cyberPass,stage:p.cyberStage||'idle',pending:!!p.cyberPending,options:p.cyberOptions||[],target:p.cyberTarget||'',guesses:p.cyberTarget?[0,1,2].filter(code=>!(p.cyberGuesses[p.cyberTarget]||[]).includes(code)):[],result:p.cyberResult||null,hacks:p.cyberHacks||0},snowLastBy:p.snowLastBy||'',snowLastAt:p.snowLastAt||0,charge:0,correct:p.correct||0,wrong:p.wrong||0,x:p.x,y:p.y,alive:p.alive!==false,gh:p.gh||0,rv:p.revived||0,need:GHOST_NEED}:null});
 }
}

