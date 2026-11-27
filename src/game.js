// Live-гра (Kahoot-стиль): одна кімната = один Durable Object
const sh=a=>[...a].sort(()=>Math.random()-.5),R=o=>new Response(JSON.stringify(o));
export class Game{
 constructor(s){this.s=s}
 async fetch(req){
  const a=new URL(req.url).pathname.slice(1),b=await req.json().catch(()=>({})),now=Date.now();
  if(!this.g)this.g=await this.s.storage.get('g');
  let g=this.g;const save=()=>this.s.storage.put('g',this.g);
  if(a==='init'){g=this.g={phase:'lobby',qi:-1,per:b.per,subject:b.subject,t0:0,players:{},
   qs:b.qs.map(q=>{const o=sh(q.slice(1).map((t,i)=>[t,i===0]));return{q:q[0],a:o.map(x=>x[0]),c:o.findIndex(x=>x[1])}})};
   await save();return R({ok:1})}
  if(!g)return R({err:'Гри з таким PIN не існує'});
  const P=Object.values(g.players);
  if(g.phase==='q'&&(now>=g.t0+g.per*1000||(P.length&&P.every(p=>p.ans[g.qi]))))g.phase='result';
  if(['start','next','end'].includes(a)){
   if(!(b.s==='admin'||b.s===g.subject))return R({err:'Це не твоя гра'});
   if(a==='start'&&g.phase==='lobby'){g.qi=0;g.phase='q';g.t0=now}
   else if(a==='next'){if(g.phase==='q')g.phase='result';else if(g.phase==='result'){g.qi++;if(g.qi>=g.qs.length)g.phase='end';else{g.phase='q';g.t0=now}}}
   else if(a==='end')g.phase='end';
   await save();return R({ok:1})}
  if(a==='join'){if(g.phase==='end')return R({err:'Гру завершено'});
   const p=g.players[b.nick]||(g.players[b.nick]={s:0,st:0,c:0,ans:{}});p.eq=b.eq;await save();return R({ok:1})}
  if(a==='answer'){const p=g.players[b.nick];
   if(g.phase==='q'&&p&&!p.ans[g.qi]){const ok=b.k===g.qs[g.qi].c,sec=(now-g.t0)/1000;
    const pts=ok?Math.round(500+500*Math.max(0,1-sec/g.per))+Math.min(p.st,5)*50:0;
    p.st=ok?p.st+1:0;p.c+=ok?1:0;p.s+=pts;p.ans[g.qi]={k:b.k,ok,pts};await save()}
   return R({ok:1})}
  const cq=g.qs[g.qi],res=g.phase==='result',p=g.players[b.nick];
  return R({phase:g.phase,qi:g.qi,n:g.qs.length,per:g.per,left:g.phase==='q'?Math.max(0,(g.t0+g.per*1000-now)/1000):0,
   players:Object.entries(g.players).map(([n,p])=>({n,eq:p.eq,s:p.s,c:p.c,d:!!p.ans[g.qi]})).sort((x,y)=>y.s-x.s),
   q:cq&&(g.phase==='q'||res)?{q:cq.q,a:cq.a,c:res?cq.c:undefined,cnt:res?cq.a.map((_,i)=>P.filter(x=>x.ans[g.qi]&&x.ans[g.qi].k===i).length):undefined}:null,
   me:p?{s:p.s,st:p.st,c:p.c,ans:p.ans[g.qi]}:null})
 }
}
