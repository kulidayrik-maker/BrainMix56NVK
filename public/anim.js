/* Mindo AVATAR — анімований герой: улюбленці, одяг, обличчя, капелюхи, фони.
   Усе намальовано в SVG і оживає через CSS (без картинок). Предмети, яких тут немає
   (наприклад додані вчителем), показуються як смайлик і теж трохи рухаються. */
document.head.insertAdjacentHTML('beforeend',`<style>
svg [class*=av]{transform-box:fill-box}
.avp{transform-origin:50% 100%;animation:avhop 1.7s ease-in-out infinite}
.avgold{filter:drop-shadow(0 0 3px #ffe05a) drop-shadow(0 0 8px #ffae00);animation:avgoldglow 1.8s ease-in-out infinite alternate}
@keyframes avgoldglow{from{filter:drop-shadow(0 0 2px #fff3a0) drop-shadow(0 0 5px #ffb300)}to{filter:drop-shadow(0 0 6px #fff6b0) drop-shadow(0 0 15px #ff9d00)}}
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
.avcp{transform-origin:50% 0%;animation:avcq 1.5s ease-in-out infinite alternate}
@keyframes avcq{from{transform:skewX(-6deg) scaleY(1)}to{transform:skewX(6deg) scaleY(1.04)}}
.avfa{animation:avfd 5s linear infinite}
@keyframes avfd{from{transform:translate(0,-8px)}to{transform:translate(7px,126px)}}
.avrb{animation:avrh 7s linear infinite}
@keyframes avrh{to{filter:hue-rotate(360deg)}}
.avmu{transform-origin:50% 50%;animation:avmw 1.4s ease-in-out infinite alternate}
@keyframes avmw{from{transform:rotate(-2.5deg) scaleX(.95)}to{transform:rotate(2.5deg) scaleX(1.06)}}
.avx1{animation:avxd .85s ease-in-out infinite}
@keyframes avxd{0%,100%{transform:rotate(-6deg) translateY(0)}25%{transform:rotate(0) translateY(-6px)}50%{transform:rotate(6deg) translateY(0)}75%{transform:rotate(0) translateY(-6px)}}
.avx2{animation:avxj 1s cubic-bezier(.3,0,.4,1) infinite}
@keyframes avxj{0%,100%{transform:translateY(0) scale(1.05,.93)}35%{transform:translateY(-15px) scale(.97,1.05)}65%{transform:translateY(0) scale(1.05,.93)}80%{transform:translateY(0) scale(1)}}
.avx3{animation:avxs 3.2s ease-in-out infinite}
@keyframes avxs{0%,65%,100%{transform:scaleX(1)}82%{transform:scaleX(-1)}}
.avx4{animation:avxf 3.2s ease-in-out infinite alternate}
@keyframes avxf{from{transform:translateY(1px) rotate(-2deg)}to{transform:translateY(-8px) rotate(2deg)}}
.avx5{animation:avxl 2.4s linear infinite}
@keyframes avxl{0%,55%,100%{transform:none}60%{transform:translate(-1.6px,0) rotate(-2.5deg)}65%{transform:translate(1.6px,-2px) rotate(2.5deg)}70%{transform:translate(-1.6px,0) rotate(-2.5deg)}75%{transform:translate(1.6px,-2px) rotate(2.5deg)}80%{transform:translate(-1px,0) rotate(-1.5deg)}85%{transform:translate(1px,-1px) rotate(1.5deg)}}
.avhi{animation:avhw .45s ease-in-out infinite alternate}
@keyframes avhw{from{transform:rotate(-16deg)}to{transform:rotate(26deg)}}
.avzp{animation:avzf 1.1s steps(1) infinite}
@keyframes avzf{0%{opacity:0}10%{opacity:1}25%{opacity:.15}40%{opacity:1}55%,100%{opacity:0}}
.avzo{animation:avzr 6s linear infinite}@keyframes avzr{to{transform:rotate(360deg)}}
.avzo.avzi{animation-direction:reverse}
.avzb{animation:avzq .8s ease-in-out infinite alternate}@keyframes avzq{from{transform:translateY(7px)}to{transform:translateY(-9px)}}
.avzb.avzc{animation-direction:alternate-reverse}
@media(prefers-reduced-motion:reduce){svg [class*=av],.avico{animation:none!important}}
.avx7{transform-origin:50% 70%;animation:avx7 2.8s ease-in-out infinite}@keyframes avx7{0%,100%{transform:rotate(0) translateY(0)}25%{transform:rotate(-8deg) translateY(-4px)}50%{transform:translateY(-7px)}75%{transform:rotate(8deg) translateY(-3px)}}.avx8{transform-origin:50% 70%;animation:avx8 1.8s ease-in-out infinite}@keyframes avx8{0%,100%{transform:scale(1) rotate(0)}20%{transform:scale(1.05,.94) rotate(-5deg)}50%{transform:scale(.97,1.06) translateY(-5px)}80%{transform:scale(1.05,.94) rotate(5deg)}} .avx9{animation:avx9 2.4s ease-in-out infinite}@keyframes avx9{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px) rotate(5deg)}}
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
 GAR.o11='<g class="avbr"><path d="M38 85Q50 81 62 85L77 90L89 105L76 112L69 103L75 120H25L31 103L24 112L11 105L23 90Z" fill="#dfc6a0" stroke="#72583c" stroke-width="1.8" stroke-linejoin="round"/><path d="M38 86Q50 91 62 86" fill="none" stroke="#b3966d" stroke-width="1.7"/><path d="M29 96Q50 100 71 96" fill="none" stroke="#f8ead2" stroke-width="1.2" opacity=".8"/><rect x="34" y="94" width="32" height="22" rx="4" fill="#f4e8d2" stroke="#aa8b61" stroke-width="1"/><text x="50" y="101" font-size="4.3" font-weight="950" text-anchor="middle" fill="#423326" font-family="system-ui,sans-serif">Kvizoriya</text><text x="50" y="107" font-size="6" font-weight="900" text-anchor="middle" fill="#d47a58" font-family="system-ui,sans-serif">×</text><text x="50" y="113" font-size="4.8" font-weight="950" text-anchor="middle" fill="#467e80" font-family="system-ui,sans-serif">Mindo</text><path class="avtw" d="M27 92l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" fill="#fff3c9"/><path class="avpl" d="M73 109l1.2 2.4 2.4 1.2-2.4 1.2-1.2 2.4-1.2-2.4-2.4-1.2 2.4-1.2z" fill="#fff3c9"/></g>';
 GAR.o12='<defs><pattern id="plaid12" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#c53a43"/><rect width="7" height="7" fill="#18191f"/><rect x="7" y="7" width="7" height="7" fill="#18191f"/><path d="M0 3.5H14M3.5 0V14M0 10.5H14M10.5 0V14" stroke="#f1d9cc" stroke-width=".45" opacity=".55"/></pattern></defs><g class="avbr"><path d="M38 85Q50 81 62 85L77 90L89 105L77 112L69 103L75 120H25L31 103L23 112L11 105L23 90Z" fill="url(#plaid12)" stroke="#26202a" stroke-width="2" stroke-linejoin="round"/><path d="M38 85L50 95L62 85L58 83L50 89L42 83Z" fill="#c53a43" stroke="#f6e8df" stroke-width="1.5" stroke-linejoin="round"/><path d="M50 95V120" stroke="#fff0e2" stroke-width="1.5"/><path d="M43 87L48 92M57 87L52 92" stroke="#fff8ed" stroke-width=".8" opacity=".9"/><circle cx="50" cy="100" r="1.15" fill="#fff1dc" stroke="#8f5e54" stroke-width=".3"/><circle cx="50" cy="107" r="1.15" fill="#fff1dc" stroke="#8f5e54" stroke-width=".3"/><circle cx="50" cy="114" r="1.15" fill="#fff1dc" stroke="#8f5e54" stroke-width=".3"/><path d="M58 98Q63 97 69 99V109Q63 110 58 108Z" fill="#b6333d" stroke="#fff0e2" stroke-width="1"/><path d="M59 101H67M59 105H67" stroke="#efc8b9" stroke-width=".7"/><path d="M62 100l1 1.8 2 .3-1.5 1.3.4 2-1.9-1-1.8 1 .3-2-1.5-1.3 2-.3z" fill="#ffd76a"/><path d="M29 96Q31 98 33 96M74 96Q76 98 78 96" fill="none" stroke="#fff0e2" stroke-width="1.2"/><path d="M27 117H73" stroke="#f6e4d7" stroke-width="1.1" opacity=".9"/><path class="avtw" d="M27 91l1.2 2.4 2.4 1.2-2.4 1.2-1.2 2.4-1.2-2.4-2.4-1.2 2.4-1.2z" fill="#fff4d8"/></g>';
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


 /* ---------- v14: новий одяг, капелюхи, обличчя, улюбленці, фони ---------- */
 const BODY=c=>`<path d="M12 120Q12 88 40 85L60 85Q88 88 88 120Z" fill="${c}"/>`,SLV=(c,h=22)=>`<rect x="6" y="90" width="18" height="${h}" rx="8" fill="${c}"/><rect x="76" y="90" width="18" height="${h}" rx="8" fill="${c}"/>`;
 Object.assign(GAR,{
  o6:`<g class="avbr"><path d="M34 88Q50 70 66 88Q50 100 34 88Z" fill="#5a3fd0"/>${BODY('#7c5cff')}${SLV('#6a4bef',24)}<path d="M40 85Q50 99 60 85" stroke="#4b2fb0" stroke-width="4" fill="none"/><path d="M30 106H70L74 120H26Z" fill="#6a4bef"/><g class="avsw"><path d="M45 93V105M55 93V105" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g></g>`,
  o7:`<g class="avcp"><path d="M8 88Q0 112 4 122H96Q100 112 92 88Z" fill="#e8314f"/><path d="M8 100Q2 114 4 122H20Q14 112 16 100Z" fill="#c4213c"/></g><g class="avbr">${BODY('#2d5be3')}${SLV('#2d5be3')}<path d="M40 85Q50 95 60 85" stroke="#1d3fae" stroke-width="3.5" fill="none"/><path class="avpl" d="M50 96l3 6.4 7 .8-5.2 4.8 1.4 7-6.2-3.6-6.2 3.6 1.4-7-5.2-4.8 7-.8z" fill="#ffd76a"/></g>`,
  o8:`<g class="avbr">${BODY('#e53935')}${SLV('#e53935',20)}<rect x="6" y="104" width="18" height="5" fill="#fff"/><rect x="76" y="104" width="18" height="5" fill="#fff"/><path d="M40 85Q50 95 60 85" stroke="#fff" stroke-width="3.5" fill="none"/><text class="avpl" x="50" y="114" font-size="22" font-weight="900" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif">10</text></g>`,
  o9:`<g class="avbr">${BODY('#eef1ff')}${SLV('#dfe4f6',24)}<ellipse cx="50" cy="86" rx="17" ry="5.5" fill="#c9d1ea"/><rect x="34" y="97" width="32" height="17" rx="4" fill="#2b3566"/><circle class="avtw" cx="41" cy="105" r="2.6" fill="#ff647a"/><circle class="avtw" cx="50" cy="105" r="2.6" fill="#39db8a" style="animation-delay:-.6s"/><circle class="avtw" cx="59" cy="105" r="2.6" fill="#ffd76a" style="animation-delay:-1.2s"/><rect x="7" y="106" width="16" height="4" fill="#ff8c00"/><rect x="77" y="106" width="16" height="4" fill="#ff8c00"/></g>`
  ,santa_suit:`<g class="avbr avsuit"><path d="M27 88L40 83L50 94L60 83L73 88L84 120H16Z" fill="#c82136"/><path d="M40 84L50 94L60 84L57 120H43Z" fill="#fff5e4"/><path d="M28 89L20 120M72 89L80 120" stroke="#8e1428" stroke-width="5"/><circle cx="55" cy="101" r="2" fill="#ffd76a"/><circle cx="55" cy="110" r="2" fill="#ffd76a"/><path class="avtw" d="M50 85l2 4 4 1-4 2-2 4-2-4-4-2 4-1z" fill="#ffe27a"/></g>`,
  winter_cape:`<g class="avbr"><path d="M24 88L40 84L50 94L60 84L76 88L92 120H8Z" fill="#172e66"/><path class="avrb" d="M15 113Q28 96 42 114T70 112T90 113" fill="none" stroke="#9afcff" stroke-width="3"/><path class="avtw" d="M30 97l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5zM70 99l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" fill="#fff6a8"/></g>`
 });
  Object.assign(GAR,{o13:'<g class="avbr"><path d="M36 87Q50 78 64 87L78 91L89 108L76 114L69 103L74 120H26L31 103L24 114L11 108L22 91Z" fill="#26366e" stroke="#101b49" stroke-width="2"/><path d="M38 85Q50 91 62 85L58 99L50 103L42 99Z" fill="#4059a8"/><path class="avrb" d="M28 106Q40 99 50 107T72 106" fill="none" stroke="#62e7ff" stroke-width="2.5"/><path class="avtw" d="M50 104l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" fill="#fff5a8"/><circle class="avtw" cx="34" cy="96" r="1.5" fill="#fff"/><circle class="avtw" cx="68" cy="99" r="1.6" fill="#a8f4ff"/></g>',o14:'<g class="avbr"><path d="M37 86Q50 81 63 86L78 91L89 106L76 113L69 102L75 120H25L31 102L24 113L11 106L22 91Z" fill="#4a78a8" stroke="#bceaff" stroke-width="1.8"/><path d="M38 86L50 96L62 86L56 84L50 90L44 84Z" fill="#d8efff"/><path d="M50 96V120" stroke="#d8efff" stroke-width="1.5"/><circle cx="50" cy="102" r="1.2" fill="#ffe38b"/><circle cx="50" cy="110" r="1.2" fill="#ffe38b"/><path class="avpl" d="M66 94l1.8 3.6 4 1.8-4 1.8-1.8 4-1.8-4-4-1.8 4-1.8z" fill="#fff6bf"/></g>',o15:'<g class="avbr"><path d="M38 85Q50 81 62 85L77 90L89 105L76 112L69 103L75 120H25L31 103L23 112L11 105L23 90Z" fill="#e985a8" stroke="#8f416f" stroke-width="1.8"/><path d="M38 86Q50 92 62 86M50 94V120" fill="none" stroke="#ffe8f0" stroke-width="1.5"/><path d="M25 99q4-5 8 0t8 0M59 102q4-5 8 0t8 0" fill="none" stroke="#ffc7e0" stroke-width="2"/><circle cx="50" cy="102" r="1.2" fill="#fff"/><circle cx="50" cy="110" r="1.2" fill="#fff"/></g>'}); GAR.o16='<g class="avbr"><path d="M38 85Q50 81 62 85L76 90L86 108L71 113L65 100L70 120H30L35 100L29 113L14 108L24 90Z" fill="#ff7900" stroke="#a93b16" stroke-width="2" stroke-linejoin="round"/><path d="M38 85L50 97L62 85L56 83L50 91L44 83Z" fill="#ffe8a6" stroke="#fff6d8" stroke-width="1.2" stroke-linejoin="round"/><path d="M50 97V120" stroke="#ffe8a6" stroke-width="1.6"/><path d="M17 105L29 108L27 113L15 110ZM71 108L83 105L85 110L73 113Z" fill="#ffe8a6" stroke="#fff6d8" stroke-width=".8"/><circle cx="50" cy="101" r="1.35" fill="#fff2bd" stroke="#a94c19" stroke-width=".4"/><circle cx="50" cy="108" r="1.35" fill="#fff2bd" stroke="#a94c19" stroke-width=".4"/><circle cx="50" cy="115" r="1.35" fill="#fff2bd" stroke="#a94c19" stroke-width=".4"/><path d="M57 99Q63 98 68 100V108Q63 110 57 108Z" fill="#f06400" stroke="#ffe8a6" stroke-width="1"/><path d="M58 102H67M58 106H67" stroke="#ffd47c" stroke-width=".8"/><path class="avtw" d="M62 100l1 1.8 2 .3-1.5 1.3.4 2-1.9-1-1.8 1 .3-2-1.5-1.3 2-.3z" fill="#fff4bc"/></g>'; GAR.o10=`<g class="avbr"><path d="M38 88Q37 76 50 75Q63 76 62 88" fill="#168a45" stroke="#07552b" stroke-width="2"/><path d="M35 88Q25 84 21 91L11 112Q9 118 16 120L30 116L39 97ZM65 88Q75 84 79 91L89 112Q91 118 84 120L70 116L61 97Z" fill="#159447" stroke="#07552b" stroke-width="2" stroke-linejoin="round"/><path d="M39 84Q50 79 61 84L75 89L80 117Q65 121 50 119Q35 121 20 117L25 89Z" fill="#25b957" stroke="#07552b" stroke-width="2" stroke-linejoin="round"/><path d="M26 94Q50 98 74 94M23 102Q50 106 77 102M21 110Q50 114 79 110" fill="none" stroke="#73e58c" stroke-width="2" opacity=".8"/><path d="M17 101L28 104M83 101L72 104M14 110L25 113M86 110L75 113" stroke="#73e58c" stroke-width="2" stroke-linecap="round"/><path d="M50 87V118" stroke="#087334" stroke-width="2.5"/><path d="M51 88V117" stroke="#b7ffd0" stroke-width="1"/><circle cx="52" cy="94" r="1.7" fill="#ffd76a"/><path d="M23 119L34 119M66 119L77 119" stroke="#e1ffe8" stroke-width="3" stroke-linecap="round"/><path d="M13 115L26 119M87 115L74 119" stroke="#d7ffe3" stroke-width="3.5" stroke-linecap="round"/><path d="M32 87L37 91M68 87L63 91" stroke="#aaffbd" stroke-width="2" stroke-linecap="round"/><rect x="55" y="94" width="17" height="17" rx="3" fill="#0c6b36" stroke="#d5ffe0" stroke-width="1.5"/><rect x="58" y="97" width="11" height="11" fill="#43d36a"/><path d="M59 99H62V102H59ZM65 99H68V102H65ZM62 102H65V105H62ZM60 105H63V108H60ZM65 105H68V108H65Z" fill="#123d29"/><rect x="29" y="101" width="17" height="16" rx="2" fill="#80512f" stroke="#d8bd8c" stroke-width="1.5"/><rect x="30.5" y="102.5" width="14" height="3.5" fill="#45bf4c"/><rect x="30.5" y="106" width="5" height="4" fill="#9a6337"/><rect x="35.5" y="106" width="4" height="4" fill="#704329"/><rect x="39.5" y="106" width="5" height="4" fill="#9a6337"/><rect x="30.5" y="110" width="4" height="5" fill="#704329"/><rect x="34.5" y="110" width="6" height="5" fill="#a76b3d"/><rect x="40.5" y="110" width="4" height="5" fill="#704329"/><path class="avtw" d="M39 82l1.2 2.4 2.4 1.2-2.4 1.2-1.2 2.4-1.2-2.4-2.4-1.2 2.4-1.2z" fill="#d5ff71" style="animation-delay:-.4s"/></g>`;
 const HATS={
  h6:`<path d="M20 31Q50 19 80 31Q50 39 20 31Z" fill="#4b2fb0"/><path d="M33 29L52 2Q57 16 67 29Q50 25 33 29Z" fill="#6a4bff"/><path d="M33 29Q50 25 67 29L65 24Q50 20 35 24Z" fill="#ffd76a"/><path class="avtw" d="M47 15l1.2 2.6 2.6 1.2-2.6 1.2-1.2 2.6-1.2-2.6-2.6-1.2 2.6-1.2z" fill="#fff6a8"/><path class="avtw" d="M58 9l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#ffb3e6" style="animation-delay:-.9s"/>`,
  h7:`<path d="M25 36Q25 12 50 12Q75 12 75 36Z" fill="#e8587a"/><path d="M38 14V32M50 12V32M62 14V32" stroke="#c93c63" stroke-width="2"/><rect x="23" y="31" width="54" height="9" rx="4.5" fill="#fff"/><circle class="avpl" cx="50" cy="10" r="6" fill="#fff"/>`,
  h8:`<ellipse class="avsh" cx="50" cy="14" rx="23" ry="7.5" fill="none" stroke="#fff6a8" stroke-width="2"/><ellipse class="avpl" cx="50" cy="14" rx="20" ry="5.5" fill="none" stroke="#ffe066" stroke-width="4"/><path class="avtw" d="M24 8l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#fff6a8"/><path class="avtw" d="M76 6l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#fff6a8" style="animation-delay:-.8s"/>`
 };
 Object.assign(FACE,{
  f4:`<g class="avmu"><path d="M50 64Q44 60 37 64Q33 67 38 69Q44 66 50 68Q56 66 62 69Q67 67 63 64Q56 60 50 64Z" fill="#3b2a20"/></g>`,
  f5:`<path d="M23 49Q50 38 77 49L75 58Q64 65 56 57Q50 53 44 57Q36 65 25 58Z" fill="#e8314f"/><g class="avb"><ellipse cx="41" cy="52" rx="4.6" ry="5" fill="#fff"/><ellipse cx="59" cy="52" rx="4.6" ry="5" fill="#fff"/><circle cx="41.5" cy="52.5" r="2.8" fill="#2a1d3a"/><circle cx="59.5" cy="52.5" r="2.8" fill="#2a1d3a"/></g><path class="avgl" d="M30 47l4 0-3 8h-3z" fill="#fff"/>`,
  f6:`<g class="avsantaBeard"><path d="M35 57Q40 61 45 58Q50 63 55 58Q60 61 65 57L68 63L64 69L60 66L56 73L51 68L46 73L42 66L37 69L32 63Z" fill="#fff" stroke="#d8e7f5" stroke-width="1.5"/><path d="M42 62Q50 66 58 62" fill="none" stroke="#d2dcea" stroke-width="1.5"/></g>`
 });
 Object.assign(PETS,{
  p6:`<g class="avp"><ellipse cx="0" cy="-14" rx="12" ry="14" fill="#2b2f4a"/><ellipse cx="0" cy="-12" rx="7.5" ry="10" fill="#fff"/><path class="avs" d="M-11 -21Q-21 -13 -14 -5Z" fill="#232640"/><path class="avs avs2" d="M11 -21Q21 -13 14 -5Z" fill="#232640"/><circle cx="0" cy="-30" r="10" fill="#2b2f4a"/><ellipse cx="0" cy="-28" rx="6.5" ry="6" fill="#fff"/><g class="avb"><circle cx="-3.5" cy="-31" r="1.7" fill="#111"/><circle cx="3.5" cy="-31" r="1.7" fill="#111"/></g><path d="M-3 -27H3L0 -23Z" fill="#ffa62b"/><path d="M-9 -1Q-5 -5 -1 -1M1 -1Q5 -5 9 -1" stroke="#ffa62b" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
  p7:`<g class="avp"><path class="avt avtf" d="M13 -14Q22 -17 20 -26" stroke="#7d89ad" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="-14" y="-22" width="28" height="18" rx="6" fill="#9aa6c4"/><rect x="-10" y="-8" width="20" height="3" rx="1.5" fill="#6c7898"/><rect x="-13" y="-4" width="7" height="4" rx="2" fill="#7d89ad"/><rect x="6" y="-4" width="7" height="4" rx="2" fill="#7d89ad"/><rect x="-10" y="-40" width="20" height="16" rx="5" fill="#b4bfdc"/><path class="ave" d="M-10 -36L-15 -30L-10 -29Z" fill="#7d89ad"/><path class="ave" d="M10 -36L15 -30L10 -29Z" fill="#7d89ad"/><g class="avb"><rect x="-7" y="-36" width="5" height="4.5" rx="1.5" fill="#35f0ff"/><rect x="2" y="-36" width="5" height="4.5" rx="1.5" fill="#35f0ff"/></g><rect x="-5" y="-29" width="10" height="3" rx="1.5" fill="#5a6585"/><path d="M0 -40V-46" stroke="#7d89ad" stroke-width="2"/><circle class="avtw" cx="0" cy="-47" r="2.6" fill="#ff647a"/></g>`
 });
 PETS.p8=PETS.p5.replaceAll('#3fbf6a','#f4b323').replaceAll('#1d7f43','#b87900').replaceAll('#2fa75a','#e9a400').replaceAll('#c6f5a8','#fff0a6').replace(/<\/g>$/,'<path class="avtw" d="M-8 -43L-5 -50L-1 -43L5 -47L4 -40Z" fill="#ffd84a"/><path class="avtw" d="M-18 -35l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#fff3a0"/></g>');
 Object.assign(BGFX,{
  b6:sp(16,k=>`<circle class="avfa" cx="${(k*37+9)%96+2}" cy="-6" r="${k%3?1.3:2.1}" fill="#fff" style="animation-duration:${(3.5+k%5*.8).toFixed(1)}s;animation-delay:-${(k*.55).toFixed(2)}s"/>`),
  b7:`<g class="avrb" fill="none" stroke-width="5" opacity=".75"><path d="M6 108Q50 8 94 108" stroke="#ff647a"/><path d="M13 108Q50 22 87 108" stroke="#ffb84d"/><path d="M20 108Q50 36 80 108" stroke="#ffe066"/><path d="M27 108Q50 50 73 108" stroke="#39db8a"/><path d="M34 108Q50 64 66 108" stroke="#35c9ff"/></g><ellipse class="avdr" cx="22" cy="104" rx="16" ry="6" fill="#fff" opacity=".7"/><ellipse class="avdr" cx="80" cy="100" rx="14" ry="5" fill="#fff" opacity=".6" style="animation-delay:-4s"/>`
 });

 /* ---------- v15: анімації героя (слот «Анімація») та аури (слот «Аура») ---------- */
 const ANI={x1:'avx1',x2:'avx2',x3:'avx3',x4:'avx4',x5:'avx5',x7:'avx7',x8:'avx8'};
 const anAttr=id=>ANI[id]?` class="${ANI[id]}" style="transform-box:view-box;transform-origin:50px 115px"`:'';
 const HAND={x6:c=>`<g class="avhi" style="transform-box:view-box;transform-origin:80px 100px"><rect x="77.5" y="66" width="9" height="36" rx="4.5" fill="${c}"/><circle cx="82" cy="64" r="6.5" fill="${c}"/></g>`};
 const XS=[10,88,22,76,6,92,30,68,16,82],YS=[30,40,70,60,90,85,18,24,50,100];
 const AUR={
  a1:sp(10,k=>`<path class="avtw" d="M${XS[k]} ${YS[k]}l1.4 3 3 1.4-3 1.4-1.4 3-1.4-3-3-1.4 3-1.4z" fill="#fff6a8" style="animation-delay:-${(k*.3).toFixed(1)}s"/>`),
  a2:`<ellipse class="avpl" cx="50" cy="98" rx="46" ry="36" fill="#ff7a1a" opacity=".26"/>`+sp(8,k=>`<path class="avem" d="M${[8,20,32,68,80,92,14,86][k]} 112q-4-8 0-16q4 8 0 16z" fill="${k%2?'#ffb02e':'#ff5a1f'}" style="animation-delay:-${(k*.38).toFixed(2)}s"/>`),
  a3:sp(7,k=>`<text class="avem" x="${[10,24,38,62,76,90,50][k]}" y="110" font-size="${8+k%3*2}" text-anchor="middle" style="animation-delay:-${(k*.45).toFixed(2)}s">${['💖','💗','💕'][k%3]}</text>`),
  a4:`<ellipse class="avsh" cx="50" cy="90" rx="46" ry="34" fill="#35c9ff" opacity=".16"/><g fill="none" stroke="#bff3ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path class="avzp" d="M14 18l8 14-7 3 9 16"/><path class="avzp" d="M88 22l-8 14 7 3-9 16" style="animation-delay:-.45s"/><path class="avzp" d="M8 64l7 10-6 3 8 14" style="animation-delay:-.8s"/><path class="avzp" d="M94 66l-7 10 6 3-8 14" style="animation-delay:-.25s"/></g>`
 };

 /* ---------- v16: тематичні анімовані ауры ---------- */
 const OB='transform-box:view-box;transform-origin:50px 62px';
 const GL=(c,o)=>`<ellipse class="avpl" cx="50" cy="66" rx="46" ry="42" fill="${c}" opacity="${o}"/>`;
 const STAR=(x,y,c,k)=>`<path class="avtw" d="M${x} ${y}l1.2 2.6 2.6 1.2-2.6 1.2-1.2 2.6-1.2-2.6-2.6-1.2 2.6-1.2z" fill="${c}" style="animation-delay:-${(k*.37).toFixed(2)}s"/>`;
 const FLM=(xs,cols)=>sp(xs.length,k=>`<path class="avem" d="M${xs[k]} 112q-4-8 0-17q4 9 0 17z" fill="${cols[k%cols.length]}" style="animation-delay:-${(k*.34).toFixed(2)}s"/>`);
 const FORM=['π','∑','√','x²','E=mc²','+','÷'];
 Object.assign(AUR,{
  a5:GL('#2b7bff',.22)+`<circle class="avzo" cx="50" cy="62" r="45" fill="none" stroke="#7fd0ff" stroke-width="1.6" stroke-dasharray="5 7" style="${OB}"/><text class="avzb" x="13" y="58" font-size="24" font-weight="900" text-anchor="middle" fill="#8fd8ff" stroke="#1d5fd0" stroke-width="1.2" font-family="system-ui,sans-serif">6</text><text class="avzb avzc" x="87" y="58" font-size="24" font-weight="900" text-anchor="middle" fill="#8fd8ff" stroke="#1d5fd0" stroke-width="1.2" font-family="system-ui,sans-serif">7</text>`+sp(6,k=>STAR([20,80,10,90,30,70][k],[22,26,80,84,100,102][k],'#bff3ff',k)),
  a6:GL('#1e63ff',.24)+`<ellipse class="avpl" cx="50" cy="70" rx="38" ry="38" fill="#35c9ff" opacity=".2" style="animation-delay:-.5s"/><circle class="avzo" cx="50" cy="62" r="46" fill="none" stroke="#9ee7ff" stroke-width="1.8" stroke-dasharray="8 6" style="${OB}"/><circle class="avzo avzi" cx="50" cy="62" r="38" fill="none" stroke="#4aa3ff" stroke-width="1.4" stroke-dasharray="3 7" style="${OB};animation-duration:5s"/>`+FLM([6,15,24,33,67,76,85,94,10],['#35c9ff','#2b6bff','#9ee7ff']),
  a7:GL('#ffd76a',.16)+`<circle class="avtw" cx="84" cy="20" r="10" fill="#fff6a8"/><text class="avpl" x="84" y="25" font-size="15" text-anchor="middle">💡</text>`+FORM.map((t,k)=>`<text class="avtw" x="${[12,86,10,90,50,26,76][k]}" y="${[36,50,74,86,14,100,102][k]}" font-size="${k===4?8:11}" font-weight="700" text-anchor="middle" fill="${['#7fd0ff','#ffd76a'][k%2]}" font-family="Georgia,serif" style="animation-delay:-${(k*.55).toFixed(2)}s">${t}</text>`).join(''),
  a8:GL('#7c3aed',.2)+`<circle cx="50" cy="62" r="45" fill="none" stroke="#b9a5ff" stroke-width=".8" opacity=".5"/><circle cx="50" cy="62" r="31" fill="none" stroke="#b9a5ff" stroke-width=".8" opacity=".4"/><g class="avzo" style="${OB};animation-duration:8s"><circle cx="95" cy="62" r="4" fill="#ffb84d"/><ellipse cx="95" cy="62" rx="7" ry="1.6" fill="none" stroke="#ffe3a3" stroke-width="1"/></g><g class="avzo avzi" style="${OB};animation-duration:5s"><circle cx="81" cy="62" r="2.6" fill="#7fd0ff"/></g>`+sp(8,k=>STAR([8,90,20,78,12,88,34,66][k],[16,22,40,52,90,96,6,8][k],'#fff',k)),
  a9:GL('#39ff7a',.1)+sp(14,k=>`<text class="avfa" x="${k*7+4}" y="0" font-size="${7+k%3*2}" fill="${k%4?'#39ff7a':'#c9ffd9'}" font-family="monospace" style="animation-duration:${(2.6+k%5*.6).toFixed(1)}s;animation-delay:-${(k*.43).toFixed(2)}s">${'10110100101101'[k]}</text>`),
  a10:GL('#ffc83d',.22)+sp(7,k=>{const x=[10,22,34,66,78,90,50][k];return `<g class="avem" style="animation-delay:-${(k*.5).toFixed(2)}s"><circle cx="${x}" cy="110" r="4.2" fill="#ffc83d" stroke="#c9890b" stroke-width="1"/><circle cx="${x}" cy="110" r="2" fill="none" stroke="#fff0a8" stroke-width=".8"/></g>`})+sp(5,k=>STAR([14,84,24,74,50][k],[30,40,64,76,12][k],'#fff0a8',k)),
  a11:`<g class="avrb">${GL('#ff647a',.22)}<circle class="avzo" cx="50" cy="62" r="45" fill="none" stroke="#ff647a" stroke-width="3" stroke-dasharray="10 6" style="${OB};animation-duration:9s"/><circle class="avzo avzi" cx="50" cy="62" r="37" fill="none" stroke="#35c9ff" stroke-width="2.4" stroke-dasharray="6 8" style="${OB};animation-duration:6s"/></g>`+sp(6,k=>STAR([12,86,22,76,8,92][k],[26,34,70,64,96,100][k],'#fff',k))
  ,a12:GL('#7deaff',.2)+`<circle class="avzo" cx="50" cy="62" r="44" fill="none" stroke="#b9f7ff" stroke-width="2.5" stroke-dasharray="3 5" style="${OB};animation-duration:12s"/>`+sp(10,k=>STAR([8,92,16,84,30,70,22,78,50,50][k],[18,20,40,44,12,16,94,88,8,106][k],'#dcfbff',k))
 });
 Object.assign(AUR,{a14:'<circle class="avzo" cx="50" cy="62" r="42" fill="none" stroke="#ff9cca" stroke-width="2" stroke-dasharray="2 7" style="transform-box:view-box;transform-origin:50px 62px;animation:avzo 16s linear infinite"/><path class="avff" d="M18 30q-5-7 0-11 5 4 0 11 5-4 9 0-4 6-9 0zm54 36q-5-7 0-11 5 4 0 11 5-4 9 0-4 6-9 0z" fill="#ffc4df"/>',a15:'<ellipse class="avzo" cx="50" cy="62" rx="45" ry="22" fill="none" stroke="#75f5ff" stroke-width="2" style="transform-box:view-box;transform-origin:50px 62px;animation:avzo 5s linear infinite"/><ellipse class="avzi" cx="50" cy="62" rx="34" ry="14" fill="none" stroke="#a995ff" stroke-width="1.6" style="transform-box:view-box;transform-origin:50px 62px"/><circle class="avtw" cx="8" cy="62" r="3" fill="#b9ffff"/><circle class="avtw" cx="90" cy="62" r="2.5" fill="#d9caff"/>',a16:'<circle class="avpl" cx="50" cy="62" r="42" fill="#9a78ff" opacity=".15"/><path class="avff" d="M20 40q-9-9-11 0 2 7 11 5 9 2 11-5-2-9-11 0m0 5v6m40 20q-9-9-11 0 2 7 11 5 9 2 11-5-2-9-11 0m0 5v6" fill="#b8f5ff" stroke="#fff"/><path class="avtw" d="M78 20l2 4 4 2-4 2-2 4-2-4-4-2 4-2zM32 82l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" fill="#fff4bf"/>'}); Object.assign(GAR,{
  o17:`<g class="avbr"><path d="M37 86Q50 78 63 86L79 92L91 108L76 116L68 103L75 120H25L32 103L9 111L20 93Z" fill="#526b86" stroke="#d7efff" stroke-width="2"/><path d="M38 85L50 99L62 85L56 83L50 90L44 83Z" fill="#d9f1ff"/><path d="M50 99V120M26 104H36M64 104H74" stroke="#c5e7fb" stroke-width="2"/><circle cx="50" cy="105" r="1.5" fill="#fff"/><circle cx="50" cy="113" r="1.5" fill="#fff"/><path d="M67 93q-5 5 0 10t0 10" fill="none" stroke="#7fe1d1" stroke-width="3"/></g>`,
  o18:`<g class="avbr"><path d="M38 85Q50 81 62 85L77 91L88 108L74 115L68 103L73 120H27L32 103L12 110L23 92Z" fill="#f2f7ff" stroke="#a9c5df" stroke-width="2"/><circle cx="50" cy="99" r="3" fill="#ff9b37"/><circle cx="50" cy="109" r="3" fill="#ff9b37"/><path d="M41 88l9 9 9-9" fill="none" stroke="#5cb9df" stroke-width="2"/><path d="M35 88Q50 80 65 88" stroke="#8edcff" stroke-width="4"/><circle cx="49" cy="86" r="3" fill="#ff6f85"/></g>`,
  o19:`<g class="avbr"><path d="M38 85Q50 80 62 85L78 91L90 108L75 115L68 103L74 120H26L32 103L10 109L22 91Z" fill="#233d70" stroke="#bdefff" stroke-width="2"/><path class="avrb" d="M24 99Q38 91 50 99T76 99M22 108Q39 100 52 108T78 108" fill="none" stroke="#75f5d6" stroke-width="3"/><path d="M38 85L50 99L62 85L56 83L50 90L44 83Z" fill="#dff8ff"/></g>`,
  o20:`<g class="avbr"><path d="M38 85Q50 81 62 85L76 90L86 106L72 112L66 102L70 113L77 116L76 120H52L51 116H49L48 120H24L23 116L30 113L34 102L28 112L14 106L24 90Z" fill="#45617a" stroke="#cce8f8" stroke-width="1.7"/><path d="M27 109Q38 106 48 110V120H25Z M52 110Q63 106 74 109L76 120H52Z" fill="#705b50" stroke="#e9d8c8" stroke-width="1.5"/><path d="M29 115H46M55 115H72" stroke="#bdefff" stroke-width="2"/><path d="M34 110l4 4m24-4-4 4" stroke="#fff" stroke-width="1.5"/></g>`
 });
 Object.assign(HATS,{h9:`<path d="M25 35Q27 8 50 8Q73 8 75 35Z" fill="#5b83b2" stroke="#d9f2ff" stroke-width="2"/><path d="M22 32Q50 25 78 32V39Q50 44 22 39Z" fill="#e9f7ff" stroke="#b8d5ec" stroke-width="2"/><circle class="avpl" cx="50" cy="10" r="6" fill="#fff"/>`});
 Object.assign(FACE,{f7:`<path d="M31 57Q50 51 69 57L67 65Q59 69 51 65Q42 70 33 65Z" fill="#7bcbd6" stroke="#e5fbff" stroke-width="1.5"/><path d="M61 61Q72 64 67 77L61 82L58 77L63 72L58 68Z" fill="#5ab2c6" stroke="#e5fbff" stroke-width="1.3"/>`});
 Object.assign(PETS,{p10:`<g class="avp"><ellipse cx="0" cy="-12" rx="15" ry="12" fill="#f4f8ff" stroke="#b9d1e8" stroke-width="1.5"/><circle cx="0" cy="-28" r="11" fill="#f4f8ff" stroke="#b9d1e8" stroke-width="1.5"/><circle cx="-8" cy="-37" r="4" fill="#f4f8ff"/><circle cx="8" cy="-37" r="4" fill="#f4f8ff"/><circle cx="-4" cy="-29" r="1.5" fill="#25324a"/><circle cx="4" cy="-29" r="1.5" fill="#25324a"/><ellipse cx="0" cy="-23" rx="2" ry="1.5" fill="#35435a"/><ellipse cx="-8" cy="-1" rx="5" ry="3" fill="#aac6df"/><ellipse cx="8" cy="-1" rx="5" ry="3" fill="#aac6df"/></g>`});
 Object.assign(AUR,{a17:`<circle class="avsh" cx="50" cy="62" r="44" fill="#67cfff" opacity=".12"/>`+sp(12,k=>`<path class="avem" d="M${10+(k*29)%80} ${12+(k*17)%40}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#dff9ff" style="animation-delay:-${(k*.28).toFixed(2)}s"/>`)});
 ANI.x9='avx9';
 window.av=function(q,z=80){q=q||{};AVN++;
  const g=id=>S.d.shop.find(i=>i.id===id),
   emo=(id,x,y,s,c)=>{const i=g(id);return i?`<g class="${c}"><text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${i.e}</text></g>`:''},
   b=g(q.bg),[c1,c2]=(b&&b.k||'#3b2f7a,#1b6fb5').split(','),col=q.col||COLS[0],hc=q.hc||HCS[0],hs=q.hair==null?0:q.hair,
   sc=q.outfit?SH[(q.outfit.charCodeAt(1)||0)%SH.length]:SH[0],
   fr=`<path d="M26 47Q27 22 50 22Q73 22 74 47Q66 33 50 33Q34 33 26 47Z" fill="${hc}"/>`,
   H=[fr,`<path d="M26 47L23 26L36 33L42 17L50 31L58 17L64 33L77 26L74 47Q66 33 50 33Q34 33 26 47Z" fill="${hc}"/>`,
    fr,`<g fill="${hc}"><circle cx="29" cy="40" r="10"/><circle cx="40" cy="28" r="11"/><circle cx="54" cy="26" r="11"/><circle cx="68" cy="34" r="10"/><circle cx="73" cy="47" r="7"/></g>`,fr+`<circle cx="50" cy="16" r="9" fill="${hc}"/>`,'',`<g fill="${hc}"><path d="M27 39Q20 58 26 80L36 74L39 49ZM73 39Q80 58 74 80L64 74L61 49Z"/><circle class="avpl" cx="76" cy="61" r="7"/><circle class="avpl" cx="78" cy="71" r="6"/><circle class="avpl" cx="76" cy="80" r="5"/></g><path d="M27 46Q31 25 50 29Q69 25 73 46Q63 34 50 36Q37 34 27 46Z" fill="${hc}"/>`,`<g fill="${hc}"><circle cx="29" cy="34" r="10"/><circle cx="39" cy="25" r="11"/><circle cx="51" cy="23" r="12"/><circle cx="63" cy="26" r="11"/><circle cx="72" cy="36" r="10"/><circle cx="26" cy="46" r="7"/><circle cx="74" cy="46" r="7"/></g>`,`<g fill="${hc}"><circle cx="31" cy="30" r="11"/><circle cx="69" cy="30" r="11"/><circle cx="31" cy="30" r="5" fill="#ffffff38"/><circle cx="69" cy="30" r="5" fill="#ffffff38"/></g><path d="M27 46Q29 28 50 31Q71 28 73 46Q62 37 50 39Q38 37 27 46Z" fill="${hc}"/>`,`<path d="M26 48Q24 26 46 24Q67 22 76 41Q61 35 50 37Q39 39 34 49L31 64L26 48Z" fill="${hc}"/><path class="avpl" d="M29 46Q49 31 70 42Q58 39 48 44Q39 48 34 55Z" fill="${hc}"/><path d="M72 45Q80 60 74 77L66 70L66 48Z" fill="${hc}"/>`][hs],
   gloves=q.gloves?emo(q.gloves,14,116,16,'avpl')+emo(q.gloves,86,116,16,'avpl'):'',
   pet=q.pet?(PETS[q.pet]?`<g class="${q.pet==='p8'?'avgold':''}" transform="translate(78 110) scale(.74)">${PETS[q.pet]}</g>`:emo(q.pet,78,108,32,'avp')):'',
   gar=q.outfit?(GAR[q.outfit]||garD(sc)+`<g class="avpl"><text x="50" y="111" font-size="26" text-anchor="middle">${(g(q.outfit)||{}).e||''}</text></g>`):garD(SH[0]),
   face=q.face?(FACE[q.face]||emo(q.face,50,60,32,'avpl')):'',
   hat=q.hat?(HATS[q.hat]?`<g class="avhat">${HATS[q.hat]}</g>`:emo(q.hat,50,31,36,'avhat'))+(q.hat==='h5'?SPARK:''):'';
  return `<svg width="${z}" height="${z*1.15}" viewBox="0 0 100 115" style="border-radius:24%;flex:none"><defs><linearGradient id="g${AVN}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="h${AVN}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient></defs>
<rect width="100" height="115" fill="url(#g${AVN})"/><circle cx="20" cy="18" r="22" fill="#fff" opacity=".07"/>${BGFX[q.bg]||BGD}${AUR[q.aura]||''}
<g${anAttr(q.anim)}>${hs===2?`<path d="M23 48Q17 98 34 104L66 104Q83 98 77 48Z" fill="${hc}"/>`:''}
<rect x="43" y="70" width="14" height="16" rx="6" fill="${col}"/><rect x="43" y="70" width="14" height="16" rx="6" fill="url(#h${AVN})"/>${gar}<g class="avarms"><path d="M21 104Q15 102 11 107L6 113Q4 117 8 119Q12 120 16 116L24 111Z" fill="${col}" stroke="#9b6348" stroke-width="1.1" stroke-linejoin="round"/><path d="M79 104Q85 102 89 107L94 113Q96 117 92 119Q88 120 84 116L76 111Z" fill="${col}" stroke="#9b6348" stroke-width="1.1" stroke-linejoin="round"/><path d="M8 116l4 1M92 116l-4 1" stroke="#f9d5a5" stroke-width=".8" stroke-linecap="round"/></g></g>${pet}
<g${anAttr(q.anim)}><g class="avhd"><circle cx="26" cy="54" r="5.5" fill="${col}"/><circle cx="74" cy="54" r="5.5" fill="${col}"/>
<ellipse cx="50" cy="52" rx="24" ry="26" fill="${col}"/><ellipse cx="50" cy="52" rx="24" ry="26" fill="url(#h${AVN})"/>${H}
<g class="avb"><ellipse cx="41" cy="52" rx="4.2" ry="4.8" fill="#fff"/><ellipse cx="59" cy="52" rx="4.2" ry="4.8" fill="#fff"/><circle cx="41.5" cy="52.5" r="2.8" fill="#2a1d3a"/><circle cx="59.5" cy="52.5" r="2.8" fill="#2a1d3a"/><circle cx="42.6" cy="51" r="1" fill="#fff"/><circle cx="60.6" cy="51" r="1" fill="#fff"/></g>
<path d="M36 44Q41 41 46 44M54 44Q59 41 64 44" stroke="${hc}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="34" cy="61" r="4" fill="#ff7a9a" opacity=".4"/><circle cx="66" cy="61" r="4" fill="#ff7a9a" opacity=".4"/>
<path d="M50 54Q48 59 51 59" stroke="#0004" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M42 65Q50 72 58 65" stroke="#7a2a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>${face}${hat}</g></g>${HAND[q.anim]?HAND[q.anim](col):''}</svg>`};
 /* значок предмета для магазину */
 window.ico=i=>{
  if(i.s==='anim')return av({anim:i.id,col:COLS[1],hair:0},62);
  if(i.s==='aura')return av({aura:i.id,bg:'b1',col:COLS[1],hair:0},62);
  if(PETS[i.id])return `<svg viewBox="-24 -52 58 56" width="66" height="64">${PETS[i.id]}</svg>`;
  if(GAR[i.id])return `<svg viewBox="0 82 100 38" width="88" height="33">${GAR[i.id]}</svg>`;
  if(FACE[i.id])return `<svg viewBox="20 42 60 22" width="84" height="31">${FACE[i.id]}</svg>`;
  if(HATS[i.id])return `<svg viewBox="12 -2 76 46" width="88" height="53">${HATS[i.id]}</svg>`;
  return `<span class="avico">${i.e}</span>`};
})();
