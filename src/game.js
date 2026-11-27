// Live-гра: classic / team / race / heist / robotrun. Одна кімната = один Durable Object.
const POOL=[{t:'g',v:30},{t:'g',v:50},{t:'g',v:75},{t:'g',v:100},{t:'g',v:150},{t:'g',v:200},{t:'bomb'},{t:'steal'},{t:'swap'},{t:'x2'}],
 pk=()=>({...POOL[Math.floor(Math.random()*POOL.length)]}),pick=l=>l[Math.floor(Math.random()*l.length)];
const sh=a=>[...a].sort(()=>Math.random()-.5),R=o=>new Response(JSON.stringify(o));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rand=(a,b)=>a+Math.random()*(b-a);

function robotZones(level,count){
 const n=Math.min(3,1+Math.floor(level/2)),cap=Math.ceil(count/n),zones=[];
 const spots=n===1?[[66,35]]:n===2?[[62,18],[64,58]]:[[63,10],[69,39],[62,68]];
 for(let i=0;i<n;i++)zones.push({id:i,x:spots[i][0]+rand(-4,4),y:spots[i][1]+rand(-3,3),w:25,h:23,cap});
 return zones;
}
function robotHazards(zones,level){
 const out=[],tries=level*3+2;
 for(let i=0;i<tries;i++){
  let x=rand(18,76),y=rand(8,82),w=rand(5,9),h=rand(7,12);
  if(zones.some(z=>x<z.x+z.w+2&&x+w>z.x-2&&y<z.y+z.h+2&&y+h>z.y-2))continue;
  out.push({x,y,w,h,phase:rand(0,6.28)});
 }
 return out;
}
function startRobotQA(g,now){
 g.phase='qa';g.round=(g.round||0)+1;g.progress=0;
 g.goal=Math.max(5,Math.min(24,Math.ceil(Object.keys(g.players).length*1.35)));
 g.qaStart=now;g.qaEnd=now+45000;g.threat=10;g.safeSince=0;g.zones=[];g.hazards=[];
 for(const p of Object.values(g.players)){p.dir={x:0,y:0};p.x=rand(12,26);p.y=rand(14,86);p.lastMove=now;p.dirUntil=0;p.stunUntil=0;p.lastRobotAns=null;}
}
function startRobotMini(g,now){
 const count=Math.max(1,Object.keys(g.players).length);
 g.phase='mini';g.miniStart=now;g.miniEnd=now+22000;g.safeSince=0;
 g.zones=robotZones(g.level,count);g.hazards=robotHazards(g.zones,g.level);
 for(const p of Object.values(g.players)){p.x=rand(9,24);p.y=rand(12,88);p.dir={x:0,y:0};p.dirUntil=0;p.lastMove=now;p.stunUntil=0;p.zappedAt=0;}
}
function robotSafe(g){
 const ps=Object.values(g.players);if(!ps.length)return false;
 const used=g.zones.map(()=>0);
 for(const p of ps){
  const i=g.zones.findIndex(z=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h);
  if(i<0)return false;used[i]++;
 }
 return used.every((n,i)=>n<=g.zones[i].cap);
}
function finishRobotMini(g,now,success){
 g.lastMini=success?'success':'retry';g.safeSince=0;
 if(success){
  g.level++;
  if(g.level>5){g.phase='end';g.reason='escaped';g.ended=now;return;}
  startRobotQA(g,now);
 }else{
  g.lives=Math.max(0,g.lives-1);
  if(g.lives<=0){g.phase='end';g.reason='caught';g.ended=now;return;}
  startRobotMini(g,now);
 }
}
function advanceRobot(g,now){
 if(g.mode!=='robotrun'||g.phase==='lobby'||g.phase==='end')return false;
 let changed=false;
 if(g.totalEnd&&now>=g.totalEnd){g.phase='end';g.reason='time';g.ended=now;return true;}
 if(g.phase==='qa'){
  g.threat=clamp(10+(now-g.qaStart)/45000*88,10,98);
  if(now>=g.qaEnd){g.qaRestarts=(g.qaRestarts||0)+1;g.progress=0;g.qaStart=now;g.qaEnd=now+45000;g.threat=12;changed=true;}
 }
 if(g.phase==='mini'){
  for(const p of Object.values(g.players)){
   const dt=clamp(now-(p.lastMove||now),0,550);p.lastMove=now;
   if(now>p.dirUntil&&p.dir&&(p.dir.x||p.dir.y)){p.dir={x:0,y:0};changed=true;}
   if(now<(p.stunUntil||0))continue;
   if(dt&&p.dir){
    const nx=clamp(p.x+p.dir.x*0.018*dt,4,96),ny=clamp(p.y+p.dir.y*0.018*dt,4,96);
    const hit=g.hazards.find(h=>nx>=h.x&&nx<=h.x+h.w&&ny>=h.y&&ny<=h.y+h.h);
    if(hit){p.stunUntil=now+850;p.dir={x:0,y:0};p.zappedAt=now;p.x=clamp(p.x-2,4,96);p.y=clamp(p.y,4,96);changed=true;}
    else{if(nx!==p.x||ny!==p.y)changed=true;p.x=nx;p.y=ny;}
   }
  }
  if(robotSafe(g)){
   if(!g.safeSince)g.safeSince=now;
   if(now-g.safeSince>=950){finishRobotMini(g,now,true);changed=true;}
  }else if(g.safeSince){g.safeSince=0;changed=true;}
  if(g.phase==='mini'&&now>=g.miniEnd){finishRobotMini(g,now,false);changed=true;}
 }
 return changed;
}

export class Game{
 constructor(s){this.s=s}
 async fetch(req){
  const a=new URL(req.url).pathname.slice(1),b=await req.json().catch(()=>({})),now=Date.now();
  if(!this.g)this.g=await this.s.storage.get('g');
  let g=this.g;const save=()=>this.s.storage.put('g',this.g);
  if(a==='init'){
   g=this.g={mode:b.mode,phase:'lobby',qi:-1,per:b.per,dur:b.dur,subject:b.subject,t0:0,end:0,players:{},
    qs:b.qs.map(q=>{const o=sh(q.slice(1).map((t,i)=>[t,i===0]));return{q:q[0],a:o.map(x=>x[0]),c:o.findIndex(x=>x[1])}})};
   await save();return R({ok:1});
  }
  if(!g)return R({err:'Гри з таким PIN не існує'});
  let changed=advanceRobot(g,now);const P=Object.values(g.players),robot=g.mode==='robotrun',race=g.mode==='race',n=g.qs.length;
  if(['start','next','end'].includes(a)){
   if(!(b.s==='admin'||b.s===g.subject))return R({err:'Це не твоя гра'});
   if(a==='start'&&g.phase==='lobby'){
    if(robot){if(!P.length)return R({err:'Спочатку дочекайся хоча б одного учня'});g.level=1;g.lives=3;g.qaRestarts=0;g.totalEnd=now+g.dur*1000;g.started=now;startRobotQA(g,now);}
    else if(race){g.phase='race';g.end=now+g.dur*1000}
    else{g.qi=0;g.phase='q'}g.t0=now;
   }
   else if(a==='next'&&!race&&!robot){if(g.phase==='q')g.phase='result';else if(g.phase==='result'){g.qi++;if(g.qi>=n)g.phase='end';else{g.phase='q';g.t0=now}}}
   else if(a==='end'){g.phase='end';if(robot){g.reason='host';g.ended=now}}
   await save();return R({ok:1});
  }
  const p=g.players[b.nick];
  if(a==='join'){
   if(g.phase==='end')return R({err:'Гру завершено'});
   if(robot&&g.phase!=='lobby'&&!p)return R({err:'Гра вже почалася — приєднання закрито'});
   if(robot&&Object.keys(g.players).length>=40&&!p)return R({err:'У Robot Run можна до 40 гравців'});
   if(!p)g.players[b.nick]={s:0,st:0,c:0,ans:{},i:0,pu:0,hid:[],t:P.length%2,ch:{},ev:[],eq:{},
    ri:0,correct:0,wrong:0,charge:0,x:18,y:50,dir:{x:0,y:0},lastMove:now,dirUntil:0,stunUntil:0,lastRobotAns:null};
   g.players[b.nick].eq=b.eq||g.players[b.nick].eq||{};await save();return R({ok:1});
  }
  if(robot&&changed)await save();
  if(a==='answer'){
   if(robot){
    if(g.phase!=='qa'||!p)return R({err:'Зараз не можна відповідати'});
    const qi=Number.isInteger(+b.qi)?+b.qi:p.ri;
    if(qi!==p.ri)return R({err:'Це питання вже застаріло'});
    const q=g.qs[p.ri%n],ok=+b.k===q.c;
    p.lastRobotAns={ok,at:now};
    if(ok){p.correct++;p.c++;p.s+=100;p.ri=(p.ri+1)%n;g.progress=Math.min(g.goal,g.progress+1);if(p.correct%2===0)p.charge=Math.min(5,p.charge+1);}
    else p.wrong++;
    if(g.progress>=g.goal)startRobotMini(g,now);
    await save();return R({ok:1,correct:ok,progress:g.progress,goal:g.goal,charge:p.charge,phase:g.phase});
   }
   if(race){if(g.phase==='race'&&p&&p.i<n){const q=g.qs[p.i],ok=b.k===q.c,pts=ok?100+Math.min(p.st,5)*20:0;
     p.st=ok?p.st+1:0;if(ok){p.c++;if(p.st%3===0)p.pu++}p.s+=pts;p.i++;p.hid=[];await save();return R({ok,c:q.c,pts})}
    return R({err:'Не можна відповісти'})}
   if(g.phase==='q'&&p&&!p.ans[g.qi]){const ok=b.k===g.qs[g.qi].c,sec=(now-g.t0)/1000;
    const hs=g.mode==='heist',pts=hs?0:ok?Math.round(500+500*Math.max(0,1-sec/g.per))+Math.min(p.st,5)*50:0;
    p.st=ok?p.st+1:0;p.c+=ok?1:0;p.s+=pts;p.ans[g.qi]={k:b.k,ok,pts};if(hs&&ok)p.ch[g.qi]={o:[0,1,2].map(pk),k:-1,r:null};await save()}
   return R({ok:1});
  }
  if(a==='move'&&robot){
   if(g.phase!=='mini'||!p)return R({err:'Зараз не час рухатися'});
   let dx=clamp(Number(b.dx)||0,-1,1),dy=clamp(Number(b.dy)||0,-1,1),m=Math.hypot(dx,dy);
   if(m>1){dx/=m;dy/=m;}p.dir={x:dx,y:dy};p.dirUntil=now+720;if(!dx&&!dy)p.lastMove=now;
   await save();return R({ok:1});
  }
  if(a==='boost'&&robot){
   if(g.phase!=='qa'||!p||p.charge<=0)return R({err:'Немає бустера'});
   p.charge--;g.progress=Math.min(g.goal,g.progress+1);p.s+=15;
   if(g.progress>=g.goal)startRobotMini(g,now);
   await save();return R({ok:1,progress:g.progress,goal:g.goal,charge:p.charge,phase:g.phase});
  }
  if(a==='chest'){const c=p&&p.ch&&p.ch[g.qi];
   if(g.mode==='heist'&&g.phase==='result'&&c&&c.k<0&&[0,1,2].includes(b.k)){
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
  const cq=robot?(g.phase==='qa'&&p?g.qs[p.ri%n]:null):(race?(p&&p.i<n?g.qs[p.i]:null):g.qs[g.qi]);
  const res=g.phase==='result';
  return R({mode:g.mode,phase:g.phase,qi:g.qi,n,per:robot?(g.phase==='mini'?22:45):(race?g.dur:g.per),
   left:robot?(g.phase==='qa'?Math.max(0,(g.qaEnd-now)/1000):g.phase==='mini'?Math.max(0,(g.miniEnd-now)/1000):0):(race?(g.phase==='race'?Math.max(0,(g.end-now)/1000):0):(g.phase==='q'?Math.max(0,(g.t0+g.per*1000-now)/1000):0)),
   players:Object.entries(g.players).map(([name,pl])=>({n:name,eq:pl.eq,s:pl.s,c:pl.c,i:pl.i,t:pl.t,d:!!pl.ans[g.qi],k:!!(pl.ch&&pl.ch[g.qi]&&pl.ch[g.qi].k>=0),o:res&&!!(pl.ans[g.qi]&&pl.ans[g.qi].ok),x:pl.x,y:pl.y,moving:!!(robot&&g.phase==='mini'&&now<pl.dirUntil&&Math.hypot(pl.dir.x,pl.dir.y)>.05),correct:pl.correct||0,wrong:pl.wrong||0,charge:pl.charge||0,last:pl.lastRobotAns&&pl.lastRobotAns.at,stun:!!(pl.stunUntil>now)})).sort((x,y)=>y.s-x.s),
   tm:g.mode==='team'?[0,1].map(t=>P.filter(x=>x.t===t).reduce((a,x)=>a+x.s,0)):undefined,
   q:cq?{q:cq.q,a:cq.a,c:robot?undefined:res?cq.c:undefined,cnt:res?cq.a.map((_,i)=>P.filter(x=>x.ans[g.qi]&&x.ans[g.qi].k===i).length):undefined,i:robot?p.ri:undefined}:null,
   robot:robot?{level:g.level||1,lives:g.lives||3,progress:g.progress||0,goal:g.goal||5,threat:g.phase==='qa'?clamp(10+(now-g.qaStart)/45000*88,10,98):g.phase==='mini'?clamp((now-g.miniStart)/22000*100,0,100):0,
    zones:g.zones||[],hazards:g.hazards||[],totalLeft:g.totalEnd?Math.max(0,(g.totalEnd-now)/1000):0,qaRestarts:g.qaRestarts||0,reason:g.reason||'',safeCount:Object.values(g.players).filter(pl=>(g.zones||[]).some(z=>pl.x>=z.x&&pl.x<=z.x+z.w&&pl.y>=z.y&&pl.y<=z.y+z.h)).length}:undefined,
   me:p?{cs:p.ch&&p.ch[g.qi]?(p.ch[g.qi].k<0?'open':'done'):'',cr:p.ch&&p.ch[g.qi]?p.ch[g.qi].r:null,ev:(p.ev||[]).filter(x=>x.q===g.qi).map(x=>x.t),s:p.s,st:p.st,c:p.c,i:robot?p.ri:p.i,pu:p.pu,hid:p.hid,t:p.t,ans:robot?p.lastRobotAns:p.ans[g.qi],charge:p.charge||0,correct:p.correct||0,wrong:p.wrong||0,x:p.x,y:p.y}:null});
 }
}
