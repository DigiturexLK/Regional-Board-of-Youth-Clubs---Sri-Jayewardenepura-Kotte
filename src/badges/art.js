import { ASSETS } from './fonts.js';

// One common e-badge and one matching e-certificate for everyone. No logos.
// badgeSVG(data) and certSVG(data) each return a complete SVG string. data: {name, club, role, year, no, date, sign1, sign2}
// mountBadge(element, options) puts the animated badge on a page (see below). ASSETS.css holds the font rules.
const NAVY='#18234A',RED='#DE0A37',GOLD='#FEA116';
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clubFull=c=>!c?'':/(youth club|regional board)$/i.test(c.trim())?c.trim():c.trim()+' Youth Club';
const FF="RBPoppins, 'Noto Sans Sinhala', 'Nirmala UI', sans-serif";
let ctx,uid=0;
function fit(text,weight,size,max,min=10,spacing=0){ // largest size, up to size, at which text fits max
  ctx=ctx||document.createElement('canvas').getContext('2d');ctx.font=`${weight} 100px ${FF}`;
  return Math.max(min,Math.min(size,max/(ctx.measureText(text).width/100+spacing*text.length||1)));
}
function lines(text,weight,size,max,small){ // one line, or two when one line would be smaller than small
  text=(text||'').trim();const one=fit(text,weight,size,max),w=text.split(/\s+/);
  if(one>=small||w.length<2)return{size:one,list:[text]};
  let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),s=Math.min(fit(a,weight,small,max),fit(b,weight,small,max));if(!best||s>best.size||(s===best.size&&Math.abs(a.length-b.length)<best.d))best={size:s,list:[a,b],d:Math.abs(a.length-b.length)}}
  return best;
}
const T=(x,y,size,weight,fill,text,extra='')=>`<text x="${x}" y="${y}" font-family="${FF}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${esc(text)}</text>`;
const pt=(cx,cy,r,deg)=>[cx+r*Math.cos(deg*Math.PI/180),cy+r*Math.sin(deg*Math.PI/180)];
const P=p=>p.map(v=>v.toFixed(1)).join(' ');
function hex(cx,cy,R,r){ // six sides, point at the top, rounded corners
  const v=[...Array(6)].map((_,i)=>pt(cx,cy,R,i*60-90));let d='';
  v.forEach((c,i)=>{const a=v[(i+5)%6],b=v[(i+1)%6],to=(q)=>[c[0]+(q[0]-c[0])*r/R,c[1]+(q[1]-c[1])*r/R];d+=(i?'L':'M')+P(to(a))+'Q'+P(c)+' '+P(to(b))});return d+'Z';
}
function star(cx,cy,r){let s='';for(let i=0;i<10;i++){const a=i*36-90,R=k=>k%2?r*.47:r,c=i%2?'#FFD07A':'#F08F0A';s+=`<polygon points="${cx} ${cy} ${P(pt(cx,cy,R(i),a))} ${P(pt(cx,cy,R(i+1),a+36))}" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`}return s}
const grads=u=>`<linearGradient id="${u}in" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#27397A"/><stop offset=".5" stop-color="#1B2650"/><stop offset=".78" stop-color="#5A1846"/><stop offset="1" stop-color="#B80C33"/></linearGradient>
<linearGradient id="${u}rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC45C"/><stop offset=".45" stop-color="#FE8A1C"/><stop offset="1" stop-color="${RED}"/></linearGradient>
<linearGradient id="${u}bar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFB637"/><stop offset=".5" stop-color="#FFD98C"/><stop offset="1" stop-color="#FFB637"/></linearGradient>
<linearGradient id="${u}sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="${u}cl"><path d="${hex(500,500,440,66)}"/></clipPath>`;
const ROLE_W=690;
const roleSize=r=>fit(r.toUpperCase(),700,80,ROLE_W,24,.05);
function shield(d,u){ // the badge in a 1000 x 1000 box. Leave out name and club for a badge without a person on it.
  const role=(d.role||'Member').trim().toUpperCase(),rs=roleSize(role),club=clubFull(d.club),year=(d.year||'').trim(),n=lines(d.name,700,48,640,31),person=!!((d.name||'').trim()||club);
  let rays='';for(let i=0;i<12;i++)rays+=`<path d="M500 372L${P(pt(500,372,760,i*30-7))}L${P(pt(500,372,760,i*30+7))}Z" fill="#fff" opacity="${i%2?.035:.075}"/>`;
  let s=`<path d="${hex(500,500,492,72)}" fill="#fff"/><path d="${hex(500,500,478,70)}" fill="url(#${u}rim)"/><path d="${hex(500,500,440,66)}" fill="url(#${u}in)"/>
  <g clip-path="url(#${u}cl)"><g class="rb-rays">${rays}</g><path d="M60 1000L500 640L940 1000Z" fill="#fff" opacity=".05"/><path d="M60 1000L500 760L940 1000Z" fill="#fff" opacity=".05"/></g>
  <path d="${hex(500,500,424,63)}" fill="none" stroke="#FFC45C" stroke-width="2.5" opacity=".55"/>`;
  const mid='text-anchor="middle"';
  s+=T(500,196,31,700,'#fff','REGIONAL BOARD',mid+' letter-spacing="3"')+T(500,232,24,600,'#FFD27A','OF YOUTH CLUBS',mid+' letter-spacing="3"');
  s+=`<circle cx="500" cy="386" r="126" fill="none" stroke="#FFC45C" stroke-width="5" stroke-dasharray="150 48" stroke-linecap="round" transform="rotate(-160 500 386)" class="rb-orbit"/><g class="rb-star">${star(500,390,98)}</g>`;
  s+=`<path d="M92 536H908L968 598L908 660H92L32 598Z" fill="#fff" stroke="#fff" stroke-width="16" stroke-linejoin="round"/><path d="M92 536H908L968 598L908 660H92L32 598Z" fill="url(#${u}bar)" stroke="url(#${u}bar)" stroke-width="2" stroke-linejoin="round"/>
  <path d="M112 552H888L934 598L888 644H112L66 598Z" fill="none" stroke="${NAVY}" stroke-width="2.5" opacity=".35"/>
  <g class="rb-role">${T(500+rs*.025,598+rs*.355,rs,700,NAVY,role,mid+' letter-spacing=".05em"')}</g>`;
  if(person){
    const two=n.list.length>1,y0=two?704:726;
    n.list.forEach((l,i)=>s+=T(500,y0+i*(n.size+4),n.size,700,'#fff',l,mid));
    s+=T(500,two?776:772,fit(club,600,30,two?540:560,14),600,'#FFD27A',club,mid);
  }
  if(year){const y=person?848:778,k=person?1:1.35;s+=`<rect x="${500-66*k}" y="${y-27*k}" width="${132*k}" height="${54*k}" rx="${27*k}" fill="none" stroke="#fff" stroke-width="3"/>`+T(500,y+11*k,fit(year,700,31*k,108*k),700,'#fff',year,mid)}
  if(!person)s+=T(500,734-28,27,600,'#FFD27A','SRI JAYEWARDENEPURA KOTTE',mid+' letter-spacing="1"');
  return s+`<g clip-path="url(#${u}cl)"><rect class="rb-shine" x="-420" y="-100" width="260" height="1200" fill="url(#${u}sh)" transform="skewX(-18)" opacity="0"/></g>`;
}
function badgeSVG(d){const u='rb'+(++uid);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000"><defs><style>${ASSETS.css}</style>${grads(u)}</defs>${shield(d,u)}</svg>`}
function certSVG(d){
  const u='rb'+(++uid),W=1485,H=1050,L=622,n=lines(d.name,700,70,790,46),two=n.list.length>1,role=(d.role||'Member').trim(),club=clubFull(d.club),slate='#4A5578';
  let grid='';for(let r=0;r<5;r++)for(let c=0;c<5;c++)if(c+r>4)grid+=`<path d="${hex(1130+c*91+(r%2)*45.5,690+r*79,46,6)}"/>`;
  const sig=(x,t)=>`<path d="M${x} 872H${x+300}" stroke="${NAVY}" stroke-width="1.8"/>`+T(x,902,20,600,NAVY,t)+T(x,928,16.5,400,slate,'Regional Board of Youth Clubs');
  let rays='';for(let i=0;i<14;i++)rays+=`<path d="M262 500L${P(pt(262,500,1000,i*25.7-6))}L${P(pt(262,500,1000,i*25.7+6))}Z" fill="#fff" opacity=".045"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs><style>${ASSETS.css}</style>${grads(u)}<clipPath id="${u}pn"><path d="M0 0H540L440 ${H}H0Z"/></clipPath></defs>
  <rect width="${W}" height="${H}" fill="#fff"/><g fill="none" stroke="${NAVY}" stroke-width="2" opacity=".07">${grid}</g>
  <path d="M0 0H578L478 ${H}H0Z" fill="${RED}"/><path d="M0 0H560L460 ${H}H0Z" fill="${GOLD}"/><path d="M0 0H540L440 ${H}H0Z" fill="url(#${u}in)"/><g clip-path="url(#${u}pn)">${rays}</g>
  <g transform="translate(37 285) scale(.45)">${shield({role:d.role,year:d.year},u)}</g>
  ${T(L,122,26,700,NAVY,'REGIONAL BOARD OF YOUTH CLUBS','letter-spacing="1.5"')}${T(L,154,18,600,'#B4082D','SRI JAYEWARDENEPURA KOTTE','letter-spacing="2.5"')}
  ${T(L-6,300,103,700,NAVY,'CERTIFICATE','letter-spacing="1"')}${T(L,350,34,600,'#B36B00','OF RECOGNITION','letter-spacing="7"')}
  ${T(L,432,23,400,slate,'This certificate is presented to')}
  ${n.list.map((l,i)=>T(L-2,(two?486:514)+i*(n.size+6),n.size,700,'#C20A31',l)).join('')}
  <rect x="${L}" y="${two?562:544}" width="130" height="7" rx="3.5" fill="${GOLD}"/>
  ${T(L,622,fit(role+', '+club,700,34,800,18),700,NAVY,role+(club?', '+club:''))}
  ${T(L,668,23,400,slate,'in recognition of commitment and service to the youth')}${T(L,702,23,400,slate,'of Sri Jayewardenepura Kotte'+(d.year?' in '+d.year:'')+'.')}
  ${sig(L,d.sign1||'President')}${sig(L+350,d.sign2||'Secretary')}
  ${T(L,985,17,600,slate,[d.no?'Certificate No. '+d.no:'',d.date?'Issued '+d.date:''].filter(Boolean).join('   •   '))}</svg>`;
}
/* Animated badge for the website. mountBadge(element, {roles, name, club, year, pauseLabel, playLabel})
   The role changes, light passes over the badge, the rays turn slowly and the badge tilts toward the pointer.
   A small button pauses it. With "reduce motion" on, the badge stays still. Returns {pause, play, destroy}. */
const BADGE_CSS=`.rb-wrap{position:relative;perspective:1100px;width:100%}.rb-tilt{transition:transform .25s ease-out;filter:drop-shadow(0 18px 26px rgba(24,35,74,.32))}.rb-tilt svg{display:block;width:100%;height:auto}
.rb-rays{transform-origin:500px 372px;animation:rb-turn 60s linear infinite}.rb-star{transform-origin:500px 390px;animation:rb-pulse 3.6s ease-in-out infinite}.rb-shine{animation:rb-shine 5s ease-in-out infinite}
.rb-role{transform-origin:500px 598px;transition:transform .28s ease-in,opacity .28s}.rb-role.rb-out{transform:scaleY(0);opacity:0}
.rb-btn{position:absolute;right:0;bottom:0;width:44px;height:44px;border:0;border-radius:50%;background:rgba(24,35,74,.08);color:#18234A;cursor:pointer;display:grid;place-items:center}.rb-btn:hover{background:rgba(24,35,74,.18)}.rb-btn:focus-visible{outline:3px solid #FEA116}
.rb-paused .rb-rays,.rb-paused .rb-star,.rb-paused .rb-shine{animation-play-state:paused}
@keyframes rb-turn{to{transform:rotate(360deg)}}@keyframes rb-pulse{50%{transform:scale(1.07)}}@keyframes rb-shine{0%,35%{transform:skewX(-18deg) translateX(0);opacity:1}75%,100%{transform:skewX(-18deg) translateX(1900px);opacity:1}}
@media (prefers-reduced-motion:reduce){.rb-rays,.rb-star,.rb-shine{animation:none}.rb-tilt,.rb-role{transition:none}.rb-btn{display:none}}`;
function mountBadge(el,o={}){
  const roles=o.roles||['Member','President','Secretary','Treasurer','Organizer'],still=matchMedia('(prefers-reduced-motion: reduce)'),icon=p=>`<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="${p?'M4 2l10 6-10 6z':'M3 2h4v12H3zM9 2h4v12H9z'}"/></svg>`;
  if(!document.getElementById('rb-css')){const c=document.createElement('style');c.id='rb-css';c.textContent=BADGE_CSS;document.head.append(c)}
  el.innerHTML=`<div class="rb-wrap"><div class="rb-tilt" role="img" aria-label="${esc(o.label||'E-badge with your name, role and youth club')}">${badgeSVG({role:roles[0],name:o.name||'Your Name',club:o.club||'Your Youth Club',year:o.year||'2027'})}</div><button type="button" class="rb-btn"></button></div>`;
  const wrap=el.firstChild,tilt=wrap.firstChild,btn=wrap.lastChild,g=tilt.querySelector('.rb-role'),t=g.firstChild;let i=0,on=true,swap,timer;
  const show=r=>{const s=roleSize(r);t.textContent=r.toUpperCase();t.setAttribute('font-size',s);t.setAttribute('x',500+s*.025);t.setAttribute('y',598+s*.355)};
  const next=()=>{if(!on||still.matches||document.hidden)return;g.classList.add('rb-out');swap=setTimeout(()=>{i=(i+1)%roles.length;show(roles[i]);g.classList.remove('rb-out')},300)};
  const set=v=>{on=v;wrap.classList.toggle('rb-paused',!v);btn.innerHTML=icon(!v);btn.setAttribute('aria-label',v?(o.pauseLabel||'Pause animation'):(o.playLabel||'Play animation'))};
  const move=e=>{if(!on||still.matches||e.pointerType==='touch')return;const b=wrap.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;tilt.style.transform=`rotateY(${(x*22).toFixed(1)}deg) rotateX(${(-y*22).toFixed(1)}deg)`},leave=()=>{tilt.style.transform=''};
  btn.onclick=()=>set(!on);wrap.addEventListener('pointermove',move);wrap.addEventListener('pointerleave',leave);set(true);timer=setInterval(next,2400);
  return{pause:()=>set(false),play:()=>set(true),destroy(){clearInterval(timer);clearTimeout(swap);el.innerHTML=''}};
}

export { badgeSVG, certSVG, mountBadge };
