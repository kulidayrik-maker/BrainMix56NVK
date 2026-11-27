/* BrainMix Robot Run — original 2D live arena and running character renderer. */
(()=>{
 const style=document.createElement('style');
 style.textContent=`
 .rr-wrap{position:relative;margin:12px 0 16px;border:1px solid #ffffff25;border-radius:22px;overflow:hidden;background:#15152a;box-shadow:0 12px 40px #0007}
 .rr-canvas{display:block;width:100%;height:clamp(280px,48vw,440px);touch-action:none}
 .rr-hud{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:10px 0}
 .rr-stat{border:1px solid #ffffff25;background:#ffffff10;border-radius:14px;padding:8px 12px;font-weight:850}
 .rr-goal{height:13px;border-radius:20px;overflow:hidden;background:#ffffff20;margin:8px 0 12px}
 .rr-goal>i{display:block;height:100%;background:linear-gradient(90deg,#35d98d,#b3ff68);box-shadow:0 0 15px #55ff9b;transition:width .25s}
 .rr-padrow{display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap;margin:12px 0}
 .rr-joy{width:128px;height:128px;border-radius:50%;border:2px solid #ffffff55;background:radial-gradient(circle,#ffffff20,#ffffff08 65%,#0004);position:relative;touch-action:none;box-shadow:inset 0 0 24px #0007,0 8px 24px #0005}
 .rr-joy:before{content:'↕';position:absolute;inset:0;display:grid;place-items:center;color:#ffffff30;font-size:52px;font-weight:900;pointer-events:none}
 .rr-nub{position:absolute;width:48px;height:48px;border-radius:50%;left:50%;top:50%;margin:-24px;background:linear-gradient(145deg,#b6a6ff,#5a83ff);border:2px solid #fff9;box-shadow:0 5px 16px #0008;pointer-events:none;transform:translate(0,0)}
 .rr-hint{max-width:230px;color:#aab5d1;font-size:13px;line-height:1.45}
 .rr-boost{border:1px solid #ffe27a;background:linear-gradient(135deg,#a65a17,#edb735);color:#281500;border-radius:15px;padding:13px 18px;font:inherit;font-weight:950;touch-action:none;box-shadow:0 5px 20px #ffcb4b35}
 .rr-boost:disabled{opacity:.35}
 .rr-answer{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
 .rr-answer button{border:0;border-radius:15px;padding:15px;color:#fff;text-align:left;font:inherit;font-weight:800;min-height:64px;cursor:pointer}
 .rr-answer button:disabled{opacity:.5}
 .rr-teamlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:7px;margin-top:12px}
 .rr-person{background:#ffffff0b;border:1px solid #ffffff18;border-radius:12px;padding:8px;font-size:13px;display:flex;gap:7px;align-items:center;min-width:0}
 .rr-person b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .rr-message{border:1px solid #5bda9a55;background:#2cbd7720;border-radius:14px;padding:10px 12px;margin:10px 0}
 @media(max-width:600px){.rr-answer{grid-template-columns:1fr}.rr-canvas{height:330px}.rr-joy{width:116px;height:116px}}
 `;
 document.head.append(style);
 let state=null,canvas=null,host=false,opts={},raf=0,sendTimer=0,boostTimer=0,dir={x:0,y:0},keys=new Set(),joy=null,downId=null,lastSent='';
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const item=(id)=>id&&opts.shop&&opts.shop.find(x=>x.id===id);
 const colorFrom=(id,palette)=>{if(!id)return palette[0];let h=0;for(let i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))>>>0;return palette[h%palette.length]};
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
  const eq=p.eq||{},skin=eq.col||'#f1c27d',hair=eq.hc||'#39271d',shirt=colorFrom(eq.outfit,['#5e83eb','#e65d65','#28a978','#d99a2e','#8d5be2','#16a6b8']),pants='#24283b';
  const moving=!!(state&&state.phase==='mini'&&p.moving),phase=t/82+(p.x||0)*.05,walk=moving?Math.sin(phase):Math.sin(t/600)*.08,bob=moving?Math.abs(Math.sin(phase))*2.2:Math.sin(t/420)*.7;
  const hat=item(eq.hat),pet=item(eq.pet),face=item(eq.face),out=item(eq.outfit);
  c.save();c.translate(x,y-bob);c.scale(scale,scale);
  // soft contact shadow
  const shadow=c.createRadialGradient(0,29,2,0,29,23);shadow.addColorStop(0,'#0009');shadow.addColorStop(1,'#0000');c.fillStyle=shadow;c.beginPath();c.ellipse(0,29,23,8,0,0,Math.PI*2);c.fill();
  // legs: separate articulated pieces with a small running cycle
  const legA=walk*8,legB=-walk*8;
  const pantGrad=c.createLinearGradient(-9,8,9,29);pantGrad.addColorStop(0,'#48506a');pantGrad.addColorStop(.4,pants);pantGrad.addColorStop(1,'#101526');
  c.lineCap='round';c.lineJoin='round';c.strokeStyle=pantGrad;c.lineWidth=8;
  c.beginPath();c.moveTo(-5,9);c.lineTo(-7+legA,24);c.moveTo(5,9);c.lineTo(7+legB,24);c.stroke();
  c.strokeStyle='#ffffff38';c.lineWidth=1.5;c.beginPath();c.moveTo(-7+legA,13);c.lineTo(-7+legA,21);c.moveTo(7+legB,13);c.lineTo(7+legB,21);c.stroke();
  // sneakers with visible soles
  const shoe=(sx,sy,rot)=>{c.save();c.translate(sx,sy);c.rotate(rot);rr(c,-7,-3,15,8,3,'#f4f6ff','#aab4cf');rr(c,-7,2,16,3,2,'#30384d');c.fillStyle='#fff';c.fillRect(-3,-2,6,1);c.restore()};
  shoe(-9+legA,26,walk*.13);shoe(9+legB,26,-walk*.13);
  // torso and neck
  const body=c.createLinearGradient(-12,-7,12,17);body.addColorStop(0,'#ffffff55');body.addColorStop(.25,shirt);body.addColorStop(1,'#15172b');
  rr(c,-11,-7,22,25,7,body,'#ffffffa0');
  c.fillStyle='#ffffff30';rr(c,-7,-4,4,17,2,'#ffffff2c');
  c.strokeStyle='#ffffff55';c.lineWidth=1;c.beginPath();c.moveTo(-7,1);c.lineTo(7,1);c.stroke();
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
  if(out){c.font='11px system-ui';c.textAlign='center';c.fillText(out.e||'★',0,7)}
  if(face){c.font='13px system-ui';c.textAlign='center';c.fillText(face.e||'',0,-18)}
  if(hat){c.font='17px system-ui';c.textAlign='center';c.fillText(hat.e||'🎩',0,-34)}
  if(pet){c.save();c.translate(17,11+Math.sin(t/130)*2);c.fillStyle='#0005';c.beginPath();c.ellipse(0,8,8,2.5,0,0,Math.PI*2);c.fill();c.font='17px system-ui';c.textAlign='center';c.fillText(pet.e||'🐾',0,5);c.restore()}
  c.restore();
  // floating player label tracks the head as the avatar scales
  c.font='900 11px system-ui';c.textAlign='center';const name=String(p.n||'').slice(0,14),tw=c.measureText(name).width+16,labelY=y-52*scale;
  rr(c,x-tw/2,labelY-10,tw,19,8,'#10162bea','#ffffff65');c.fillStyle='#fff';c.fillText(name,x,labelY+3);
 }
 function draw(t){if(!canvas||!canvas.isConnected||!state)return;const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
  const dpr=Math.min(2,window.devicePixelRatio||1),w=rect.width,h=rect.height;
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
  const c=canvas.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
  const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#1a1736');bg.addColorStop(.55,'#252044');bg.addColorStop(1,'#111a35');c.fillStyle=bg;c.fillRect(0,0,w,h);
  // space station floor and grid tiles
  const pad=12,cols=12,rows=8,cw=(w-pad*2)/cols,ch=(h-pad*2)/rows;
  for(let yy=0;yy<rows;yy++)for(let xx=0;xx<cols;xx++){
   const alt=(xx+yy)%2;c.fillStyle=alt?'#82739b':'#73658e';c.globalAlpha=.23;c.fillRect(pad+xx*cw,pad+yy*ch,cw-1,ch-1);c.globalAlpha=1;
   c.strokeStyle='#d5c9ff17';c.strokeRect(pad+xx*cw,pad+yy*ch,cw,ch);
  }
  c.strokeStyle='#8c82bd';c.lineWidth=4;rr(c,3,3,w-6,h-6,16,null,'#8e82bf');
  // energy hazards
  for(const z of state.robot?.hazards||[]){const x=pad+z.x/100*(w-pad*2),y=pad+z.y/100*(h-pad*2),ww=z.w/100*(w-pad*2),hh=z.h/100*(h-pad*2),pulse=.45+.35*Math.sin(t/120+z.phase);
   c.save();c.shadowColor='#35e8ff';c.shadowBlur=14;c.fillStyle=`rgba(33,112,170,${pulse*.45})`;rr(c,x,y,ww,hh,5,c.fillStyle,'#62edffb0');c.strokeStyle='#63edff';c.lineWidth=2;c.beginPath();c.moveTo(x+2,y+hh*.6);c.lineTo(x+ww*.35,y+hh*.25);c.lineTo(x+ww*.58,y+hh*.75);c.lineTo(x+ww-2,y+hh*.35);c.stroke();c.restore();
  }
  // green safe zones
  const zones=state.robot?.zones||[];
  zones.forEach((z,i)=>{const x=pad+z.x/100*(w-pad*2),y=pad+z.y/100*(h-pad*2),ww=z.w/100*(w-pad*2),hh=z.h/100*(h-pad*2),inside=(state.players||[]).filter(p=>p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h).length;
   c.save();c.shadowColor='#4dff9c';c.shadowBlur=24;c.fillStyle='#38e88b30';rr(c,x,y,ww,hh,10,'#4bff9a28','#7cffad');c.strokeStyle='#8dffb8';c.lineWidth=2;c.setLineDash([6,4]);rr(c,x+3,y+3,ww-6,hh-6,8,null,'#a4ffc688');c.setLineDash([]);c.restore();
   c.fillStyle='#d8ffe7';c.textAlign='center';c.font='900 12px system-ui';c.fillText('SAFE ZONE '+(i+1),x+ww/2,y+15);c.font='bold 11px system-ui';c.fillText(inside+'/'+z.cap+' гравців',x+ww/2,y+hh-7);
  });
  // angry robot advances during question phase / mini-game
  const threat=state.robot?.threat||0,robotX=state.phase==='qa'?w*(.06+threat*.0032):w*(.08+threat*.0012),robotY=h*.18;
  drawRobot(c,robotX,robotY,Math.min(1.0,Math.max(.7,w/760)),t);
  // players: actual animated full-body sprites
  (state.players||[]).slice().sort((a,b)=>(a.y||0)-(b.y||0)).forEach(p=>{const x=pad+clamp(p.x??18,3,97)/100*(w-pad*2),y=pad+clamp(p.y??50,4,96)/100*(h-pad*2),depth=.88+clamp((p.y??50)/100,0,1)*.34;drawPerson(c,p,x,y,t,Math.min(1.52,Math.max(1.03,w/690))*depth)});
  // top-left level chip and collective hearts
  c.textAlign='left';c.font='900 12px system-ui';rr(c,14,12,92,25,10,'#183b31','#64f5a6');c.fillStyle='#d8ffe8';c.fillText('РІВЕНЬ '+(state.robot?.level||1)+'/5',24,29);
  c.textAlign='right';c.font='bold 16px system-ui';c.fillStyle='#ff7896';c.fillText('♥ '.repeat(Math.max(0,state.robot?.lives||0)),w-18,30);
  if(state.phase==='qa'){
   c.fillStyle='#ffffffba';c.font='bold 11px system-ui';c.textAlign='center';c.fillText('КОМАНДА ВТІКАЄ ВІД РОБОТА',w/2,h-12);
  }
 }
 function setDir(dx,dy){const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}dir={x:dx,y:dy};if(joy){const nub=joy.querySelector('.rr-nub');if(nub)nub.style.transform=`translate(${dx*34}px,${dy*34}px)`;}sendMove(true)}
 function sendMove(force){if(!opts.send||!state||state.phase!=='mini'||host)return;const key=dir.x.toFixed(2)+','+dir.y.toFixed(2);if(force||key!==lastSent){lastSent=key;opts.send('move',dir).catch(()=>{})}}
 function stopControls(){
  clearInterval(sendTimer);clearInterval(boostTimer);sendTimer=boostTimer=0;keys.clear();dir={x:0,y:0};lastSent='';
  if(joy){const nub=joy.querySelector('.rr-nub');if(nub)nub.style.transform='translate(0,0)'}joy=null;downId=null;
  if(window.__rrPointerHandlers){window.removeEventListener('pointermove',window.__rrPointerHandlers.move);window.removeEventListener('pointerup',window.__rrPointerHandlers.up);window.removeEventListener('pointercancel',window.__rrPointerHandlers.up);window.__rrPointerHandlers=null;}
  if(window.__rrKeyHandlers){window.removeEventListener('keydown',window.__rrKeyHandlers.kd);window.removeEventListener('keyup',window.__rrKeyHandlers.ku);window.__rrKeyHandlers=null;}
 }
 function recomputeKeys(){let dx=0,dy=0;if(keys.has('arrowleft')||keys.has('a'))dx--;if(keys.has('arrowright')||keys.has('d'))dx++;if(keys.has('arrowup')||keys.has('w'))dy--;if(keys.has('arrowdown')||keys.has('s'))dy++;setDir(dx,dy)}
 function attachControls(){
  if(host||!state||state.phase!=='mini'){if(sendTimer||joy||window.__rrPointerHandlers||window.__rrKeyHandlers)stopControls();return;}
  clearInterval(sendTimer);sendTimer=0;
  const nextJoy=document.getElementById('rrJoy');
  if(nextJoy!==joy){
   joy=nextJoy;
   if(joy){
    const vector=e=>{if(!joy)return;const r=joy.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/(r.width*.34),dy=(e.clientY-(r.top+r.height/2))/(r.height*.34);setDir(clamp(dx,-1,1),clamp(dy,-1,1))};
    joy.addEventListener('pointerdown',e=>{e.preventDefault();downId=e.pointerId;vector(e)});
    const nub=joy.querySelector('.rr-nub');if(nub)nub.style.transform=`translate(${dir.x*34}px,${dir.y*34}px)`;
   }
  }
  if(!window.__rrPointerHandlers){
   const move=e=>{if(downId===e.pointerId){e.preventDefault();if(joy){const r=joy.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/(r.width*.34),dy=(e.clientY-(r.top+r.height/2))/(r.height*.34);setDir(clamp(dx,-1,1),clamp(dy,-1,1));}}};
   const up=e=>{if(downId===e.pointerId){downId=null;setDir(0,0)}};
   window.__rrPointerHandlers={move,up};window.addEventListener('pointermove',move,{passive:false});window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  }
  if(!window.__rrKeyHandlers){
   const kd=e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(k)){e.preventDefault();keys.add(k);recomputeKeys()}};
   const ku=e=>{const k=e.key.toLowerCase();if(keys.delete(k))recomputeKeys()};
   window.__rrKeyHandlers={kd,ku};window.addEventListener('keydown',kd,{passive:false});window.addEventListener('keyup',ku);
  }
  sendTimer=setInterval(()=>sendMove(true),260);
 }
 function stopBoost(){clearInterval(boostTimer);boostTimer=0;window.removeEventListener('pointerup',stopBoost);window.removeEventListener('pointercancel',stopBoost);window.removeEventListener('blur',stopBoost)}
 function attachBoost(){const b=document.getElementById('rrBoost');if(!b||host){stopBoost();return;}
  const start=e=>{e.preventDefault();if(b.disabled||boostTimer)return;const send=()=>opts.send('boost',{}).catch(()=>{});send();boostTimer=setInterval(send,720);window.addEventListener('pointerup',stopBoost);window.addEventListener('pointercancel',stopBoost);window.addEventListener('blur',stopBoost)};
  b.addEventListener('pointerdown',start);
 }
 function mount(s,h,o){state=s;host=h;opts=o||{};canvas=document.getElementById('rrCanvas');if(!canvas){stopControls();if(raf){cancelAnimationFrame(raf);raf=0;}return}
  attachControls();attachBoost();if(!raf){const loop=t=>{draw(t);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
 }
 function update(s){if(!s||s.mode!=='robotrun')return;state=s;}
 function html(h){return `<div class="rr-wrap"><canvas id="rrCanvas" class="rr-canvas" aria-label="Космічна арена Robot Run"></canvas></div>${h?`<div class="rr-teamlist">`:''}`}
 function stop(){stopControls();if(window.__rrKeyHandlers){window.removeEventListener('keydown',window.__rrKeyHandlers.kd);window.removeEventListener('keyup',window.__rrKeyHandlers.ku);window.__rrKeyHandlers=null;}canvas=null;state=null;if(raf){cancelAnimationFrame(raf);raf=0;}}
 window.RobotUI={mount,update,stop,html};
})();
