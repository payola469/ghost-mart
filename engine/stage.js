// ฉากมินิมาร์ต + ตัวเล่นทีละเฟรม
const pop=(u,a,d=.38)=>bk(p(u,a,d)),RED='#e5352b',MINT='#2fbe78';
const B=(s,x,y,z,u=9,a=0,o={})=>{const k=pop(u,a);if(k<=0)return'';const ls=[].concat(s),w=Math.max(...ls.map(v=>W(v,z)))+z*1.1,h=ls.length*z*1.42+z*.5;
 return G(x,y,.6+.4*k,o.r||0,(o.tail?`<path d="M${o.tail[0]-34} ${h/2*Math.sign(o.tail[1])-8*Math.sign(o.tail[1])}L${o.tail[0]+(o.tail[2]||0)} ${o.tail[1]}L${o.tail[0]+34} ${h/2*Math.sign(o.tail[1])-8*Math.sign(o.tail[1])}" fill="${o.bg||'#fff'}" ${st(10)}/>`:'')+`<rect data-b="${ls.join('/')}" x="${F(-w/2)}" y="${F(-h/2)}" width="${F(w)}" height="${F(h)}" rx="${F(z*.6)}" fill="${o.bg||'#fff'}" ${st(10)}/>`+(o.tail?`<rect x="${o.tail[0]-26}" y="${o.tail[1]>0?h/2-14:-h/2+5}" width=52 height=10 fill="${o.bg||'#fff'}"/>`:'')+ls.map((v,i)=>T(v,0,F(-h/2+z*.25+z*1.42*(i+.76)),z,o.fg||K)).join(''),cl((u-a)/.1))};
const STAFF={bill:bill,tum:tum,sing:sing,chae:chae},FRONT={bill:1};
function wall(c,t){let s=`<rect x=-100 y=-100 width=1280 height=2120 fill="${c}"/><g ${st(8)} opacity=.13 fill=none>`;
 for(let r=0;r<4;r++){const y=640+r*170;s+=`<path d="M50 ${y}H1030M50 ${y+22}H1030"/>`;for(let i=0;i<9;i++){const x=78+i*108,k=(i*3+r*5)%5;s+=k==0?`<path d="M${x} ${y}V${y-70}q8 -18 18 -22v-22h24v22q12 6 18 22V${y}"/>`:k==1?`<rect x=${x} y=${y-84} width=66 height=84 rx=8 /><path d="M${x} ${y-56}h66"/>`:k==2?`<path d="M${x} ${y}l-6 -88h74l-6 88Z"/><path d="M${x+4} ${y-60}h54"/>`:k==3?`<rect x=${x} y=${y-60} width=60 height=60 rx=22 />`:''}}
 return s+'</g>'}
function desk(t){let g='';for(let i=0;i<7;i++)g+=`<path d="M${i*180+10} 1570V2000" ${st(8)} opacity=.3 />`;
 return`<rect x=-100 y=1560 width=1280 height=500 fill="#19a58d" ${st(12)}/>${g}<rect x=-100 y=1500 width=1280 height=70 fill="#ffe9c2" ${st(12)}/>`+G(540,1660,1,0,`<rect x=-206 y=-48 width=412 height=96 rx=24 fill="${K}"/><rect x=-192 y=-34 width=384 height=68 rx=16 fill=none stroke="${S(t*9)>-.92?'#ff6fa3':'#7d3a55'}" stroke-width=7 />`+T('มินิมาร์ตตีสาม',0,16,46,S(t*9)>-.92?'#fff':'#a9a9b5'))}
let SC=[],TOTAL=0;
function setup(){let t=0;SC=EP.scenes.map((s,i)=>{const o={...s,a:t,b:t+DUR[i],bg:s.w};t+=DUR[i];return o});TOTAL=t}
function draw(t){let n=SC.findIndex(s=>t<s.b);if(n<0)n=SC.length-1;const X=SC[n],V=n?SC[n-1]:null,u=t-X.a,D=X.b-X.a;
 let s=wall(V?mixc(V.bg,X.bg,cl(u/.35)):X.bg,t),dx=0;for(const a of X.shake||[])if(u>a&&u<a+.55)dx=S((u-a)*70)*22*(1-(u-a)/.55);
 const ids=new Set([...Object.keys(X.cast),...(V?Object.keys(V.cast):[])]);let ch='',cf='';
 const put=(id,g)=>{FRONT[id]?cf+=g:ch+=g};
 for(const id of ids){const c=X.cast[id],v=V&&V.cast[id],y0=FRONT[id]?1504:1360,s0=FRONT[id]?1:.8,get=(c,u)=>{let k=0;while(k+1<c.p.length&&u>=c.p[k+1][0])k++;return{q:c.p[k][1],at:c.p[k][0],k}};
  if(!c){if(u<.3)put(id,G(v.x,(v.y||y0)+(u/.3)**2*520,v.s||s0,0,STAFF[id](t,get(v,99).q)));continue}
  const g=get(c,u);let x=c.x,y=c.y||y0,s1=c.s||s0;if(v){const k=io(cl(u/.45));x=mix(v.x,x,k);y=mix(v.y||y0,y,k);s1=mix(v.s||s0,s1,k)}else y+=(1-pop(u,(c.i||0),.45))*(n||c.i?520:0);
  if(!FRONT[id]){if(g.k)y-=Math.abs(S(cl((u-g.at)/.3)*Math.PI))*34;if(g.q.hop)y-=Math.abs(S(t*7))*26}if(!v&&u<(c.i||0))continue;put(id,G(x,y,s1,FRONT[id]?0:S(t*2+x)*1.2,STAFF[id](t,g.q)))}
 s+=(X.back?X.back(u,t,D):'')+ch+desk(t)+cf+(X.front?X.front(u,t,D):'');
 let o='';for(let i=0;i<6;i++)o+=`<path d="M${i*180} -10H${i*180+180}V74Q${i*180+90} 150 ${i*180} 74Z" fill="${i%2?'#4b3aa6':'#33277a'}" ${st(10)}/>`+(i%2?`<path d="M${i*180+104} 24a30 30 0 1 0 14 48a36 36 0 0 1 -14 -48Z" fill="${Y}" ${st(6)}/>`:[[44,40],[122,30],[90,78]].map(([x,y],j)=>`<path d="M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z" transform="translate(${i*180+x} ${y}) scale(${F(.9+.35*S(t*3+i+j*2))})" fill="#fff"/>`).join(''));
 o+=`<g opacity=.75>${T('มินิมาร์ตตีสาม',540,186,32,K,'middle','P',700)}</g>`;const[l1,l2]=X.h,k=n?pop(u,0,.35):1,k2=n?pop(u,.1,.35):1,z2=Math.min(92,92*880/W(l2,92)),z1=Math.min(74,74*900/W(l1,74)),w=W(l2,z2)+64;
 o+=G(540,258,mix(.7,1,k),0,T(l1,0,26,z1),n?cl(u/.1):1)+G(540,384,mix(.6,1,k2),mix(-5,-1.5,k2),`<rect data-b="หัวเรื่อง" x="${-w/2}" y=-70 width="${w}" height=140 rx=30 fill="${K}"/>`+T(l2,0,z2*.34,z2,'#fff'),n?cl((u-.1)/.1):1);
 document.getElementById('s').innerHTML=`<g transform="translate(${F(dx)} 0)">${s}</g>`+o}
function check(t){draw(t);const o=[],R=[...document.querySelectorAll('[data-b]')].map(e=>[e.dataset.b,e.getBoundingClientRect()]);const X=SC.find(s=>t<s.b);if(W(X.h[0],74)>980)o.push('หัวบรรทัดแรกยาว');
 R.forEach(([n,r],i)=>{if(r.left<50||r.right>1000||(r.right>942&&r.bottom>1000)||r.bottom>1660||r.top<300)o.push('ขอบ '+n+[r.left,r.top,r.right,r.bottom].map(Math.round));R.forEach(([m,q],j)=>{if(j>i&&Math.min(r.right,q.right)-Math.max(r.left,q.left)>8&&Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)>8)o.push('ทับ '+n+' | '+m)})});return o}
