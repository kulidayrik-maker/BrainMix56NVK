/* Mindo Robot Run — original 2D live arena and running character renderer. */
(()=>{
 const style=document.createElement('style');
 style.textContent=`
 .rr-wrap{position:relative;margin:14px 0 16px;border:1px solid #8e85cf88;border-radius:24px;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#302b62,#11152d 70%);box-shadow:0 18px 55px #0009,inset 0 1px #ffffff22}
 .rr-wrap:before{content:"";position:absolute;inset:0;pointer-events:none;z-index:1;border-radius:inherit;box-shadow:inset 0 0 38px #05081788}
 .rr-canvas{position:relative;z-index:0;display:block;width:100%;height:clamp(300px,48vw,470px);touch-action:none;outline:none}
 .rr-hud{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:12px 0}
 .rr-stat{border:1px solid #ffffff25;background:linear-gradient(145deg,#ffffff17,#ffffff08);border-radius:14px;padding:9px 13px;font-weight:900;box-shadow:inset 0 1px #ffffff12,0 5px 16px #0002}
 .rr-goal{height:14px;border:1px solid #ffffff2a;border-radius:20px;overflow:hidden;background:#ffffff17;margin:9px 0 14px;box-shadow:inset 0 2px 6px #0005}
 .rr-goal>i{display:block;height:100%;background:linear-gradient(90deg,#24d68a,#b8ff6a);box-shadow:0 0 18px #55ff9b;transition:width .25s}
 .rr-padrow{display:flex;align-items:center;justify-content:center;gap:22px;flex-wrap:wrap;margin:14px 0 4px;padding:16px;border:1px solid #ffffff20;border-radius:22px;background:linear-gradient(135deg,#ffffff10,#ffffff04);box-shadow:inset 0 1px #ffffff12}
 .rr-joy{width:136px;height:136px;flex:0 0 136px;border-radius:50%;border:2px solid #aeb8ff88;background:radial-gradient(circle at 50% 42%,#c9d2ff22,#5260a622 60%,#080d20 72%);position:relative;touch-action:none;user-select:none;-webkit-user-select:none;box-shadow:inset 0 0 25px #0008,0 0 0 7px #8792ff0d,0 10px 28px #0006;cursor:grab}
 .rr-joy:before{content:"";position:absolute;left:50%;top:50%;width:78px;height:78px;transform:translate(-50%,-50%);border:1px dashed #dbe1ff3d;border-radius:50%;pointer-events:none}
 .rr-joy:after{content:"▲";position:absolute;left:50%;top:10px;transform:translateX(-50%);color:#e1e5ff66;font-size:13px;pointer-events:none;text-shadow:0 0 8px #fff}
 .rr-nub{position:absolute;width:52px;height:52px;border-radius:50%;left:50%;top:50%;margin:-26px;background:linear-gradient(145deg,#d4d0ff,#7a8dff 55%,#5268db);border:2px solid #fff;box-shadow:0 5px 18px #0009,0 0 22px #8997ff88,inset 0 1px #fff;pointer-events:none;will-change:transform}
 .rr-hint{max-width:275px;color:#c2cbe5;font-size:13px;line-height:1.55}
 .rr-hint b{color:#fff}.rr-hint-title{font-size:11px;letter-spacing:1.4px;font-weight:950;color:#aab8ff;margin-bottom:7px}
 .rr-keycaps{display:flex;align-items:center;gap:5px;margin:9px 0 7px;flex-wrap:wrap}
 .rr-keycaps kbd{min-width:28px;height:28px;padding:3px 7px;display:inline-grid;place-items:center;border:1px solid #ffffff38;border-bottom-width:3px;border-radius:7px;background:linear-gradient(#313a60,#1a2342);color:white;font:900 12px system-ui;box-shadow:0 3px 0 #070b18}
 .rr-keycaps .rr-arrows{font-size:11px;color:#9da9cc;margin-left:4px}
 .rr-boost{border:1px solid #ffe27a;background:linear-gradient(135deg,#a65a17,#edb735);color:#281500;border-radius:15px;padding:13px 18px;font:inherit;font-weight:950;touch-action:none;box-shadow:0 5px 20px #ffcb4b35}
 .rr-boost:disabled{opacity:.35}
 .rr-answer{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
 .rr-answer button{border:1px solid #ffffff33;border-radius:16px;padding:16px;color:#fff;text-align:left;font:inherit;font-weight:850;min-height:68px;cursor:pointer;box-shadow:0 8px 18px #0003;transition:transform .13s,filter .13s}
 .rr-answer button:hover:not(:disabled){transform:translateY(-2px);filter:brightness(1.12)}
 .rr-answer button:disabled{opacity:.5}
 .rr-teamlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:7px;margin-top:12px}
 .rr-person{background:linear-gradient(145deg,#ffffff12,#ffffff06);border:1px solid #ffffff22;border-radius:13px;padding:8px;font-size:13px;display:flex;gap:7px;align-items:center;min-width:0}
 .rr-person b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .rr-message{border:1px solid #5bda9a55;background:linear-gradient(135deg,#2cbd7728,#2cbd770c);border-radius:15px;padding:12px 14px;margin:10px 0;box-shadow:0 6px 20px #0002}
 .rr-message[style*="ff647b"]{box-shadow:0 0 22px #ff526d22}
 @media(max-width:600px){.rr-answer{grid-template-columns:1fr}.rr-canvas{height:340px}.rr-joy{width:122px;height:122px;flex-basis:122px}.rr-padrow{gap:14px;padding:12px}.rr-hint{max-width:100%;text-align:center}.rr-keycaps{justify-content:center}}
 @media(prefers-reduced-motion:reduce){.rr-goal>i,.rr-answer button{transition:none}}
  `;
 document.head.append(style);
 let state=null,canvas=null,host=false,opts={},raf=0,sendTimer=0,moveDebounce=0,lastMoveSend=0,lastStatePerf=0,dir={x:0,y:0},keys=new Set(),joy=null,downId=null,lastSent='',renderPositions=new Map();
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const item=(id)=>id&&opts.shop&&opts.shop.find(x=>x.id===id);
 const colorFrom=(id,palette)=>{if(!id)return palette[0];if(id==='o10')return '#25b957';if(id==='o11')return '#dfc6a0';if(id==='o12')return '#c13b42';if(id==='o13')return '#26366e';if(id==='o14')return '#4a78a8';if(id==='o15')return '#e985a8';if(id==='o16')return '#ff7900';let h=0;for(let i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))>>>0;return palette[h%palette.length]};
 function rr(ctx,x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}}
 function drawRobot(c,x,y,scale,t){c.save();c.translate(x,y);c.scale(scale,scale);
  c.globalAlpha=.25;c.fillStyle='#000';c.beginPath();c.ellipse(0,35,43,12,0,0,Math.PI*2);c.fill();c.globalAlpha=1;
  c.fillStyle='#aab4c9';rr(c,-38,-18,76,53,13,'#8995ae','#d0d7e8');
  c.fillStyle='#bdc8dc';c.beginPath();c.arc(-27,13,16,0,Math.PI*2);c.fill();c.beginPath();c.arc(27,13,16,0,Math.PI*2);c.fill();
  c.fillStyle='#b9c3d6';rr(c,-34,-58,68,54,12,'#b3bfd4','#e0e7f4');
  c.fillStyle='#27142d';rr(c,-27,-51,54,40,9,'#30152f','#fa6d83');
  c.shadowColor='#ff315c';c.shadowBlur=15;c.fillStyle='#ff4d73';c.beginPath();c.arc(-11,-37,4,0,Math.PI*2);c.arc(11,-37,4,0,Math.PI*2);c.fill();c.shadowBlur=0;
  c.strokeStyle='#ff91a4';c.lineWidth=4;c.beginPath();c.moveTo(-14,-24);c.lineTo(0,-17);c.lineTo(14,-24);c.stroke();
  const swing=Math.sin(t/160)*.45;c.strokeStyle='#9da9c0';c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(-31,-8);c.lineTo(-54+Math.sin(swing)*8,8);c.moveTo(31,-8);c.lineTo(52,12+Math.cos(swing)*8);c.stroke();
  c.strokeStyle='#35dfff';c.lineWidth=3;c.shadowColor='#28e8ff';c.shadowBlur=18;c.beginPath();c.moveTo(53,12);for(let i=0;i<5;i++)c.lineTo(58+i*6,Math.sin(t/65+i*2)*9+12);c.stroke();
  c.restore();
 }
 function drawPerson(c,p,x,y,t,scale=1){
  const eq=p.eq||{},skin=eq.col||'#f1c27d',hair=eq.hc||'#39271d',shirt=colorFrom(eq.outfit,['#5e83eb','#e65d65','#28a978','#d99a2e','#8d5be2','#16a6b8']),pants=eq.outfit==='o12'?'#c13b42':'#24283b';
  const moving=!!(state&&['run','warning'].includes(state.phase)&&p.moving),phase=t/82+(p.x||0)*.05,walk=moving?Math.sin(phase):Math.sin(t/600)*.08,bob=moving?Math.abs(Math.sin(phase))*2.2:Math.sin(t/420)*.7;
  const hat=item(eq.hat),pet=item(eq.pet),face=item(eq.face),out=item(eq.outfit);
  c.save();c.translate(x,y-bob);c.rotate(clamp((p.dx||0)*.075,-.09,.09));c.scale((p.dx||0)<-.18?-scale:scale,scale);
  // soft contact shadow
  const shadow=c.createRadialGradient(0,29,2,0,29,23);shadow.addColorStop(0,'#0009');shadow.addColorStop(1,'#0000');c.fillStyle=shadow;c.beginPath();c.ellipse(0,29,23,8,0,0,Math.PI*2);c.fill();
  // legs: separate articulated pieces with a small running cycle
  const legA=walk*8,legB=-walk*8;
  const pantGrad=c.createLinearGradient(-9,8,9,29);pantGrad.addColorStop(0,'#48506a');pantGrad.addColorStop(.4,pants);pantGrad.addColorStop(1,'#101526');
  c.lineCap='round';c.lineJoin='round';c.strokeStyle=pantGrad;c.lineWidth=8;
  c.beginPath();c.moveTo(-5,9);c.lineTo(-7+legA,24);c.moveTo(5,9);c.lineTo(7+legB,24);c.stroke();
  if(eq.outfit==='o12'){c.save();c.strokeStyle='#17191e';c.lineWidth=1.8;for(let y=12;y<=24;y+=4){const k=(y-9)/15,lx=-5+(-7+legA+5)*k,rx=5+(7+legB-5)*k;c.beginPath();c.moveTo(lx-3.2,y);c.lineTo(lx+3.2,y);c.moveTo(rx-3.2,y);c.lineTo(rx+3.2,y);c.stroke()}c.strokeStyle='#f0d7c9';c.lineWidth=.85;for(let y=14;y<=22;y+=4){const k=(y-9)/15,lx=-5+(-7+legA+5)*k,rx=5+(7+legB-5)*k;c.beginPath();c.moveTo(lx-3,y+1.5);c.lineTo(lx+3,y+1.5);c.moveTo(rx-3,y+1.5);c.lineTo(rx+3,y+1.5);c.stroke()}c.strokeStyle='#f3dfd1';c.lineWidth=1.1;c.beginPath();c.moveTo(-7+legA,11);c.lineTo(-7+legA,22);c.moveTo(7+legB,11);c.lineTo(7+legB,22);c.stroke();c.restore()}
  c.strokeStyle='#ffffff38';c.lineWidth=1.5;c.beginPath();c.moveTo(-7+legA,13);c.lineTo(-7+legA,21);c.moveTo(7+legB,13);c.lineTo(7+legB,21);c.stroke();
  // sneakers with visible soles
  const shoe=(sx,sy,rot)=>{c.save();c.translate(sx,sy);c.rotate(rot);rr(c,-7,-3,15,8,3,'#f4f6ff','#aab4cf');rr(c,-7,2,16,3,2,'#30384d');c.fillStyle='#fff';c.fillRect(-3,-2,6,1);c.restore()};
  shoe(-9+legA,26,walk*.13);shoe(9+legB,26,-walk*.13);
  // torso and neck
  const body=c.createLinearGradient(-12,-7,12,17);body.addColorStop(0,'#ffffff55');body.addColorStop(.25,shirt);body.addColorStop(1,'#15172b');
  rr(c,-11,-7,22,25,7,body,'#ffffffa0');
  if(eq.outfit==='o12'){c.save();c.beginPath();c.roundRect(-10,-6,20,23,6);c.clip();c.fillStyle='#c13b42';c.fillRect(-11,-7,22,25);for(let xx=-10,col=0;xx<11;xx+=7,col++)for(let yy=-6,row=0;yy<19;yy+=7,row++)if((col+row)%2===0){c.fillStyle='#17191e';c.fillRect(xx,yy,4,4)}c.strokeStyle='#f3d9cc';c.lineWidth=.65;for(let yy=-3;yy<18;yy+=7){c.beginPath();c.moveTo(-10,yy);c.lineTo(10,yy);c.stroke()}c.strokeStyle='#f4e4d7';c.lineWidth=1.15;c.beginPath();c.moveTo(0,-5);c.lineTo(0,17);c.moveTo(-3,-6);c.lineTo(0,-1);c.lineTo(3,-6);c.stroke();for(const yy of [1,7,13]){c.beginPath();c.arc(0,yy,0.65,0,Math.PI*2);c.fillStyle='#fff0dc';c.fill()}c.restore()}
  c.fillStyle='#ffffff30';rr(c,-7,-4,4,17,2,'#ffffff2c');
  c.strokeStyle='#ffffff55';c.lineWidth=1;c.beginPath();c.moveTo(-7,1);c.lineTo(7,1);c.stroke();
  if(eq.outfit==='o10'){c.save();c.strokeStyle='#b8ffc8';c.lineWidth=1.1;c.beginPath();c.moveTo(-8,1);c.lineTo(8,1);c.moveTo(-9,7);c.lineTo(9,7);c.moveTo(-8,13);c.lineTo(8,13);c.stroke();c.fillStyle='#153e29';c.fillRect(2,-4,7,8);c.fillStyle='#43d36a';c.fillRect(3,-3,5,6);c.fillStyle='#123d29';c.fillRect(3,-3,2,2);c.fillRect(6,-3,2,2);c.fillRect(5,-1,2,2);c.fillRect(4,1,2,2);c.fillRect(6,1,2,2);c.fillStyle='#80512f';c.fillRect(-9,8,7,7);c.fillStyle='#45bf4c';c.fillRect(-9,8,7,1.5);c.fillStyle='#d2a06c';c.fillRect(-7,11,2,2);c.fillRect(-4,13,2,2);c.restore()}
  if(eq.outfit==='o16'){c.fillStyle='#ffe8a6';c.beginPath();c.moveTo(-7,-6);c.lineTo(0,1);c.lineTo(-2,-7);c.closePath();c.fill();c.beginPath();c.moveTo(7,-6);c.lineTo(0,1);c.lineTo(2,-7);c.closePath();c.fill();c.strokeStyle='#ffe8a6';c.lineWidth=1;c.beginPath();c.moveTo(0,1);c.lineTo(0,16);c.stroke();for(const yy of [3,8,13]){c.beginPath();c.arc(0,yy,0.7,0,Math.PI*2);c.fillStyle='#fff2bd';c.fill()}}
  const neck=c.createLinearGradient(-3,-17,3,-7);neck.addColorStop(0,skin);neck.addColorStop(1,'#9b6348');c.fillStyle=neck;rr(c,-3,-16,6,11,2,neck);
  // swinging arms, upper sleeves plus forearms
  const arm=(side,amount)=>{c.save();c.translate(side*9,-3);c.rotate(amount);const sleeve=c.createLinearGradient(-3,0,3,15);sleeve.addColorStop(0,shirt);sleeve.addColorStop(1,'#20253b');c.strokeStyle=sleeve;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(side*2,9);c.stroke();c.strokeStyle=skin;c.lineWidth=5;c.beginPath();c.moveTo(side*2,9);c.lineTo(side*(4+Math.max(0,amount)*2),17);c.stroke();c.fillStyle=skin;c.beginPath();c.arc(side*(4+Math.max(0,amount)*2),17,2.7,0,Math.PI*2);c.fill();c.restore()};
  arm(-1,walk*.62);arm(1,-walk*.62);
  // ears and face
  const faceGrad=c.createRadialGradient(-4,-25,2,0,-22,14);faceGrad.addColorStop(0,'#ffe0ae');faceGrad.addColorStop(.65,skin);faceGrad.addColorStop(1,'#986044');
  c.fillStyle=faceGrad;c.beginPath();c.ellipse(-10,-21,3.2,4.2,0,0,Math.PI*2);c.ellipse(10,-21,3.2,4.2,0,0,Math.PI*2);c.fill();
  c.fillStyle=faceGrad;c.beginPath();c.arc(0,-23,11,0,Math.PI*2);c.fill();
  // hairstyle with highlights
  c.fillStyle=hair;c.beginPath();const hairstyle=(eq.hair|0)%3;
  if(hairstyle===1){c.moveTo(-10,-23);c.lineTo(-12,-37);c.lineTo(-4,-31);c.lineTo(1,-41);c.lineTo(5,-31);c.lineTo(12,-36);c.lineTo(10,-20);c.quadraticCurveTo(0,-28,-10,-20)}
  else if(hairstyle===2){c.moveTo(-11,-22);c.quadraticCurveTo(-17,-43,0,-36);c.quadraticCurveTo(16,-40,11,-20);c.lineTo(7,-25);c.quadraticCurveTo(0,-32,-8,-24)}
  else{c.moveTo(-11,-22);c.quadraticCurveTo(-14,-38,0,-35);c.quadraticCurveTo(14,-38,11,-21);c.quadraticCurveTo(1,-29,-11,-22)}
  c.closePath();c.fill();c.strokeStyle='#ffffff28';c.lineWidth=1.3;c.beginPath();c.moveTo(-6,-33);c.quadraticCurveTo(0,-37,6,-32);c.stroke();
  // eyes, nose and smile
  c.fillStyle='#201c27';c.beginPath();c.ellipse(-4,-22,1.35,2,0,0,Math.PI*2);c.ellipse(4,-22,1.35,2,0,0,Math.PI*2);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(-4.4,-22.8,.45,0,Math.PI*2);c.arc(3.6,-22.8,.45,0,Math.PI*2);c.fill();
  c.strokeStyle='#8c4550';c.lineWidth=1.35;c.beginPath();c.arc(0,-18.5,3.3,.15,Math.PI-.15);c.stroke();
  // little outfit emblem / personal items
  if(eq.outfit==='o11'){c.textAlign='center';c.font='900 3.8px system-ui';c.fillStyle='#423326';c.fillText('Kvizoriya',0,1);c.font='900 5px system-ui';c.fillStyle='#d47a58';c.fillText('×',0,6);c.font='900 4px system-ui';c.fillStyle='#467e80';c.fillText('Mindo',0,11)}
  else if(eq.outfit==='o12'){c.strokeStyle='#f2d8ca';c.lineWidth=1.2;c.beginPath();c.moveTo(-7,-3);c.lineTo(7,-3);c.stroke();c.fillStyle='#f6eadb';c.fillRect(6,-2,3,7);c.strokeStyle='#f6eadb';c.lineWidth=1.2;c.beginPath();c.moveTo(-9,8);c.lineTo(-5,10);c.moveTo(9,8);c.lineTo(5,10);c.stroke();c.fillStyle='#ffd76a';c.beginPath();c.arc(5,5,1.35,0,Math.PI*2);c.fill();c.strokeStyle='#fff0dc';c.lineWidth=.8;c.beginPath();c.moveTo(5,3.2);c.lineTo(5,6.8);c.moveTo(3.2,5);c.lineTo(6.8,5);c.stroke()}
  else if(eq.outfit!=='o16'&&out&&eq.outfit!=='o10'){c.font='11px system-ui';c.textAlign='center';c.fillText(out.e||'★',0,7)}
  if(face){c.font='13px system-ui';c.textAlign='center';c.fillText(face.e||'',0,-18)}
  if(hat){c.font='17px system-ui';c.textAlign='center';c.fillText(hat.e||'🎩',0,-34)}
  if(pet){c.save();c.translate(17,11+Math.sin(t/130)*2);c.fillStyle='#0005';c.beginPath();c.ellipse(0,8,8,2.5,0,0,Math.PI*2);c.fill();c.font='17px system-ui';c.textAlign='center';c.fillText(pet.e||'🐾',0,5);c.restore()}
  c.restore();
  // floating player label tracks the head as the avatar scales
  c.font='900 11px system-ui';c.textAlign='center';const rawName=String(p.n||'').slice(0,14),self=p.n===opts.nick,name=self?'ТИ · '+rawName:rawName,tw=c.measureText(name).width+18,labelY=y-52*scale;
  rr(c,x-tw/2,labelY-10,tw,19,8,self?'#123e58ed':'#10162bea',self?'#78e6ff':'#ffffff65');c.fillStyle='#fff';c.fillText(name,x,labelY+3);
 }
 function visualPosition(p,t){
  const now=performance.now(),self=p.n===opts.nick,age=Math.min(520,Math.max(0,now-(lastStatePerf||now)));
  let tx=clamp(Number(p.x)||0,2,98),ty=clamp(Number(p.y)||0,2,98);
  if(self&&dir&&(dir.x||dir.y)&&['run','warning'].includes(state.phase)){tx=clamp(tx+dir.x*.032*age,2,98);ty=clamp(ty+dir.y*.032*age,2,98)}
  let v=renderPositions.get(p.n);if(!v){v={x:tx,y:ty,at:now};renderPositions.set(p.n,v)}
  const dt=Math.min(80,Math.max(0,now-v.at)),a=1-Math.pow(.008,dt/16.67);v.x+=(tx-v.x)*a;v.y+=(ty-v.y)*a;v.at=now;
  return{x:v.x,y:v.y};
 }
 function draw(t){if(!canvas||!canvas.isConnected||!state)return;const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
  const dpr=Math.min(2,window.devicePixelRatio||1),w=rect.width,h=rect.height;
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
  const c=canvas.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
  // Deep arcade ambience and moving light beams.
  const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#111a3d');bg.addColorStop(.48,'#29224e');bg.addColorStop(1,'#10182d');c.fillStyle=bg;c.fillRect(0,0,w,h);
  const glow=c.createRadialGradient(w*.52,h*.48,5,w*.52,h*.48,Math.max(w,h)*.72);glow.addColorStop(0,'#7c5cff24');glow.addColorStop(.62,'#1bcbff0b');glow.addColorStop(1,'#02061177');c.fillStyle=glow;c.fillRect(0,0,w,h);
  for(let i=0;i<42;i++){const sx=(i*97.31+Math.sin(i*8.7)*31+w*.03)%w,sy=(i*53.17+Math.cos(i*4.1)*25+h*.04)%h,pulse=.35+.45*(.5+.5*Math.sin(t/520+i));c.fillStyle=`rgba(194,215,255,${pulse*.42})`;c.beginPath();c.arc(sx,sy,(i%3)*.45+.7,0,Math.PI*2);c.fill()}
  // Raised arena deck.
  const pad=18,cols=12,rows=8,cw=(w-pad*2)/cols,ch=(h-pad*2)/rows;
  c.save();c.shadowColor='#000b';c.shadowBlur=28;c.shadowOffsetY=10;rr(c,5,5,w-10,h-10,20,'#151c3c','#a5a1ff');c.restore();
  const safe=new Set((state.robot?.safeTiles||[]).map(z=>z.c+':'+z.r));
  for(let yy=0;yy<rows;yy++)for(let xx=0;xx<cols;xx++){
   const key=xx+':'+yy,isSafe=safe.has(key),alt=(xx+yy)%2,x=pad+xx*cw,y=pad+yy*ch,pulse=.5+.5*Math.sin(t/150+xx*1.35+yy*.8);
   let top=alt?'#535c86':'#465176',bottom=alt?'#333e66':'#2b385f';
   if(state.phase==='warning'&&isSafe){top=`rgba(101,255,170,${.72+.2*pulse})`;bottom=`rgba(18,170,105,${.82+.14*pulse})`}
   if(state.phase==='electric'&&!isSafe){top=`rgba(255,87,126,${.63+.25*pulse})`;bottom=`rgba(148,24,76,${.84+.13*pulse})`}
   const tile=c.createLinearGradient(x,y,x+cw,y+ch);tile.addColorStop(0,top);tile.addColorStop(1,bottom);
   c.save();if(isSafe&&state.phase==='warning'){c.shadowColor='#40ff9b';c.shadowBlur=12+16*pulse}else if(state.phase==='electric'&&!isSafe){c.shadowColor='#ff315f';c.shadowBlur=7+8*pulse}
   rr(c,x+1.5,y+1.5,cw-3,ch-3,5,tile,isSafe?'#b9ffd7':'#9ba9e72b');c.restore();
   // top bevel and tiny corner lights create a 3D tile effect.
   c.strokeStyle=isSafe?'#ffffff99':'#ffffff13';c.lineWidth=1;c.beginPath();c.moveTo(x+7,y+4);c.lineTo(x+cw-8,y+4);c.stroke();
   c.fillStyle=isSafe?'#d8ffea':'#b8c5f022';c.beginPath();c.arc(x+7,y+7,1.2,0,Math.PI*2);c.fill();
   if(isSafe){c.save();c.shadowColor='#73ffad';c.shadowBlur=state.phase==='warning'?24:12;c.fillStyle='#edfff3';c.font=`900 ${Math.max(13,Math.min(18,cw*.22))}px system-ui`;c.textAlign='center';c.fillText('✓',x+cw/2,y+ch/2+6);c.restore();
    if(state.phase==='warning'){c.strokeStyle=`rgba(216,255,231,${.25+.35*pulse})`;c.lineWidth=2;c.beginPath();c.arc(x+cw/2,y+ch/2,Math.min(cw,ch)*(.23+.07*pulse),0,Math.PI*2);c.stroke()}}
   if(state.phase==='electric'&&!isSafe){c.save();c.strokeStyle=`rgba(255,241,248,${.58+.35*pulse})`;c.shadowColor='#ff315d';c.shadowBlur=13;c.lineWidth=2.2;c.beginPath();c.moveTo(x+cw*.20,y+ch*.18);c.lineTo(x+cw*.55,y+ch*.47);c.lineTo(x+cw*.42,y+ch*.60);c.lineTo(x+cw*.78,y+ch*.85);c.stroke();c.restore()}
   if(state.phase==='run'&&((xx*5+yy*7)%13===0)){c.save();c.strokeStyle='#9eeeff18';c.lineWidth=1;c.beginPath();c.moveTo(x+cw*.25,y+ch*.75);c.lineTo(x+cw*.75,y+ch*.25);c.stroke();c.restore()}
  }
  // Arena frame and animated neon edge strips.
  c.save();c.shadowColor=state.phase==='warning'?'#38f899':'#8c78ff';c.shadowBlur=13;c.lineWidth=3;rr(c,5,5,w-10,h-10,20,null,state.phase==='warning'?'#77ffc0':'#a9a0ff');c.restore();
  for(let i=0;i<4;i++){const x=i%2===0?18:w-18,y=i<2?18:h-18;c.fillStyle=`rgba(119,245,255,${.45+.4*Math.sin(t/180+i)})`;c.shadowColor='#75efff';c.shadowBlur=10;c.beginPath();c.arc(x,y,3,0,Math.PI*2);c.fill();c.shadowBlur=0}
  // Robot patrol indicator.
  const rx=state.phase==='qa'?w*.10:w*(.5+Math.sin(t/1300)*.36),ry=state.phase==='qa'?h*.18:h*(.5+Math.cos(t/1050)*.30);
  c.save();c.setLineDash([5,8]);c.strokeStyle='#ff708a55';c.lineWidth=2;c.beginPath();c.ellipse(w*.5,h*.51,w*.34,h*.27,0,0,Math.PI*2);c.stroke();c.setLineDash([]);c.restore();
  drawRobot(c,rx,ry,Math.min(.94,Math.max(.66,w/790)),t);
  // Players receive smoothed positions; the local player is predicted between server ticks.
  (state.players||[]).slice().sort((a,b)=>(a.y||0)-(b.y||0)).forEach(p=>{
   const pos=visualPosition(p,t),x=pad+clamp(pos.x,3,97)/100*(w-pad*2),y=pad+clamp(pos.y,4,96)/100*(h-pad*2),depth=.88+clamp((pos.y||50)/100,0,1)*.34,self=p.n===opts.nick;
   c.save();if(p.alive===false)c.globalAlpha=.28;
   if(self&&p.alive!==false){c.strokeStyle='#9eeaffbb';c.lineWidth=2;c.shadowColor='#55dfff';c.shadowBlur=15;c.beginPath();c.ellipse(x,y+24,22,6,0,0,Math.PI*2);c.stroke();c.shadowBlur=0}
   if(p.moving&&p.alive!==false){for(let z=0;z<3;z++){const trail=1+z*.55;c.fillStyle=`rgba(125,224,255,${.22-z*.055})`;c.beginPath();c.arc(x-(p.dx||0)*trail*10,y-(p.dy||0)*trail*10+12,z===0?3:2,0,Math.PI*2);c.fill()}}
   drawPerson(c,p,x,y,t,Math.min(1.52,Math.max(1.03,w/690))*depth);
   if(p.alive===false){c.fillStyle='#ff7896';c.font='900 12px system-ui';c.textAlign='center';c.fillText('ВИБУВ',x,y+43)}
   c.restore();
  });
  // In-arena status panel.
  c.save();rr(c,14,12,126,28,12,'#102b38e8','#5af0b4');c.fillStyle='#d8ffe8';c.font='900 12px system-ui';c.textAlign='left';c.fillText('ХВИЛЯ '+(state.robot?.wave||0),25,31);
  const alive=state.robot?.aliveCount||0,dead=state.robot?.deadCount||0;rr(c,w-142,12,128,28,12,'#241b3de8','#b9a5ff');c.textAlign='right';c.fillStyle='#f0eaff';c.fillText('♥ '+alive+' ЖИВИХ  ·  '+dead+' 💀',w-24,31);c.restore();
  if(state.phase==='qa'){
   c.save();rr(c,w*.5-155,h-39,310,25,11,'#10182de0','#ffffff3b');c.fillStyle='#ffffffd9';c.font='900 11px system-ui';c.textAlign='center';c.fillText('15 ПРАВИЛЬНИХ ВІДПОВІДЕЙ — І ВТЕЧА',w/2,h-22);c.restore();
  }else if(state.phase==='run'||state.phase==='warning'){
   const sec=Math.max(0,Math.ceil(Number(state.left)||0)),warning=state.phase==='warning',cx=w-54,cy=72;
   c.save();c.shadowColor=warning?'#50ff9f':'#8a9dff';c.shadowBlur=16; c.fillStyle=warning?'#0c3b2b':'#1c2856';c.beginPath();c.arc(cx,cy,30,0,Math.PI*2);c.fill();c.shadowBlur=0;c.strokeStyle=warning?'#8cffb8':'#a9b5ff';c.lineWidth=3;c.beginPath();c.arc(cx,cy,26,-Math.PI/2,-Math.PI/2+Math.PI*2*(sec/(warning?15:9)));c.stroke();c.fillStyle='#fff';c.font='1000 21px system-ui';c.textAlign='center';c.fillText(String(sec),cx,cy+7);c.font='800 9px system-ui';c.fillStyle=warning?'#c9ffe0':'#d7dcff';c.fillText(warning?'СЕК':'БІЖИ',cx,cy+43);c.restore();
   c.save();rr(c,w/2-125,h-38,250,24,11,warning?'#06472fdc':'#1d2453dc',warning?'#67ffac66':'#a9b5ff55');c.fillStyle=warning?'#d8ffe9':'#e1e5ff';c.font='900 11px system-ui';c.textAlign='center';c.fillText(warning?'СТАНЬ НА ЗЕЛЕНУ КЛІТИНКУ!':'БІЖИ! ЗНАЙДИ БЕЗПЕЧНЕ МІСЦЕ',w/2,h-21);c.restore();
  }else if(state.phase==='electric'){
   c.save();c.fillStyle='#ff315d';c.globalAlpha=.1+.08*Math.sin(t/60);c.fillRect(0,0,w,h);c.globalAlpha=1;rr(c,w/2-130,h-38,260,25,11,'#4b102cde','#ff86a0');c.fillStyle='#ffe0e8';c.font='1000 12px system-ui';c.textAlign='center';c.fillText('⚡ ПІДЛОГА ЕЛЕКТРИЧНА! ⚡',w/2,h-21);c.restore();
  }
 }
 function setDir(dx,dy){const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}const changed=Math.abs(dir.x-dx)>.015||Math.abs(dir.y-dy)>.015;dir={x:dx,y:dy};if(joy){const nub=joy.querySelector('.rr-nub');if(nub)nub.style.transform=`translate(${dx*38}px,${dy*38}px)`;}if(changed)sendMove(!(dx||dy))}
 function sendMove(force){
  if(!opts.send||!state||!['run','warning'].includes(state.phase)||host||(state.me&&state.me.alive===false))return;
  const qx=Math.round(dir.x*10)/10,qy=Math.round(dir.y*10)/10,key=qx.toFixed(1)+','+qy.toFixed(1);
  if(!force&&key===lastSent)return;
  const now=performance.now();
  if(!force&&(now-lastMoveSend)<75){clearTimeout(moveDebounce);moveDebounce=setTimeout(()=>sendMove(true),78-(now-lastMoveSend));return;}
  lastSent=key;lastMoveSend=now;
  try{const task=opts.send('move',{dx:dir.x,dy:dir.y});if(task&&typeof task.catch==='function')task.catch(()=>{})}catch(_){ }
 }
 function stopControls(){
  clearInterval(sendTimer);sendTimer=0;clearTimeout(moveDebounce);moveDebounce=0;
  const wasMoving=!!(dir.x||dir.y);keys.clear();dir={x:0,y:0};lastSent='';
  if(wasMoving&&opts.send&&!host){try{const task=opts.send('move',{dx:0,dy:0});if(task&&task.catch)task.catch(()=>{})}catch(_){}}
  if(joy){const nub=joy.querySelector('.rr-nub');if(nub)nub.style.transform='translate(0,0)'}joy=null;downId=null;
  if(window.__rrPointerHandlers){window.removeEventListener('pointermove',window.__rrPointerHandlers.move);window.removeEventListener('pointerup',window.__rrPointerHandlers.up);window.removeEventListener('pointercancel',window.__rrPointerHandlers.up);window.__rrPointerHandlers=null;}
  if(window.__rrKeyHandlers){window.removeEventListener('keydown',window.__rrKeyHandlers.kd);window.removeEventListener('keyup',window.__rrKeyHandlers.ku);window.removeEventListener('blur',window.__rrKeyHandlers.blur);window.__rrKeyHandlers=null;}
 }
 function recomputeKeys(){let dx=0,dy=0;if(keys.has('arrowleft')||keys.has('a'))dx--;if(keys.has('arrowright')||keys.has('d'))dx++;if(keys.has('arrowup')||keys.has('w'))dy--;if(keys.has('arrowdown')||keys.has('s'))dy++;setDir(dx,dy)}
 function attachControls(){
  if(host||!state||!['run','warning'].includes(state.phase)||(state.me&&state.me.alive===false)){if(sendTimer||joy||window.__rrPointerHandlers||window.__rrKeyHandlers)stopControls();return;}
  clearInterval(sendTimer);sendTimer=0;
  const nextJoy=document.getElementById('rrJoy');
  if(nextJoy!==joy){
   joy=nextJoy;
   if(joy){
    const vector=e=>{if(!joy)return;const r=joy.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/(r.width*.34),dy=(e.clientY-(r.top+r.height/2))/(r.height*.34);setDir(clamp(dx,-1,1),clamp(dy,-1,1))};
    joy.addEventListener('pointerdown',e=>{e.preventDefault();downId=e.pointerId;if(joy.setPointerCapture){try{joy.setPointerCapture(e.pointerId)}catch(_){}}vector(e)});
    const nub=joy.querySelector('.rr-nub');if(nub)nub.style.transform=`translate(${dir.x*38}px,${dir.y*38}px)`;
   }
  }
  if(!window.__rrPointerHandlers){
   const move=e=>{if(downId===e.pointerId){e.preventDefault();if(joy){const r=joy.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/(r.width*.34),dy=(e.clientY-(r.top+r.height/2))/(r.height*.34);setDir(clamp(dx,-1,1),clamp(dy,-1,1));}}};
   const up=e=>{if(downId===e.pointerId){downId=null;setDir(0,0)}};
   window.__rrPointerHandlers={move,up};window.addEventListener('pointermove',move,{passive:false});window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  }
  if(!window.__rrKeyHandlers){
   const valid=['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'];
   const kd=e=>{const k=e.key.toLowerCase();if(!valid.includes(k))return;const el=document.activeElement;if(el&&/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))return;e.preventDefault();if(!keys.has(k)){keys.add(k);recomputeKeys()}};
   const ku=e=>{const k=e.key.toLowerCase();if(keys.delete(k))recomputeKeys()};
   const blur=()=>{keys.clear();setDir(0,0)};
   window.__rrKeyHandlers={kd,ku,blur};window.addEventListener('keydown',kd,{passive:false});window.addEventListener('keyup',ku);window.addEventListener('blur',blur);
  }
  sendTimer=setInterval(()=>{if(dir.x||dir.y)sendMove(true)},600);
 }
 function mount(s,h,o){state=s;host=h;opts=o||{};lastStatePerf=performance.now();canvas=document.getElementById('rrCanvas');if(!canvas){stopControls();if(raf){cancelAnimationFrame(raf);raf=0;}return}
  canvas.tabIndex=0;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Арена втечі від робота. Керування — WASD, стрілки або джойстик.');
  attachControls();if(!raf){const loop=t=>{draw(t);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
 }
 function update(s){if(!s||s.mode!=='robotrun')return;const old=state;state=s;lastStatePerf=performance.now();if(!old||old.phase!==s.phase||((old.me&&old.me.alive)!==(s.me&&s.me.alive)))attachControls();}
 function html(h){return `<div class="rr-wrap"><canvas id="rrCanvas" class="rr-canvas" aria-label="Космічна арена Robot Run"></canvas></div>${h?`<div class="rr-teamlist">`:''}`}
 function stop(){stopControls();renderPositions.clear();canvas=null;state=null;opts={};if(raf){cancelAnimationFrame(raf);raf=0;}}
 window.RobotUI={mount,update,stop,html};
})();
