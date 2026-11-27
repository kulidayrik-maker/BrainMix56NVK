// Live-гра: режими classic / team / race. Одна кімната = один Durable Object
// Скрині для режиму «Пограбування банку»
const POOL=[{t:'g',v:30},{t:'g',v:50},{t:'g',v:75},{t:'g',v:100},{t:'g',v:150},{t:'g',v:200},{t:'bomb'},{t:'steal'},{t:'swap'},{t:'x2'}],
 pk=()=>({...POOL[Math.floor(Math.random()*POOL.length)]}),pick=l=>l[Math.floor(Math.random()*l.length)];
const sh=a=>[...a].sort(()=>Math.random()-.5),R=o=>new Response(JSON.stringify(o));
export class Game{
 constructor(s){this.s=s}
 async fetch(req){
  const a=new URL(req.url).pathname.slice(1),b=await req.json().catch(()=>({})),now=Date.now();
  if(!this.g)this.g=await this.s.storage.get('g');
  let g=this.g;const save=()=>this.s.storage.put('g',this.g);
  if(a==='init'){g=this.g={mode:b.mode,phase:'lobby',qi:-1,per:b.per,dur:b.dur,subject:b.subject,t0:0,end:0,players:{},
   qs:b.qs.map(q=>{const o=sh(q.slice(1).map((t,i)=>[t,i===0]));return{q:q[0],a:o.map(x=>x[0]),c:o.findIndex(x=>x[1])}})};
   await save();return R({ok:1})}
  if(!g)return R({err:'Гри з таким PIN не існує'});
  const P=Object.values(g.players),race=g.mode==='race',n=g.qs.length;
  if(g.phase==='q'&&(now>=g.t0+g.per*1000||(P.length&&P.every(p=>p.ans[g.qi]))))g.phase='result';
  if(g.phase==='race'&&(now>=g.end||(P.length&&P.every(p=>p.i>=n))))g.phase='end';
  if(['start','next','end'].includes(a)){
   if(!(b.s==='admin'||b.s===g.subject))return R({err:'Це не твоя гра'});
   if(a==='start'&&g.phase==='lobby'){if(race){g.phase='race';g.end=now+g.dur*1000}else{g.qi=0;g.phase='q'}g.t0=now}
   else if(a==='next'&&!race){if(g.phase==='q')g.phase='result';else if(g.phase==='result'){g.qi++;if(g.qi>=n)g.phase='end';else{g.phase='q';g.t0=now}}}
   else if(a==='end')g.phase='end';
   await save();return R({ok:1})}
  const p=g.players[b.nick];
  if(a==='join'){if(g.phase==='end')return R({err:'Гру завершено'});
   if(!p)g.players[b.nick]={s:0,st:0,c:0,ans:{},i:0,pu:0,hid:[],t:P.length%2,ch:{},ev:[]};
   g.players[b.nick].eq=b.eq;await save();return R({ok:1})}
  if(a==='answer'){
   if(race){if(g.phase==='race'&&p&&p.i<n){const q=g.qs[p.i],ok=b.k===q.c,pts=ok?100+Math.min(p.st,5)*20:0;
     p.st=ok?p.st+1:0;if(ok){p.c++;if(p.st%3===0)p.pu++}p.s+=pts;p.i++;p.hid=[];await save();return R({ok,c:q.c,pts})}
    return R({err:'Не можна відповісти'})}
   if(g.phase==='q'&&p&&!p.ans[g.qi]){const ok=b.k===g.qs[g.qi].c,sec=(now-g.t0)/1000;
    const hs=g.mode==='heist',pts=hs?0:ok?Math.round(500+500*Math.max(0,1-sec/g.per))+Math.min(p.st,5)*50:0;
    p.st=ok?p.st+1:0;p.c+=ok?1:0;p.s+=pts;p.ans[g.qi]={k:b.k,ok,pts};if(hs&&ok)p.ch[g.qi]={o:[0,1,2].map(pk),k:-1,r:null};await save()}
   return R({ok:1})}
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
   return R({ok:1})}
  if(a==='fifty'){if(race&&p&&p.pu>0&&!p.hid.length&&p.i<n){const c=g.qs[p.i].c;
    p.hid=sh([0,1,2,3].filter(i=>i!==c)).slice(0,2);p.pu--;await save()}return R({ok:1})}
  const cq=race?(p&&p.i<n?g.qs[p.i]:null):g.qs[g.qi],res=g.phase==='result';
  return R({mode:g.mode,phase:g.phase,qi:g.qi,n,per:race?g.dur:g.per,
   left:race?(g.phase==='race'?Math.max(0,(g.end-now)/1000):0):(g.phase==='q'?Math.max(0,(g.t0+g.per*1000-now)/1000):0),
   players:Object.entries(g.players).map(([n,p])=>({n,eq:p.eq,s:p.s,c:p.c,i:p.i,t:p.t,d:!!p.ans[g.qi],k:!!(p.ch&&p.ch[g.qi]&&p.ch[g.qi].k>=0),o:res&&!!(p.ans[g.qi]&&p.ans[g.qi].ok)})).sort((x,y)=>y.s-x.s),
   tm:g.mode==='team'?[0,1].map(t=>P.filter(x=>x.t===t).reduce((a,x)=>a+x.s,0)):undefined,
   q:cq&&(g.phase==='q'||res||g.phase==='race')?{q:cq.q,a:cq.a,c:res?cq.c:undefined,cnt:res?cq.a.map((_,i)=>P.filter(x=>x.ans[g.qi]&&x.ans[g.qi].k===i).length):undefined}:null,
   me:p?{cs:p.ch&&p.ch[g.qi]?(p.ch[g.qi].k<0?'open':'done'):'',cr:p.ch&&p.ch[g.qi]?p.ch[g.qi].r:null,ev:(p.ev||[]).filter(x=>x.q===g.qi).map(x=>x.t),s:p.s,st:p.st,c:p.c,i:p.i,pu:p.pu,hid:p.hid,t:p.t,ans:p.ans[g.qi]}:null})
 }
}
