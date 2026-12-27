// ตัวละครประจำมินิมาร์ตตีสาม
const st=(w=11)=>`stroke="${K}" stroke-width="${w}"`;
const P=(d,c,w=12)=>`<path d="${d}" fill="${c}" ${w?st(w):''}/>`,O=(x,y,a,b,c,w=11)=>`<ellipse cx="${F(x)}" cy="${F(y)}" rx="${F(a)}" ry="${F(b)}" fill="${c}" ${w?st(w):''}/>`;
function eye(x,y,R,e,lx,ly,t,o,iris='#fff'){
 if(e=='happy')return`<path d="M${x-R*.8} ${y+8}Q${x} ${y-R} ${x+R*.8} ${y+8}" fill=none ${st(12)}/>`;
 if(e=='shut')return`<path d="M${x-R*.8} ${y-4}Q${x} ${y+R*.7} ${x+R*.8} ${y-4}" fill=none ${st(12)}/>`;
 if((t+o)%3.3<.12)return`<path d="M${x-R*.8} ${y}H${x+R*.8}" ${st(12)}/>`;
 const r=e=='wide'?R*1.15:R,p=e=='wide'?.3:.5;
 return`<circle cx="${x}" cy="${y}" r="${F(r)}" fill="${iris}" ${st(10)}/><circle cx="${F(x+lx)}" cy="${F(y+ly)}" r="${F(r*p)}" fill="${K}"/><circle cx="${F(x+lx+4)}" cy="${F(y+ly-5)}" r="${F(r*.16)}" fill="#fff"/>`
  +(e=='meh'?`<path d="M${x-R-4} ${y-R*.45}H${x+R+4}" ${st(12)}/>`:e=='sad'?`<path d="M${x-R} ${y-R-(x<0?6:22)}L${x+R} ${y-R-(x<0?22:6)}" ${st(11)}/>`:'')}
const talk=(m,t)=>m=='talk'?(S(t*15)>-.1?'open':'smile'):m;
function mouth(m,y,w){return{smile:`<path d="M${-w} ${y}Q0 ${y+w*.75} ${w} ${y}" fill=none ${st(11)}/>`,open:`<path d="M${-w} ${y-4}H${w}Q${w*.8} ${y+w*1.05} 0 ${y+w*1.05}T${-w} ${y-4}Z" fill="#b3261e" ${st(10)}/><path d="M${-w*.45} ${y+w*.72}Q0 ${y+w*.42} ${w*.45} ${y+w*.72}Q0 ${y+w*1.1} ${-w*.45} ${y+w*.72}Z" fill="#ff8d86"/>`,o:`<ellipse cx=0 cy="${y+12}" rx="${w*.4}" ry="${w*.55}" fill="#6b1712" ${st(10)}/>`,flat:`<path d="M${-w*.6} ${y+8}H${w*.6}" ${st(11)}/>`,frown:`<path d="M${-w*.8} ${y+18}Q0 ${y-w*.4} ${w*.8} ${y+18}" fill=none ${st(11)}/>`,wob:`<path d="M${-w} ${y+10}q${w*.33} -20 ${w*.66} 0t${w*.66} 0t${w*.66} 0" fill=none ${st(11)}/>`}[m]}
// น้องบิล ผีใบเสร็จ : จุดอ้างอิงคือฐานเครื่องคิดเงินบนเคาน์เตอร์
function bill(t,q){const h=q.hh||250,sw=y=>S(t*2.6+y/120)*10*(-y/h),pts=[];for(let i=0;i<=10;i++)pts.push(-120-h*i/10);
 const L=pts.map(y=>`${F(-92+sw(y+120))} ${F(y)}`),Rr=pts.map(y=>`${F(92+sw(y+120))} ${F(y)}`).reverse(),top=-120-h,tx=sw(-h);let z='';for(let i=0;i<=8;i++)z+=`L${F(-92+tx+i*23)} ${F(top+(i%2?-24:0))}`;
 const fy=top+104,fx=sw(fy+120),l=q.l||[-150,-190],r=q.r||[150,-190],lx=q.lx??S(t*2)*7,ly=q.ly??0;
 const ar=(a,f)=>`<path d="M${F(f*84)} ${F(fy+96)}Q${F(f*130)} ${F(fy+130)} ${F(a[0])} ${F(a[1])}" fill=none ${st(38)}/><path d="M${F(f*84)} ${F(fy+96)}Q${F(f*130)} ${F(fy+130)} ${F(a[0])} ${F(a[1])}" fill=none stroke="#fffdf4" stroke-width=18 />`;
 let s=ar(l,-1)+ar(r,1)+`<path d="M${L.join('L')}${z}L${Rr.join('L')}Z" fill="#fffdf4" ${st(12)}/>`;
 for(let y=fy+118,i=0;y<-140;y+=30,i++)s+=`<path d="M${F(-62+sw(y+120))} ${F(y)}h${[76,58,84][i%3]}M${F(40+sw(y+120))} ${F(y)}h22" ${st(8)} opacity=.35 />`;
 s+=O(fx-66,fy+40,17,12,'#ff9db5',0)+O(fx+66,fy+40,17,12,'#ff9db5',0)+G(fx,fy,1,(q.tilt||0),eye(-38,0,27,q.e||'open',lx,ly,t,.4)+eye(38,0,27,q.e||'open',lx,ly,t,.4)+mouth(talk(q.m||'smile',t),38,30))+O(l[0],l[1],20,20,'#fffdf4',9)+O(r[0],r[1],20,20,'#fffdf4',9);
 return s+P('M-128 0V-96Q-128 -128 -96 -128H96Q128 -128 128 -96V0Z','#7a5cff')+P('M-104 -118H104V-98H-104Z',K,6)+P('M-100 -78H8V-30H-100Z','#bff5d3',9)+T('3:00',-46,-40,36)+[0,1,2,3,4,5].map(i=>`<rect x="${32+(i%3)*28}" y="${-80+(i>2?28:0)}" width=20 height=20 rx=5 fill="${i==5?RED:'#fff'}" ${st(5)}/>`).join('')}
function body(q,c,w=118){const l=q.l||[-w-30,230],r=q.r||[w+30,230];return P(`M${-w} 460V150Q${-w} 62 -40 62H40Q${w} 62 ${w} 150V460Z`,c)+arm(-w+18,140,l[0],l[1],c,-22)+arm(w-18,140,r[0],r[1],c,22)}
const hd=(q,t,s)=>`<g transform="translate(${F(q.e=='wide'?S(t*32)*2.5:0)} ${F(S(t*2.4)*4)}) rotate(${F(q.tilt||0)})">${s}</g>`;
// ป้าตุ่ม เจ้าของร้าน
function tum(t,q){const C='#f3b98c',l=q.l||[-150,230],r=q.r||[150,230],H='#5b3a6e';
 return body(q,'#ff7aa8',124)+P('M-78 460V170H78V460Z','#fff3d0',10)+P('M-34 270H34V300Q34 330 0 330T-34 300Z','#ffc531',9)
 +hd(q,t,[[-112,-70],[-104,-6],[112,-70],[104,-6],[-84,-134],[84,-134],[-32,-168],[32,-168]].map(z=>O(z[0],z[1],50,48,H,11)).join('')+P('M-112 -30C-112 -120 -60 -138 0 -138S112 -120 112 -30S66 84 0 84S-112 50 -112 -30Z',C)+P('M-100 -70Q-80 -140 0 -140T100 -70Q40 -104 0 -92Q-50 -104 -100 -70Z',H,10)
 +O(-74,30,20,14,'#ff8f8f',0)+O(74,30,20,14,'#ff8f8f',0)+eye(-46,-22,27,q.e||'meh',q.lx||0,q.ly||3,t,2.1)+eye(46,-22,27,q.e||'meh',q.lx||0,q.ly||3,t,2.1)+`<circle cx=-46 cy=-22 r=42 fill=none stroke="${RED}" stroke-width=9 /><circle cx=46 cy=-22 r=42 fill=none stroke="${RED}" stroke-width=9 /><path d="M-5 -24H5" stroke="${RED}" stroke-width=9 />`+mouth(talk(q.m||'flat',t),32,30))
 +(q.pay?G(r[0]+4,r[1]-66,1,8,`<rect x=-50 y=-80 width=100 height=150 rx=16 fill="${K}"/><rect x=-38 y=-66 width=76 height=76 rx=6 fill="#fff"/>`+[[0,0],[2,0],[3,1],[1,2],[0,3],[3,3],[2,2],[1,1]].map(z=>`<rect x="${-31+z[0]*16}" y="${-59+z[1]*16}" width=14 height=14 fill="${K}"/>`).join('')+T('จ่าย',0,50,30,'#fff')):'')+hand(...l,C)+hand(...r,C)}
// พี่ซิ่ง ไรเดอร์ขี้กลัว
function sing(t,q){const C='#e0a273',J='#2f7de0',l=q.l||[-150,230],r=q.r||[150,230];
 return`<rect x=-176 y=70 width=352 height=390 rx=34 fill="#ff8a2b" ${st(12)}/>`+body(q,J,116)+`<path d="M-114 250H114" ${st(44)} stroke-linecap=butt /><path d="M-108 250H108" stroke="${Y}" stroke-width=26 stroke-linecap=butt /><path d="M0 70V460" ${st(8)}/>`
 +hd(q,t,P('M-104 -20C-104 -110 -60 -126 0 -126S104 -110 104 -20S66 86 0 86S-104 60 -104 -20Z',C)+eye(-44,-10,30,q.e||'open',q.lx||0,q.ly||0,t,1.1)+eye(44,-10,30,q.e||'open',q.lx||0,q.ly||0,t,1.1)+mouth(talk(q.m||'smile',t),38,30)
 +P('M-126 -34C-134 -160 -70 -196 0 -196S134 -160 126 -34Q100 -62 0 -62T-126 -34Z','#fff',12)+P('M-24 -194Q0 -198 24 -194V-64Q0 -62 -24 -64Z',RED,9)+P('M-140 -36Q0 -84 140 -36L130 -14Q0 -58 -130 -14Z',K,8)+(q.e=='wide'?[0,1].map(i=>{const k=(t*1.5+i*.5)%1;return`<path d="M0 -20Q18 6 0 14T0 -20Z" transform="translate(${i?150:-150} ${F(-90+k*110)}) scale(1.4)" fill="#8fd3ff" ${st(6)} opacity="${F(1-k)}"/>`}).join(''):''))+hand(...l,C)+hand(...r,C)}
// เจ้าแช่ แมวดำในตู้ไอติม
function chae(t,q){const C='#3a3f58',ea=f=>P(`M${f*104} -60L${f*98} -176Q${f*60} -170 ${f*28} -118Z`,C)+P(`M${f*84} -92L${f*84} -142Q${f*64} -134 ${f*52} -114Z`,'#ff9db5',7);
 return`<path d="M96 300Q220 260 ${F(196+S(t*2.4)*20)} 110" fill=none ${st(50)}/><path d="M96 300Q220 260 ${F(196+S(t*2.4)*20)} 110" fill=none stroke="${C}" stroke-width=28 />`+P('M-116 460V170Q-116 60 0 60T116 170V460Z',C)
 +hd(q,t,ea(-1)+ea(1)+P('M-122 -20C-122 -110 -70 -130 0 -130S122 -110 122 -20S70 80 0 80S-122 60 -122 -20Z',C)+eye(-50,-24,32,q.e||'meh',q.lx||0,q.ly||0,t,.9,'#c8f06a')+eye(50,-24,32,q.e||'meh',q.lx||0,q.ly||0,t,.9,'#c8f06a')+P('M-13 8H13L0 23Z','#ff9db5',7)+`<path d="M-26 34Q-12 50 0 32Q12 50 26 34" fill=none ${st(9)}/>`+(q.m=='open'||q.m=='o'?O(0,54,15,18,'#8f1d16',8):'')+`<path d="M-84 16L-140 4M-84 32L-140 40M84 16L140 4M84 32L140 40" stroke="#fff" stroke-width=8 />`)
 +P('M-104 78Q0 128 104 78L108 122Q0 172 -108 122Z','#8fe3ff',11)+P('M44 128L98 118L92 230L48 226Z','#8fe3ff',10)+[[-60,-108],[4,-122],[66,-104]].map(z=>P(`M${z[0]-16} ${z[1]-8}L${z[0]} ${z[1]+22}L${z[0]+16} ${z[1]-8}Z`,'#d9f6ff',7)).join('')}
const water=(x,y,w,h,t,c='#8fdcff',lv=34)=>{let d=`M${x} ${y+lv}`;for(let i=0;i<=12;i++)d+=`L${F(x+w*i/12)} ${F(y+lv+S(t*3+i*1.05)*7)}`;return`<rect x=${x} y=${y} width=${w} height=${h} rx=34 fill="#eefaff" ${st(12)}/><path d="${d}V${y+h-34}Q${x+w} ${y+h} ${x+w-34} ${y+h}H${x+34}Q${x} ${y+h} ${x} ${y+h-34}Z" fill="${c}" ${st(9)}/>`+[0,1,2].map(i=>{const k=(t*.5+i*.33)%1;return`<circle cx="${F(x+w*(.18+i*.3)+S(t*3+i)*6)}" cy="${F(y+h-20-k*(h-lv-50))}" r="${7+i*2}" fill="#fff" ${st(5)} opacity="${F(1-k*.6)}"/>`}).join('')};
const glass=(x,y,w,h)=>`<path d="M${x+30} ${y+70}V${y+h-80}" stroke="#fff" stroke-width=14 opacity=.85 /><rect x=${x} y=${y} width=${w} height=${h} rx=34 fill=none ${st(12)}/>`;
