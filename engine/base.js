const K='#17181d',Y='#ffc531',cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,d)=>cl((t-a)/d),eo=x=>1-(1-x)**3,io=x=>x<.5?4*x**3:1-(2-2*x)**3/2,
bk=x=>x>=1?1:x<=0?0:1+2.7*(x-1)**3+1.7*(x-1)**2,mix=(a,b,k)=>a+(b-a)*k,S=Math.sin,F=x=>(+x).toFixed(2);
const mc=document.createElement('canvas').getContext('2d');
const W=(s,z,f='P',w=800)=>{mc.font=`${w} ${z}px ${f},P`;return mc.measureText(s).width};
const G=(x,y,sc,r,c,o=1,sy)=>o<=0?'':`<g transform="translate(${F(x)} ${F(y)}) rotate(${F(r)}) scale(${F(sc)} ${F(sy??sc)})" opacity="${F(o)}">${c}</g>`;
const T=(s,x,y,z,c=K,a='middle',f='P',w=800)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}" font-family="${f},P" font-weight="${w}" xml:space="preserve">${s}</text>`;
const chip=(s,z,bg,fg)=>{const w=W(s,z)+z*1.1;return`<rect x="${-w/2}" y="${-z*.95}" width="${w}" height="${z*1.9}" rx="${z*.55}" fill="${bg}" stroke="${K}" stroke-width=8 />`+T(s,0,z*.36,z,fg)};
const mixc=(a,b,k)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=h(a),B=h(b);return`rgb(${A.map((v,i)=>Math.round(mix(v,B[i],k)))})`};
function arm(x1,y1,x2,y2,c,b=0){const mx=(x1+x2)/2+b,my=(y1+y2)/2+Math.abs(b)*.6,d=`M${F(x1)} ${F(y1)}Q${F(mx)} ${F(my)} ${F(x2)} ${F(y2)}`;return`<path d="${d}" fill=none stroke="${K}" stroke-width=56 /><path d="${d}" fill=none stroke="${c}" stroke-width=38 />`}
const hand=(x,y,c)=>`<circle cx="${F(x)}" cy="${F(y)}" r=30 fill="${c}" stroke="${K}" stroke-width=9 />`;
