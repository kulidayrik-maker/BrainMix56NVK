/* BrainMix AVATAR — анімований герой: улюбленці, одяг, обличчя, капелюхи, фони.
   Усе намальовано в SVG і оживає через CSS (без картинок). Предмети, яких тут немає
   (наприклад додані вчителем), показуються як смайлик і теж трохи рухаються. */
document.head.insertAdjacentHTML('beforeend',`<style>
svg [class*=av]{transform-box:fill-box}
.avp{transform-origin:50% 100%;animation:avhop 1.7s ease-in-out infinite}
@keyframes avhop{0%,100%{transform:translateY(0) scaleY(1)}40%{transform:translateY(-4px) scaleY(1.04)}55%{transform:translateY(0) scaleY(.95)}}
.avt{transform-origin:0% 100%;animation:avwag .8s ease-in-out infinite alternate}.avtf{animation-duration:.28s}
@keyframes avwag{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
.ave{transform-origin:50% 100%;animation:avtc 3.4s infinite}
@keyframes avtc{0%,84%,100%{transform:rotate(0)}89%{transform:rotate(-13deg)}94%{transform:rotate(8deg)}}
.avb{transform-origin:50% 50%;animation:avbl 4s infinite}
@keyframes avbl{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
.avs{transform-origin:50% 0%;animation:avsw 1.6s ease-in-out infinite alternate}.avs2{animation-delay:-.8s}
@keyframes avsw{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
.avpt{transform-origin:50% 0%;animation:avpa .5s ease-in-out infinite alternate}
@keyframes avpa{to{transform:scaleY(1.4)}}
.avw{transform-origin:100% 100%;animation:avfp .45s ease-in-out infinite alternate}
@keyframes avfp{to{transform:rotate(-24deg)}}
.avfl{transform-origin:100% 50%;animation:avfi 2.6s infinite}
@keyframes avfi{0%,55%{opacity:0;transform:scale(.2)}70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.3)}}
.avtw{transform-origin:50% 50%;animation:avtk 1.8s ease-in-out infinite}
@keyframes avtk{0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:scale(1.25)}}
.avhd{animation:avhb 3.4s ease-in-out infinite}
@keyframes avhb{50%{transform:translateY(-1.3px)}}
.avbr{transform-origin:50% 100%;animation:avbe 3s ease-in-out infinite}
@keyframes avbe{50%{transform:scaleY(1.03)}}
.avpl{transform-origin:50% 50%;animation:avpu 1.3s ease-in-out infinite alternate}
@keyframes avpu{to{transform:scale(1.18)}}
.avsw{transform-origin:50% 0%;animation:avsk 1.1s ease-in-out infinite alternate}
@keyframes avsk{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
.avsh{animation:avsm 1.1s ease-in-out infinite alternate}
@keyframes avsm{from{opacity:.55}to{opacity:1}}
.avgl{animation:avgm 3.2s infinite}
@keyframes avgm{0%,70%{opacity:0;transform:translateX(-3px)}85%{opacity:.75;transform:translateX(4px)}100%{opacity:0}}
.avhat{transform-origin:50% 100%;animation:avht 3s ease-in-out infinite}
@keyframes avht{0%,100%{transform:rotate(-4deg) translateY(0)}50%{transform:rotate(4deg) translateY(-1.6px)}}
.avem{animation:avmb 3s linear infinite}
@keyframes avmb{from{transform:translateY(0);opacity:.9}to{transform:translateY(-58px);opacity:0}}
.avff{animation:avfg 4s ease-in-out infinite}
@keyframes avfg{0%,100%{transform:translate(0,0);opacity:.2}50%{transform:translate(6px,-9px);opacity:1}}
.avdr{animation:avdf 9s ease-in-out infinite alternate}
@keyframes avdf{to{transform:translateX(15px)}}
.avwv{animation:avwa 4s linear infinite}
@keyframes avwa{to{transform:translateX(-20px)}}
.avico{display:inline-block;animation:avbo 2.2s ease-in-out infinite}
@keyframes avbo{50%{transform:translateY(-4px) rotate(4deg)}}
@media(prefers-reduced-motion:reduce){svg [class*=av],.avico{animation:none!important}}
</style>`);
(()=>{
 const sp=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
 /* ---------- УЛЮБЛЕНЦІ (малюнок 40×48, низ у 0,0) ---------- */
 const EYES=(a,b,y,r=1.9,ry=2.6)=>`<g class="avb"><ellipse cx="${a}" cy="${y}" rx="${r}" ry="${ry}" fill="#222"/><ellipse cx="${b}" cy="${y}" rx="${r}" ry="${ry}" fill="#222"/></g>`;
 const PETS={
  p1:`<g class="avp"><path class="avt" d="M12 -9Q30 -10 25 -30" stroke="#f08a3c" stroke-width="5" fill="none" stroke-linecap="round"/>
<ellipse cx="0" cy="-12" rx="15" ry="11" fill="#f6a45a"/><path d="M-8 -20Q-6 -14 -9 -8M2 -21Q4 -14 1 -8" stroke="#d9772a" stroke-width="2" fill="none" stroke-linecap="round"/>
<ellipse cx="-8" cy="-2" rx="5" ry="3" fill="#fff"/><ellipse cx="8" cy="-2" rx="5" ry="3" fill="#fff"/><circle cx="-1" cy="-27" r="11.5" fill="#f6a45a"/>
<path class="ave" d="M-12 -32L-11 -47L-2 -37Z" fill="#f6a45a"/><path class="ave" d="M10 -32L9 -47L0 -37Z" fill="#f6a45a"/>
<path d="M-10.5 -37L-10.3 -43L-6 -38ZM8.5 -37L8.3 -43L4 -38Z" fill="#ff9db4"/>${EYES(-6,4,-28)}
<path d="M-3 -24L1 -24L-1 -21.8Z" fill="#e8587a"/><path d="M-1 -21.8Q-4 -19 -6 -21M-1 -21.8Q2 -19 4 -21" stroke="#7a3b2a" stroke-width="1" fill="none" stroke-linecap="round"/>
<path d="M-12 -24L-19 -26M-12 -22L-19 -21M10 -24L17 -26M10 -22L17 -21" stroke="#fff" stroke-width=".9" stroke-linecap="round"/></g>`,
  p2:`<g class="avp"><path class="avt avtf" d="M13 -10Q27 -14 22 -29" stroke="#a8692f" stroke-width="5" fill="none" stroke-linecap="round"/>
<ellipse cx="0" cy="-12" rx="15" ry="11" fill="#c68642"/><ellipse cx="-8" cy="-2" rx="5" ry="3" fill="#f1c27d"/><ellipse cx="8" cy="-2" rx="5" ry="3" fill="#f1c27d"/>
<circle cx="-1" cy="-27" r="11.5" fill="#c68642"/><ellipse class="avs" cx="-12.5" cy="-27" rx="4.5" ry="9" fill="#8d5524"/><ellipse class="avs avs2" cx="10.5" cy="-27" rx="4.5" ry="9" fill="#8d5524"/>
<ellipse cx="-1" cy="-23" rx="6.5" ry="5" fill="#f1c27d"/>${EYES(-6,4,-30)}<ellipse cx="-1" cy="-25" rx="2.4" ry="1.7" fill="#222"/>
<path class="avpt" d="M-3.4 -20.5Q-1 -13 1.4 -20.5Z" fill="#ff7a9a"/><path d="M-1 -23.5V-20.5M-1 -20.5Q-4 -18.5 -6 -20.5M-1 -20.5Q2 -18.5 4 -20.5" stroke="#5a3a22" stroke-width=".9" fill="none" stroke-linecap="round"/></g>`,
  p3:`<g class="avp"><g class="avt"><path d="M12 -10Q40 -6 31 -36Q22 -22 12 -17Z" fill="#ff8a3d"/><path d="M31 -36Q36 -27 30 -22Q27 -29 31 -36Z" fill="#fff"/></g>
<ellipse cx="0" cy="-12" rx="14" ry="11" fill="#ff8a3d"/><ellipse cx="0" cy="-9" rx="7" ry="8" fill="#fff"/><ellipse cx="-8" cy="-2" rx="4.6" ry="3" fill="#5a3a22"/><ellipse cx="8" cy="-2" rx="4.6" ry="3" fill="#5a3a22"/>
<circle cx="-1" cy="-27" r="11" fill="#ff8a3d"/><path d="M-12 -25Q-1 -14 10 -25Q4 -18 -1 -18Q-6 -18 -12 -25Z" fill="#fff"/>
<path class="ave" d="M-12 -31L-12 -49L-3 -38Z" fill="#ff8a3d"/><path class="ave" d="M10 -31L10 -49L1 -38Z" fill="#ff8a3d"/><path d="M-12 -45L-12 -49L-9 -45ZM10 -45L10 -49L7 -45Z" fill="#3a2418"/>
<g class="avb"><ellipse cx="-6" cy="-28" rx="1.8" ry="2.3" fill="#222"/><ellipse cx="4" cy="-28" rx="1.8" ry="2.3" fill="#222"/></g><circle cx="-1" cy="-22" r="1.9" fill="#222"/></g>`,
  p4:`<g class="avp"><g class="avt"><path d="M13 -12Q31 -8 25 -33" stroke="#ff7ac8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M13 -10Q27 -7 22 -29" stroke="#8b6cff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M13 -8Q23 -6 19 -24" stroke="#35c9ff" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<ellipse cx="0" cy="-12" rx="15" ry="11" fill="#fff"/><rect x="-11" y="-6" width="5" height="6" rx="2" fill="#e8e8f5"/><rect x="6" y="-6" width="5" height="6" rx="2" fill="#e8e8f5"/>
<circle cx="-2" cy="-27" r="11" fill="#fff"/><ellipse cx="-4" cy="-22" rx="7" ry="5" fill="#f4f4ff"/><path d="M-9 -33Q-17 -28 -12 -17" stroke="#ff7ac8" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-6 -36Q-14 -32 -10 -24" stroke="#8b6cff" stroke-width="3" fill="none" stroke-linecap="round"/>
<path class="ave" d="M2 -35L7 -44L8 -33Z" fill="#fff"/><path class="avtw" d="M-3 -36L0 -53L3 -36Z" fill="#ffd76a"/><path d="M-2 -41L2 -43M-2 -46L2 -48" stroke="#e8a92b" stroke-width="1"/>
${EYES(-7,3,-28,1.7,2.4)}<circle cx="-8" cy="-21.5" r=".8" fill="#e8587a"/><circle cx="-4" cy="-21.5" r=".8" fill="#e8587a"/>
<path class="avtw" d="M20 -40l1.3 2.7 2.7 1.3-2.7 1.3-1.3 2.7-1.3-2.7-2.7-1.3 2.7-1.3z" fill="#fff6a8" style="animation-delay:-.6s"/><path class="avtw" d="M-18 -44l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#ffb3e6" style="animation-delay:-1.2s"/></g>`,
  p5:`<g class="avp"><g class="avt"><path d="M12 -9Q33 -6 28 -27" stroke="#2fa75a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26 -30L31 -25L25 -24Z" fill="#ff647a"/></g>
<path class="avw" d="M-1 -18L-17 -44L-6 -35L-2 -48L5 -32Z" fill="#1d7f43"/><ellipse cx="0" cy="-12" rx="15" ry="11" fill="#3fbf6a"/><ellipse cx="0" cy="-10" rx="8" ry="8" fill="#c6f5a8"/>
<ellipse cx="-8" cy="-2" rx="5" ry="3" fill="#2fa75a"/><ellipse cx="8" cy="-2" rx="5" ry="3" fill="#2fa75a"/><path d="M-1 -26L-5 -41L3 -37L8 -43L7 -29Z" fill="#2fa75a"/>
<circle cx="-1" cy="-27" r="11.5" fill="#3fbf6a"/><ellipse cx="-9" cy="-24" rx="6" ry="4.4" fill="#4fd17a"/><circle cx="-11" cy="-25" r=".9" fill="#1d5f35"/><circle cx="-8" cy="-25.5" r=".9" fill="#1d5f35"/>
<path d="M-8 -36L-9 -44L-4 -38ZM3 -37L5 -45L8 -37Z" fill="#ffd76a"/><g class="avb"><ellipse cx="-4" cy="-30" rx="2.4" ry="2.8" fill="#ffe066"/><ellipse cx="5" cy="-30" rx="2.4" ry="2.8" fill="#ffe066"/><ellipse cx="-4" cy="-30" rx=".8" ry="2.4" fill="#222"/><ellipse cx="5" cy="-30" rx=".8" ry="2.4" fill="#222"/></g>
<g class="avfl"><path d="M-14 -24Q-24 -29 -22 -22Q-28 -22 -22 -18Q-17 -17 -14 -21Z" fill="#ff9f1c"/><path d="M-14 -23Q-20 -25 -19 -21Q-22 -20 -18 -19Q-15 -19 -14 -21Z" fill="#ffd76a"/></g></g>`
 };
 /* ---------- ОДЯГ (простір аватара, плечі з y≈84) ---------- */
 const garD=c=>`<g class="avbr"><path d="M16 120Q16 86 50 84Q84 86 84 120Z" fill="${c}"/><path d="M40 85Q50 96 60 85" stroke="#0003" stroke-width="3" fill="none"/></g>`;
 const GAR={
  o1:`<g class="avbr"><path d="M12 120Q12 88 40 85L60 85Q88 88 88 120Z" fill="#4f8cff"/><rect x="7" y="90" width="17" height="17" rx="8" fill="#4f8cff"/><rect x="76" y="90" width="17" height="17" rx="8" fill="#4f8cff"/><path d="M40 85Q50 96 60 85" stroke="#2f62c9" stroke-width="3.5" fill="none"/><polygon class="avpl" points="50,97 52.5,103 59,103.5 54,107.5 55.6,114 50,110.6 44.4,114 46,107.5 41,103.5 47.5,103" fill="#ffd76a"/></g>`,
  o2:`<g class="avbr"><path d="M10 120Q10 88 38 85L62 85Q90 88 90 120Z" fill="#c9682a"/><rect x="5" y="90" width="18" height="24" rx="8" fill="#b25a22"/><rect x="77" y="90" width="18" height="24" rx="8" fill="#b25a22"/><path d="M38 85L50 104L62 85L56 83L50 90L44 83Z" fill="#8a4318"/><path d="M50 98V120" stroke="#ffe3b0" stroke-width="1.6"/><rect class="avsw" x="48.6" y="100" width="2.8" height="6" rx="1" fill="#ffd76a"/><path d="M26 108h12M62 108h12" stroke="#8a4318" stroke-width="2" stroke-linecap="round"/></g>`,
  o3:`<g class="avbr"><path d="M12 120Q12 88 40 85L60 85Q88 88 88 120Z" fill="#f4f6ff"/><rect x="6" y="90" width="18" height="22" rx="8" fill="#e4e8f6"/><rect x="76" y="90" width="18" height="22" rx="8" fill="#e4e8f6"/><path d="M38 85L62 112L68 104L50 85Z" fill="#dfe4f4"/><path d="M62 85L38 112L32 104L50 85Z" fill="#fff" stroke="#d5dbee" stroke-width=".8"/><rect x="16" y="102" width="68" height="7" fill="#222"/><g class="avsw"><path d="M48 109L44 123M52 109L56 123" stroke="#222" stroke-width="3.2" stroke-linecap="round"/></g></g>`,
  o4:`<g class="avbr"><path d="M10 120Q10 88 38 85L62 85Q90 88 90 120Z" fill="#f6f8ff"/><rect x="5" y="90" width="18" height="24" rx="8" fill="#e8ecfa"/><rect x="77" y="90" width="18" height="24" rx="8" fill="#e8ecfa"/><path d="M40 85L50 108L60 85Z" fill="#8fd3ff"/><path d="M38 85L47 116L44 120L28 120Q28 96 38 85ZM62 85L53 116L56 120L72 120Q72 96 62 85Z" fill="#fff" stroke="#d5dbee" stroke-width="1"/><rect x="60" y="100" width="12" height="12" rx="2" fill="#e8ecfa" stroke="#cfd6ea"/><rect class="avpl" x="65" y="94" width="2.4" height="11" rx="1" fill="#ff647a"/><circle class="avtw" cx="31" cy="104" r="3" fill="#39db8a"/></g>`,
  o5:`<g class="avbr"><path d="M12 120Q12 88 40 85L60 85Q88 88 88 120Z" fill="#8a94b8"/><path d="M26 120L28 90Q34 86 40 85L50 104L60 85Q66 86 72 90L74 120Z" fill="#ff8c00"/><rect class="avsh" x="27" y="100" width="46" height="4.5" fill="#e8ff6a"/><rect class="avsh" x="27" y="109" width="46" height="4.5" fill="#e8ff6a" style="animation-delay:-.5s"/></g>`
 };
 /* ---------- ОБЛИЧЧЯ ---------- */
 const FACE={
  f1:`<g class="avpl"><rect x="30" y="47" width="18" height="11" rx="5" fill="#111"/><rect x="52" y="47" width="18" height="11" rx="5" fill="#111"/><path d="M48 51h4M26 49h4M70 49h4" stroke="#111" stroke-width="2"/><path class="avgl" d="M34 48l5 0-3 9h-4z" fill="#fff"/><path class="avgl" d="M56 48l5 0-3 9h-4z" fill="#fff" style="animation-delay:.15s"/></g>`,
  f2:`<g><circle cx="41" cy="52" r="8.5" fill="#cfe8ff" fill-opacity=".28" stroke="#2b2b3a" stroke-width="2.2"/><circle cx="59" cy="52" r="8.5" fill="#cfe8ff" fill-opacity=".28" stroke="#2b2b3a" stroke-width="2.2"/><path d="M49.5 51Q50 49 50.5 51M24 50L32.5 51M67.5 51L76 50" stroke="#2b2b3a" stroke-width="2" fill="none"/><path class="avgl" d="M36 47l3 0-2.4 7h-2.6z" fill="#fff"/><path class="avgl" d="M54 47l3 0-2.4 7h-2.6z" fill="#fff" style="animation-delay:.2s"/></g>`,
  f3:`<g><path d="M24 52H76" stroke="#1a8fa6" stroke-width="4"/><ellipse cx="41" cy="52" rx="9.5" ry="8.5" fill="#7ee8fa" fill-opacity=".45" stroke="#1a8fa6" stroke-width="2.6"/><ellipse cx="59" cy="52" rx="9.5" ry="8.5" fill="#7ee8fa" fill-opacity=".45" stroke="#1a8fa6" stroke-width="2.6"/><path class="avgl" d="M36 46l3.4 0-3 11h-3z" fill="#fff"/><path class="avgl" d="M54 46l3.4 0-3 11h-3z" fill="#fff" style="animation-delay:.2s"/></g>`
 };
 /* ---------- ФОНИ ---------- */
 const BGFX={
  b1:sp(8,k=>`<circle class="avtw" cx="${[12,30,52,70,88,20,62,80][k]}" cy="${[14,36,10,28,12,60,50,70][k]}" r="${k%3?1.2:1.9}" fill="#fff" style="animation-delay:-${(k*.37).toFixed(2)}s"/>`),
  b2:`<circle class="avpl" cx="76" cy="24" r="13" fill="#fff6c2" opacity=".85"/><ellipse class="avdr" cx="26" cy="22" rx="15" ry="5" fill="#fff" opacity=".45"/><ellipse class="avdr" cx="56" cy="42" rx="12" ry="4" fill="#fff" opacity=".35" style="animation-delay:-4s"/>`,
  b3:sp(6,k=>`<circle class="avff" cx="${[14,80,30,70,50,88][k]}" cy="${[60,40,30,70,20,18][k]}" r="2" fill="#e8ff6a" style="animation-delay:-${(k*.7).toFixed(1)}s"/>`),
  b4:sp(7,k=>`<circle class="avem" cx="${[10,24,40,56,70,84,92][k]}" cy="110" r="${k%2?1.6:2.4}" fill="${k%2?'#ffd76a':'#ff9f1c'}" style="animation-delay:-${(k*.43).toFixed(2)}s"/>`),
  b5:`<path class="avwv" d="M-20 100Q-10 94 0 100T20 100T40 100T60 100T80 100T100 100T120 100V116H-20Z" fill="#ffffff22"/>`+sp(5,k=>`<circle class="avem" cx="${[14,34,56,76,90][k]}" cy="108" r="${1.5+k%2}" fill="none" stroke="#fff" stroke-opacity=".6" style="animation-delay:-${(k*.6).toFixed(1)}s"/>`)
 };
 const BGD=sp(3,k=>`<circle class="avdr" cx="${[20,70,45][k]}" cy="${[30,70,95][k]}" r="${[22,14,10][k]}" fill="#fff" opacity=".06" style="animation-delay:-${k*3}s"/>`);
 const SPARK=sp(3,k=>`<path class="avtw" d="M${[27,72,50][k]} ${[14,10,3][k]}l1.6 3.4 3.4 1.6-3.4 1.6-1.6 3.4-1.6-3.4-3.4-1.6 3.4-1.6z" fill="#fff6a8" style="animation-delay:-${k*.6}s"/>`);

 window.av=function(q,z=80){q=q||{};AVN++;
  const g=id=>S.d.shop.find(i=>i.id===id),
   emo=(id,x,y,s,c)=>{const i=g(id);return i?`<g class="${c}"><text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${i.e}</text></g>`:''},
   b=g(q.bg),[c1,c2]=(b&&b.k||'#3b2f7a,#1b6fb5').split(','),col=q.col||COLS[0],hc=q.hc||HCS[0],hs=q.hair==null?0:q.hair,
   sc=q.outfit?SH[(q.outfit.charCodeAt(1)||0)%SH.length]:SH[0],
   fr=`<path d="M26 47Q27 22 50 22Q73 22 74 47Q66 33 50 33Q34 33 26 47Z" fill="${hc}"/>`,
   H=[fr,`<path d="M26 47L23 26L36 33L42 17L50 31L58 17L64 33L77 26L74 47Q66 33 50 33Q34 33 26 47Z" fill="${hc}"/>`,
    fr,`<g fill="${hc}"><circle cx="29" cy="40" r="10"/><circle cx="40" cy="28" r="11"/><circle cx="54" cy="26" r="11"/><circle cx="68" cy="34" r="10"/><circle cx="73" cy="47" r="7"/></g>`,fr+`<circle cx="50" cy="16" r="9" fill="${hc}"/>`,''][hs],
   pet=q.pet?(PETS[q.pet]?`<g transform="translate(78 110) scale(.74)">${PETS[q.pet]}</g>`:emo(q.pet,78,108,32,'avp')):'',
   gar=q.outfit?(GAR[q.outfit]||garD(sc)+`<g class="avpl"><text x="50" y="111" font-size="26" text-anchor="middle">${(g(q.outfit)||{}).e||''}</text></g>`):garD(SH[0]),
   face=q.face?(FACE[q.face]||emo(q.face,50,60,32,'avpl')):'',
   hat=q.hat?emo(q.hat,50,31,36,'avhat')+(q.hat==='h5'?SPARK:''):'';
  return `<svg width="${z}" height="${z*1.15}" viewBox="0 0 100 115" style="border-radius:24%;flex:none"><defs><linearGradient id="g${AVN}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="h${AVN}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient></defs>
<rect width="100" height="115" fill="url(#g${AVN})"/><circle cx="20" cy="18" r="22" fill="#fff" opacity=".07"/>${BGFX[q.bg]||BGD}
${hs===2?`<path d="M23 48Q17 98 34 104L66 104Q83 98 77 48Z" fill="${hc}"/>`:''}
<rect x="43" y="70" width="14" height="16" rx="6" fill="${col}"/><rect x="43" y="70" width="14" height="16" rx="6" fill="url(#h${AVN})"/>${gar}${pet}
<g class="avhd"><circle cx="26" cy="54" r="5.5" fill="${col}"/><circle cx="74" cy="54" r="5.5" fill="${col}"/>
<ellipse cx="50" cy="52" rx="24" ry="26" fill="${col}"/><ellipse cx="50" cy="52" rx="24" ry="26" fill="url(#h${AVN})"/>${H}
<g class="avb"><ellipse cx="41" cy="52" rx="4.2" ry="4.8" fill="#fff"/><ellipse cx="59" cy="52" rx="4.2" ry="4.8" fill="#fff"/><circle cx="41.5" cy="52.5" r="2.8" fill="#2a1d3a"/><circle cx="59.5" cy="52.5" r="2.8" fill="#2a1d3a"/><circle cx="42.6" cy="51" r="1" fill="#fff"/><circle cx="60.6" cy="51" r="1" fill="#fff"/></g>
<path d="M36 44Q41 41 46 44M54 44Q59 41 64 44" stroke="${hc}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="34" cy="61" r="4" fill="#ff7a9a" opacity=".4"/><circle cx="66" cy="61" r="4" fill="#ff7a9a" opacity=".4"/>
<path d="M50 54Q48 59 51 59" stroke="#0004" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M42 65Q50 72 58 65" stroke="#7a2a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>${face}${hat}</g></svg>`};
 /* значок предмета для магазину */
 window.ico=i=>{
  if(PETS[i.id])return `<svg viewBox="-24 -52 58 56" width="66" height="64">${PETS[i.id]}</svg>`;
  if(GAR[i.id])return `<svg viewBox="0 82 100 38" width="88" height="33">${GAR[i.id]}</svg>`;
  if(FACE[i.id])return `<svg viewBox="20 42 60 22" width="84" height="31">${FACE[i.id]}</svg>`;
  return `<span class="avico">${i.e}</span>`};
})();
