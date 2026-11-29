/* xInsight dot motion. Settings per page and section are in XM_PRESET below.
   shape: sparkle | x | morph   layout: side (beside the text) | full (whole section background)
   effect (full only): hover | motion | halftone   dots (side only): halftone | outline | bold | fine
   size / bgdot / shdot: S | M | L   colour: orange | page   motion: calm | lively   on: 1 | 0 */
window.XM_PRESET={
 "index": {
  "statement": {
   "on": 1,
   "shape": "x",
   "layout": "full",
   "effect": "hover",
   "size": "L",
   "bgdot": "S",
   "shdot": "M",
   "colour": "orange",
   "motion": "lively",
   "dots": "halftone"
  },
  "contact": {
   "on": 1,
   "shape": "sparkle",
   "layout": "full",
   "effect": "hover",
   "size": "L",
   "bgdot": "S",
   "shdot": "S",
   "colour": "orange",
   "motion": "calm",
   "dots": "halftone"
  }
 },
 "x-brand": {
  "statement": {
   "on": 1,
   "shape": "x",
   "layout": "full",
   "effect": "hover",
   "size": "L",
   "bgdot": "S",
   "shdot": "L",
   "colour": "orange",
   "motion": "lively",
   "dots": "halftone"
  },
  "contact": {
   "on": 1,
   "shape": "x",
   "layout": "full",
   "effect": "motion",
   "size": "S",
   "bgdot": "S",
   "shdot": "S",
   "colour": "orange",
   "motion": "calm",
   "dots": "halftone"
  }
 },
 "x-global": {
  "statement": {
   "on": 1,
   "shape": "morph",
   "layout": "full",
   "effect": "hover",
   "size": "L",
   "bgdot": "S",
   "shdot": "M",
   "colour": "orange",
   "motion": "calm",
   "dots": "halftone"
  },
  "contact": {
   "on": 1,
   "shape": "morph",
   "layout": "side",
   "effect": "hover",
   "dots": "fine",
   "size": "L",
   "bgdot": "S",
   "shdot": "S",
   "colour": "orange",
   "motion": "lively"
  }
 },
 "x-consulting": {
  "statement": {
   "on": 1,
   "shape": "sparkle",
   "layout": "full",
   "effect": "hover",
   "size": "S",
   "bgdot": "S",
   "shdot": "M",
   "colour": "orange",
   "motion": "lively",
   "dots": "halftone"
  },
  "contact": {
   "on": 1,
   "shape": "sparkle",
   "layout": "side",
   "effect": "hover",
   "dots": "fine",
   "size": "L",
   "bgdot": "S",
   "shdot": "L",
   "colour": "orange",
   "motion": "calm"
  }
 },
 "team": {
  "hero": {
   "on": 1,
   "shape": "morph",
   "layout": "side",
   "effect": "hover",
   "dots": "fine",
   "size": "L",
   "bgdot": "S",
   "shdot": "S",
   "colour": "orange",
   "motion": "calm"
  },
  "contact": {
   "on": 1,
   "shape": "sparkle",
   "layout": "full",
   "effect": "hover",
   "size": "M",
   "bgdot": "S",
   "shdot": "S",
   "colour": "orange",
   "motion": "calm",
   "dots": "halftone"
  }
 }
};
window.XM_LOCK=true;window.XM_FLOW=true;

(function(){
const PAGE=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
const PILLAR={'x-brand':'#E3B23C','x-global':'#2FB28A','x-consulting':'#C8321E'}[PAGE]||'#F15025';
const SLOTS={
  index:[{id:'statement',name:'Value statement',find:()=>document.querySelector('[aria-labelledby="s3"]')},{id:'contact',name:'Orange contact section',find:()=>document.getElementById('contact')}],
  'x-brand':[{id:'statement',name:'Who we help',find:()=>secByText('Wherever Your Brand')},{id:'contact',name:'Orange contact section',find:()=>document.getElementById('contact')}],
  'x-global':[{id:'statement',name:'Global reach heading',find:()=>secByText('Global Reach')},{id:'contact',name:'Orange contact section',find:()=>document.getElementById('contact')}],
  'x-consulting':[{id:'statement',name:'How we do it heading',find:()=>secByText('How We Do It')},{id:'contact',name:'Orange contact section',find:()=>document.getElementById('contact')}],
  team:[{id:'hero',name:'Page header',find:()=>document.getElementById('top')},{id:'contact',name:'Orange contact section',find:()=>document.getElementById('contact')}]
}[PAGE]||[{id:'contact',name:'Orange contact section',find:()=>document.getElementById('contact')}];
function secByText(t){const h=[...document.querySelectorAll('h1,h2')].find(h=>h.textContent.includes(t));return h&&h.closest('section')}
const BASE={on:1,shape:'sparkle',dots:'halftone',colour:'orange',motion:'calm',layout:'side',effect:'hover',bgdot:'S',shdot:'M',size:'M'};
const DEFS={contact:{on:1,shape:'sparkle',dots:'halftone',colour:'orange',motion:'calm',layout:'full',effect:'hover'},hero:{on:1},statement:{on:1}};
const DEFPAGE={index:{statement:1,contact:1},'x-brand':{statement:0,contact:1},'x-global':{statement:0,contact:1},'x-consulting':{statement:0,contact:1},team:{hero:1,contact:0}};
const LOCK=!!window.XM_LOCK;let S;if(!LOCK){try{S=JSON.parse(localStorage.getItem('xm-picks3'))}catch(e){}}S=S||JSON.parse(JSON.stringify(window.XM_PRESET||{}));
function cfg(page,id){S[page]=S[page]||{};let c=S[page][id];if(!c||typeof c!=='object'){c=Object.assign({},BASE,DEFS[id]||{});c.on=(DEFPAGE[page]||{})[id]?1:0;S[page][id]=c;}for(const k in BASE)if(c[k]===undefined)c[k]=(DEFS[id]||{})[k]??BASE[k];return c;}
function save(){if(LOCK)return;try{localStorage.setItem('xm-picks3',JSON.stringify(S))}catch(e){}}
let SEL=0;
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- shapes ---------- */
const stPath=new Path2D('M 1.0 112 L 99.0 -12'),scPath=new Path2D('M -13.1 5.4 L 1.5 9.0 C 55.4 20.4, 44.6 79.6, 98.5 91.0 L 113.1 94.6');
function star(g,x,y,r){const a=.16,b=.34;g.moveTo(x,y-r);g.bezierCurveTo(x+r*a,y-r*b,x+r*b,y-r*a,x+r,y);g.bezierCurveTo(x+r*b,y+r*a,x+r*a,y+r*b,x,y+r);g.bezierCurveTo(x-r*a,y+r*b,x-r*b,y+r*a,x-r,y);g.bezierCurveTo(x-r*b,y-r*a,x-r*a,y-r*b,x,y-r);g.closePath();}
function drawSparkle(g,x,y,S){g.fillStyle='#fff';g.beginPath();star(g,x+S*.62,y+S*.62,S*.37);star(g,x+S*.24,y+S*.34,S*.18);star(g,x+S*.5,y+S*.1,S*.1);g.fill();}
function drawX(g,x,y,S){const xw=S*.86,xh=xw*.6875/.894*1.3,ox=x+(S-xw)/2,oy=y+(S-xh)/2;g.save();g.translate(ox,oy);g.beginPath();g.rect(0,0,xw,xh);g.clip();g.scale(xw/100,xh/100);g.lineWidth=18;g.strokeStyle='#fff';g.lineCap='butt';g.stroke(stPath);g.stroke(scPath);g.restore();}
function mask(W,H,draw){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');draw(g);const d=g.getImageData(0,0,W,H).data;const a=new Float32Array(W*H);for(let i=0;i<W*H;i++)a[i]=d[i*4+3]/255;return a;}
function blur(a,W,H,r){const t=new Float32Array(W*H),o=new Float32Array(W*H);for(let y=0;y<H;y++){let s=0;for(let x=-r;x<=r;x++)s+=a[y*W+Math.min(W-1,Math.max(0,x))];for(let x=0;x<W;x++){t[y*W+x]=s/(2*r+1);s+=a[y*W+Math.min(W-1,x+r+1)]-a[y*W+Math.max(0,x-r)];}}
 for(let x=0;x<W;x++){let s=0;for(let y=-r;y<=r;y++)s+=t[Math.min(H-1,Math.max(0,y))*W+x];for(let y=0;y<H;y++){o[y*W+x]=s/(2*r+1);s+=t[Math.min(H-1,y+r+1)*W+x]-t[Math.max(0,y-r)*W+x];}}return o;}
/* returns [[x,y,r],...] */
function sample(m,W,H,style,unit){
  const P=[];
  if(style==='fine'){const sp=7;for(let y=sp/2;y<H;y+=sp)for(let x=sp/2;x<W;x+=sp)if(m[(y|0)*W+(x|0)]>.5)P.push([x,y,1.2]);}
  else if(style==='bold'){const sp=Math.max(12,unit*.045);for(let y=sp/2;y<H;y+=sp)for(let x=sp/2;x<W;x+=sp)if(m[(y|0)*W+(x|0)]>.5)P.push([x,y,sp*.2]);}
  else if(style==='halftone'){const sp=Math.max(10,unit*.034),b=blur(m,W,H,Math.round(sp*1.1));for(let y=sp/2;y<H;y+=sp)for(let x=sp/2;x<W;x+=sp){const v=b[(y|0)*W+(x|0)];if(v>.06)P.push([x,y,Math.max(.6,sp*.46*Math.sqrt(v))]);}}
  else{ /* outline */ const sp=6,e=Math.max(2,Math.round(unit*.012)),pts=[];for(let y=e;y<H-e;y+=2)for(let x=e;x<W-e;x+=2){const i=y*W+x;if(m[i]>.5&&(m[i-e]<.5||m[i+e]<.5||m[i-e*W]<.5||m[i+e*W]<.5))pts.push([x,y]);}
    const used=new Uint8Array(Math.ceil(W/sp)*Math.ceil(H/sp));for(const p of pts){const k=Math.floor(p[1]/sp)*Math.ceil(W/sp)+Math.floor(p[0]/sp);if(!used[k]){used[k]=1;P.push([p[0],p[1],1.5]);}}}
  return P;}
function byAngle(P){let cx=0,cy=0;P.forEach(p=>{cx+=p[0];cy+=p[1]});cx/=P.length;cy/=P.length;return P.map(p=>[p[0],p[1],p[2],Math.atan2(p[1]-cy,p[0]-cx)]).sort((a,b)=>a[3]-b[3]);}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* ---------- layer ---------- */
const layer=document.createElement('div');layer.id='xm-layer';document.body.appendChild(layer);
let mouse={x:-1e4,y:-1e4};addEventListener('pointermove',e=>{mouse.x=e.pageX;mouse.y=e.pageY});document.addEventListener('pointerleave',()=>{mouse.x=mouse.y=-1e4});const tch=e=>{const t=e.touches[0];if(t){mouse.x=t.pageX;mouse.y=t.pageY}};addEventListener('touchstart',tch,{passive:true});addEventListener('touchmove',tch,{passive:true});addEventListener('touchend',()=>setTimeout(()=>{mouse.x=mouse.y=-1e4},600),{passive:true});
const pieces=SLOTS.map(s=>({slot:s,c:null,g:null,key:'',seen:false,t0:0}));
function cols(sec){const grid=sec.querySelector('.v3-grid');if(!grid)return null;const r=grid.getBoundingClientRect(),gap=24,cw=(r.width-11*gap)/12;return {r,gap,cw};}
function headBlock(sec){const h=sec.querySelector('h1,h2');if(!h)return [];const out=[h];let n=h.nextElementSibling;while(n&&out.length<4){if(/^(P|DIV)$/.test(n.tagName)&&n.textContent.trim().length>20&&!n.querySelector('a,img,svg,canvas')){out.push(n);break;}if(n.tagName!=='DIV'||n.children.length>0&&n.querySelector('a,img,svg')) break;n=n.nextElementSibling;}return out;}
function zone(sec,kind){const C=cols(sec);if(!C)return null;const {r,gap,cw}=C,x=r.left+8*(cw+gap)+scrollX,w=r.right+scrollX-x;
  let top=r.top,bot=r.bottom;if(kind!=='contact'){const hb=headBlock(sec);if(hb.length){top=Math.min(...hb.map(e=>e.getBoundingClientRect().top));bot=Math.max(...hb.map(e=>e.getBoundingClientRect().bottom));}}
  const bh=bot-top,h=kind==='contact'?Math.max(Math.min(bh+48,w*1.05),w*.9):Math.max(Math.min(bh+80,w*1.05),w*.75);let y=top+scrollY+(bh-h)/2;const st=sec.getBoundingClientRect().top+scrollY+(sec.id==='top'?96:24);if(y<st)y=st;return {x,y,w,h};}
function narrow(sec,kind,on){sec.querySelectorAll('.xm-narrow,.xm-nt').forEach(e=>{e.classList.remove('xm-narrow','xm-nt');e.style.maxWidth=''});if(!on)return;
  if(kind==='contact'){const t=sec.querySelector('.v3-grid > div:nth-child(2)');if(t)t.classList.add('xm-narrow');return;}
  if(kind==='hero')return;const C=cols(sec);if(!C)return;const mw=(C.cw+C.gap)*5-C.gap;headBlock(sec).forEach(e=>{e.classList.add('xm-nt');e.style.maxWidth=mw+'px'});}
function hex(h){const n=parseInt(h.slice(1),16);return [(n>>16)&255,(n>>8)&255,n&255].join();}
function drop(p){if(p.c){p.c.remove();p.c=null;}p.key='';if(p.sec)p.sec.classList.remove('xm-full');}
function build(p){const sec=p.slot.find();if(!sec)return;sec.classList.add('xm-sec');if(p.c&&(!p.c.isConnected||p.sec!==sec))p.key='';p.sec=sec;const C=cfg(PAGE,p.slot.id);
  const MOB=innerWidth<900,on=!!C.on,full=C.layout==='full';
  narrow(sec,p.slot.id,on&&!full&&!MOB);
  if(!on){drop(p);return;}
  const bg=getComputedStyle(sec).backgroundColor,onOrange=/241, 80, 37/.test(bg);
  let z,inSec=full;const sr=sec.getBoundingClientRect();if(full){z={x:sr.left+scrollX,y:sr.top+scrollY,w:sr.width,h:sr.height};}
  else if(MOB){inSec=true;const h0=sec.querySelector('h1,h2'),hr=h0?h0.getBoundingClientRect():sr,w=Math.round(Math.min(sr.width*.46,240)*({S:.8,M:1,L:1.15}[C.size]));z={x:sr.left+scrollX+sr.width-w-6,y:Math.max(sr.top+scrollY+8,hr.top+scrollY-w*.55),w,h:w};z.rx=sr.width-w-6;z.ry=z.y-(sr.top+scrollY);}
  else z=zone(sec,p.slot.id);if(!z)return;
  const key=[MOB,z.x|0,z.y|0,z.w|0,z.h|0,C.shape,C.dots,C.colour,C.layout,C.effect,C.bgdot,C.shdot,C.size,onOrange].join();if(key===p.key)return;
  drop(p);p.key=key;p.c=document.createElement('canvas');p.g=p.c.getContext('2d');
  const DPR=Math.min(devicePixelRatio||1,2),W=Math.round(z.w),H=Math.round(z.h);
  if(inSec){sec.classList.add('xm-full');Object.assign(p.c.style,{position:'absolute',left:(full?0:z.rx)+'px',top:(full?0:z.ry)+'px',width:W+'px',height:H+'px',zIndex:'0',pointerEvents:'none'});sec.insertBefore(p.c,sec.firstChild);}
  else{Object.assign(p.c.style,{left:z.x+'px',top:z.y+'px',width:W+'px',height:H+'px'});layer.appendChild(p.c);}
  p.c.width=W*DPR;p.c.height=H*DPR;p.g.setTransform(DPR,0,0,DPR,0,0);
  Object.assign(p,{W,H,z,onOrange,full,C});p.col=onOrange?'11,15,19':hex(C.colour==='page'?PILLAR:'#F15025');p.seen=false;
  if(full)buildFull(p);else buildSide(p);}
const SZ={S:.72,M:1,L:1.16},DM={S:.75,M:1,L:1.45},RR={S:1,M:1.5,L:2.3};
function buildSide(p){const {W,H,C}=p,U=Math.min(W,H)*.84*SZ[C.size],bx=(W-U)/2,by=(H-U)/2;
  const A=byAngle(sample(mask(W,H,g=>drawSparkle(g,bx,by,U)),W,H,C.dots,U)),B=byAngle(sample(mask(W,H,g=>drawX(g,bx,by,U)),W,H,C.dots,U));
  const src=C.shape==='x'?B:A,dst=C.shape==='morph'?B:src,N=Math.max(src.length,dst.length);p.dots=[];
  for(let i=0;i<N;i++){const a=src[Math.floor(i*src.length/N)],b=dst[Math.floor(i*dst.length/N)],ang=Math.random()*6.283,rr=U*(.35+Math.random()*.5);
    const sx=W/2+Math.cos(ang)*rr,sy=H/2+Math.sin(ang)*rr;p.dots.push({ax:a[0],ay:a[1],ar:a[2],bx:b[0],by:b[1],br:b[2],sx,sy,d:Math.random()*.4,ph:Math.random()*6.283,x:sx,y:sy,vx:0,vy:0,dis:0,kk:.6+Math.random()*.8,w:.35+Math.random()*1.25,fd:Math.pow(Math.random(),2.2)*1.8,fd2:Math.random()*.6,rr:a[2]});}p.fl={ph:'gather',pt:0,dur:3.6,tg:0};}
/* full background: dots across the whole section; effects from the motion study */
function buildFull(p){const {W,H,C}=p,rb=RR[C.bgdot],rs=RR[C.shdot],sp=Math.round(Math.max(11,4.6*Math.max(rb,rs)+5)),MB=W<900,U=(MB?Math.min(H*.62,W*.8):Math.min(H*.98,W*.42))*SZ[C.size],bx0=W-U*(MB?{S:1.08,M:.98,L:.88}[C.size]:{S:1.25,M:1.08,L:.92}[C.size]),by0=H*.5-U/2;let bx=bx0,by=by0;if(MB){const h0=p.sec&&p.sec.querySelector('h1,h2');if(h0){by=h0.getBoundingClientRect().top-p.sec.getBoundingClientRect().top-U*.12;}}
  const mA=mask(W,H,g=>drawSparkle(g,bx,by,U)),mB=mask(W,H,g=>drawX(g,bx,by,U));Object.assign(p,{sp,rb,rs,mA,mB});p.dots=[];
  if(C.effect==='motion'){const n=Math.round(W*H/150*(1.3/((rb+rs)/2))**.6);for(let k=0;k<2;k++)for(let i=0;i<n;i++)p.dots.push({x:Math.random()*W,y:Math.random()*H,layer:k});return;}
  let vA=mA,vB=mB;if(C.effect==='halftone'){vA=blur(mA,W,H,Math.round(sp*1.6));vB=blur(mB,W,H,Math.round(sp*1.6));}
  for(let y=sp/2;y<H;y+=sp)for(let x=sp/2;x<W;x+=sp){const i=(y|0)*W+(x|0);p.dots.push({x,y,a:vA[i],b:vB[i],d:Math.random()*.35+(x/W)*.5,h:0,ph:Math.random()*6.283});}}
function drawFull(p,t,asm,mx,my){const {g,W,H,C,sp,rb,rs}=p,calm=C.motion==='calm',dk=p.onOrange;
  const bgc=dk?'11,15,19':'138,148,156',shc=p.col;
  if(C.effect==='motion'){const sh=k=>{return k<.5?p.mA:p.mB};const kk=C.shape==='morph'?morphK(C,t,0,calm):(C.shape==='x'?1:0);const m=kk<.5?p.mA:p.mB,sc=calm?.7:1.2;
    for(const d of p.dots){const vx=(d.layer?26:-18)*sc,vy=(d.layer?-32:10)*sc;let x,y;if(FLOW&&!REDUCED){const c1=Math.cos(d.x*.0061+t*.21),c2=Math.cos(d.y*.0073-t*.17),c3=Math.cos((d.x+d.y)*.0037+t*.13),fm=1500*sc;d.x+=(vx+(.0073*c2+.0037*c3)*fm)*DTG;d.y+=(vy-(.0061*c1+.0037*c3)*fm)*DTG;d.x=((d.x%W)+W)%W;d.y=((d.y%H)+H)%H;x=d.x;y=d.y;}else{x=(d.x+vx*t)%W;y=(d.y+vy*t)%H;if(x<0)x+=W;if(y<0)y+=H;}
      const inside=m[(y|0)*W+(x|0)]>.5;if(inside!==!!d.layer)continue;const dm=Math.hypot(x-mx,y-my),near=Math.max(0,1-dm/170);const al=(dk?.42:.5)+near*.3;g.fillStyle=`rgba(${p.col},${Math.min(.95,al*asm)})`;g.beginPath();g.arc(x,y,rb*1.15,0,6.283);g.fill();}
    return;}
  const R=calm?190:260;
  for(const d of p.dots){const k=C.shape==='morph'?morphK(C,t,d.d*.6,calm):(C.shape==='x'?1:0);let v=d.a+(d.b-d.a)*k;const e=ease(Math.min(1,Math.max(0,asm*1.6-d.d)));v*=e;
    const dm=Math.hypot(d.x-mx,d.y-my),near=dm<R?1-dm/R:0;
    if(C.effect==='halftone'){const wave=REDUCED?0:(Math.sin(t*(calm?.55:1)-(d.x+d.y*.6)*.006)*.5+.5);const r=rb*.8+v*(sp*.45*(rs/1.5))+near*near*(calm?1.4:2.4);
      const al=(dk?.12:.1)+v*(dk?.32:.5)+wave*.05+near*near*.2;g.fillStyle=`rgba(${v>.15?shc:bgc},${Math.min(.95,al)})`;g.beginPath();g.arc(d.x,d.y,Math.min(r,sp*.5),0,6.283);g.fill();continue;}
    /* lights up on hover */
    const inn=v>.5,auto=REDUCED?.5:(Math.sin(t*(calm?.8:1.3)-d.x*.004)*.5+.5)*.4,tg=inn?Math.max(near,auto):0;d.h+=(tg-d.h)*.12;
    const lift=inn?d.h*(calm?3:5):0,r=inn?rs*(1+d.h*.55):rb;
    const al=inn?(dk?.42+d.h*.5:.45+d.h*.5):(dk?.17:.22)+near*(dk?.1:.16);
    g.fillStyle=`rgba(${inn?shc:bgc},${al*(inn?1:Math.max(.3,e))})`;g.beginPath();g.arc(d.x,d.y-lift,r,0,6.283);g.fill();}}
const T0=performance.now();
function morphK(C,t,d,calm){if(C.shape!=='morph'||REDUCED)return C.shape==='x'?1:0;const cyc=calm?14:9,c=t%cyc,a=cyc*.42,tr=cyc*.12;
  if(c<a)return 0;if(c<a+tr+.4)return ease(Math.min(1,Math.max(0,(c-a-d)/tr)));if(c<cyc-tr-.4)return 1;return 1-ease(Math.min(1,Math.max(0,(c-(cyc-tr-.4)-d)/tr)));}
const FLOW=!!window.XM_FLOW,cl=v=>Math.min(1,Math.max(0,v));let LAST=0,DTG=0;
function frame(){const now=performance.now(),t=(now-T0)/1000;DTG=REDUCED?0:Math.min(.033,LAST?(now-LAST)/1000:.016);LAST=now;
  for(const p of pieces){if(!p.c)continue;const g=p.g,W=p.W,H=p.H,C=p.C,calm=C.motion==='calm';
    const vis=p.z.y<scrollY+innerHeight&&p.z.y+H>scrollY;if(!vis)continue;
    if(!p.seen&&p.z.y<scrollY+innerHeight*.75){p.seen=true;p.t0=now;}
    const asm=REDUCED?1:p.seen?Math.min(1,(now-p.t0)/(p.full?2400:1800)):0;
    const mx=mouse.x-p.z.x,my=mouse.y-p.z.y;g.clearRect(0,0,W,H);
    if(p.full){drawFull(p,t,asm,mx,my);continue;}
    if(FLOW&&!REDUCED){const F=p.fl,dt=p.seen?DTG:0;if(dt){F.pt+=dt;if(F.pt>F.dur){F.pt=0;if(F.ph==='hold'){if(C.shape==='morph'){F.ph='loose';F.dur=1.5+Math.random()*.6;}else F.dur=1e9;}else if(F.ph==='loose'){F.ph='gather';F.dur=3.6;F.tg=1-F.tg;}else{F.ph='hold';F.dur=(calm?3.8:2.6)+Math.random()*2;}}}
      const damp=Math.exp(-6*dt),cd=Math.exp(-1.1*dt),appear=p.seen?cl((now-p.t0)/700):0,R=calm?90:130;
      for(const d of p.dots){let q=1;if(F.ph==='loose')q=1-.97*ease(cl((F.pt-d.fd2)/.9));else if(F.ph==='gather')q=.03+.97*ease(cl((F.pt-d.fd)/1.3));
        if(dt){d.dis*=cd;const dx=d.x-mx,dy=d.y-my,dm=Math.hypot(dx,dy);if(dm<130&&dm>.01){const f=1-dm/130;d.vx+=dx/dm*f*900*dt;d.vy+=dy/dm*f*900*dt;if(f>d.dis)d.dis=f;}
          const tx=F.tg?d.bx:d.ax,ty=F.tg?d.by:d.ay,k=20*d.kk*q*(1-.85*d.dis),a=(Math.sin(d.x*.0061+t*.21)+Math.sin(d.y*.0073-t*.17)+Math.sin((d.x+d.y)*.0037+t*.13))*1.7,fl=(1-q)*210*d.w*(calm?1:1.25)+14;
          d.vx+=((tx-d.x)*k+Math.cos(a)*fl)*dt;d.vy+=((ty-d.y)*k+Math.sin(a)*fl)*dt;d.vx*=damp;d.vy*=damp;d.x+=d.vx*dt;d.y+=d.vy*dt;d.rr+=((F.tg?d.br:d.ar)-d.rr)*cl(dt*2.5);}
        const dm2=Math.hypot(d.x-mx,d.y-my),near=dm2<R?1-dm2/R:0,wave=Math.sin(t*(calm?.7:1.2)-(d.ax+d.ay)*.01)*.5+.5;
        const al=(p.onOrange?.28+.22*wave+.45*near:.55+.3*wave+.15*near)*appear;if(al<=0)continue;
        g.fillStyle=`rgba(${p.col},${al})`;g.beginPath();g.arc(d.x,d.y,d.rr*DM[C.shdot]*(1+near*.35),0,6.283);g.fill();}
      continue;}
    for(const d of p.dots){const k=C.shape==='morph'?morphK(C,t,d.d,calm):0;
      let x=d.ax+(d.bx-d.ax)*k,y=d.ay+(d.by-d.ay)*k,r=d.ar+(d.br-d.ar)*k;const mid=Math.sin(Math.PI*k);
      const amp=REDUCED?0:(calm?.6:1.4)+mid*8;x+=Math.sin(d.ph+t*.9)*amp;y+=Math.cos(d.ph*1.7+t*.7)*amp;
      const e=ease(Math.min(1,Math.max(0,asm*1.4-d.d)));x=d.sx+(x-d.sx)*e;y=d.sy+(y-d.sy)*e;
      const dx=x-mx,dy=y-my,dm=Math.hypot(dx,dy)||1,R=calm?90:130;let near=0;if(dm<R){near=1-dm/R;const f=near*(calm?10:18);x+=dx/dm*f;y+=dy/dm*f;}
      const wave=REDUCED?0:(Math.sin(t*(calm?.7:1.2)-(d.ax+d.ay)*.01)*.5+.5);
      let al=p.onOrange?.28+.22*wave+.45*near:.55+.3*wave+.15*near;al*=e;
      g.fillStyle=`rgba(${p.col},${al})`;g.beginPath();g.arc(x,y,r*DM[C.shdot]*(1+near*.35),0,6.283);g.fill();}}
  requestAnimationFrame(frame);}
function layout(){pieces.forEach(build)}

/* ---------- panel ---------- */
const P=document.createElement('div');P.id='xm-panel';
const seg=(k,opts)=>`<div class="xm-seg" data-k="${k}">${opts.map(([v,l])=>`<button type="button" data-v="${v}">${l}</button>`).join('')}</div>`;
P.innerHTML=`<div class="xm-hd"><b>Motion options</b><span id="xm-tg">preview only · hide</span></div><div class="xm-bd">
<div><label class="xm-l">Section on this page</label><div class="xm-seg xm-tabs">${SLOTS.map((s,i)=>`<button type="button" data-i="${i}">${s.name}</button>`).join('')}</div></div>
<div><label class="xm-l">Animation here</label>${seg('on',[['1','On'],['0','Off']])}</div>
<div class="xm-opts">
<div><label class="xm-l">Layout</label>${seg('layout',[['side','Beside the text'],['full','Full background']])}</div>
<div><label class="xm-l">Shape</label>${seg('shape',[['sparkle','AI sparkle'],['x','Logo X'],['morph','Sparkle to X']])}</div>
<div class="xm-full-only"><label class="xm-l">Effect</label>${seg('effect',[['hover','Lights up on hover'],['motion','Revealed by motion'],['halftone','Halftone']])}</div>
<div class="xm-side-only"><label class="xm-l">Dot style</label>${seg('dots',[['halftone','Halftone'],['outline','Outline'],['bold','Bold dots'],['fine','Fine dots']])}</div>
<div><label class="xm-l">Shape size</label>${seg('size',[['S','Small'],['M','Medium'],['L','Large']])}</div>
<div class="xm-full-only"><label class="xm-l">Background dot size</label>${seg('bgdot',[['S','Small'],['M','Medium'],['L','Large']])}</div>
<div><label class="xm-l">Shape dot size</label>${seg('shdot',[['S','Small'],['M','Medium'],['L','Large']])}</div>
<div class="xm-colrow"><label class="xm-l">Colour</label>${seg('colour',[['orange','xInsight orange'],['page','Page colour']])}</div>
<div><label class="xm-l">Movement</label>${seg('motion',[['calm','Calm'],['lively','Lively']])}</div>
</div>
<div class="xm-note">Each section keeps its own settings. Move your mouse over the dots to play with them.</div>
<button type="button" class="xm-go" id="xm-copy">Copy my choices</button><textarea id="xm-out" readonly></textarea></div>`;
if(!LOCK)document.body.appendChild(P);
function paint(){const tg=P.querySelector('#xm-tg');if(tg)tg.textContent=P.classList.contains('xm-min')?'show':'preview only · hide';
  const C=cfg(PAGE,SLOTS[SEL].id);P.querySelectorAll('.xm-tabs button').forEach(b=>b.classList.toggle('on',+b.dataset.i===SEL));
  P.querySelectorAll('.xm-seg[data-k]').forEach(s=>s.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(C[s.dataset.k])===b.dataset.v)));
  P.querySelector('.xm-opts').style.display=C.on?'grid':'none';P.querySelector('.xm-opts').style.gap='12px';
  const onOr=SLOTS[SEL].id==='contact';P.querySelector('.xm-colrow').style.display=onOr?'none':'block';P.querySelectorAll('.xm-full-only').forEach(e=>e.style.display=C.layout==='full'?'block':'none');P.querySelectorAll('.xm-side-only').forEach(e=>e.style.display=C.layout==='full'?'none':'block');}
P.addEventListener('click',e=>{const tab=e.target.closest('.xm-tabs button');if(tab){SEL=+tab.dataset.i;paint();const sec=SLOTS[SEL].find();if(sec)scrollTo({top:sec.getBoundingClientRect().top+scrollY-40,behavior:'smooth'});return;}
  const b=e.target.closest('.xm-seg[data-k] button');if(b){const C=cfg(PAGE,SLOTS[SEL].id),k=b.parentNode.dataset.k;C[k]=k==='on'?+b.dataset.v:b.dataset.v;save();paint();const pc=pieces[SEL];pc.key='';build(pc);pc.seen=false;return;}
  if(e.target.closest('.xm-hd')){P.classList.toggle('xm-min');try{localStorage.setItem('xm-min',P.classList.contains('xm-min')?1:0)}catch(_){}paint();}
  if(e.target.id==='xm-copy'){const L={sparkle:'AI sparkle',x:'Logo X',morph:'Sparkle to X',halftone:'halftone',outline:'outline',bold:'bold dots',fine:'fine dots',orange:'orange',page:'page colour',calm:'calm',lively:'lively',side:'beside the text',full:'full background',hover:'lights up on hover',motion:'revealed by motion'};const SZN={S:'small',M:'medium',L:'large'};
    const names={index:['Home',{statement:'value statement',contact:'contact'}],'x-brand':['xBrand',{statement:'who we help',contact:'contact'}],'x-global':['xGlobal',{statement:'global reach',contact:'contact'}],'x-consulting':['xConsulting',{statement:'how we do it',contact:'contact'}],team:['Team',{hero:'header',contact:'contact'}]};
    const lines=[];for(const pg in names){const [nm,sl]=names[pg];for(const id in sl){const c=cfg(pg,id);lines.push(`${nm} ${sl[id]}: `+(c.on?[L[c.shape],L[c.layout],c.layout==='full'?(c.effect==='halftone'?'halftone':L[c.effect]):L[c.dots],'shape '+SZN[c.size],c.layout==='full'?'background dots '+SZN[c.bgdot]:null,'shape dots '+SZN[c.shdot],id==='contact'?null:L[c.colour],L[c.motion]].filter(Boolean).join(', '):'off'));}}
    const txt='motion picks\n'+lines.join('\n');
    const o=P.querySelector('#xm-out');o.value=txt;o.style.display='block';o.select();
    const bt=P.querySelector('#xm-copy');(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>{bt.textContent='Copied. Paste it in WhatsApp'}).catch(()=>{try{document.execCommand('copy');bt.textContent='Copied. Paste it in WhatsApp'}catch(_){bt.textContent='Select the text below and copy'}});}});
try{if(localStorage.getItem('xm-min')==='1')P.classList.add('xm-min')}catch(_){}
paint();
function start(){if(!document.getElementById('contact'))return setTimeout(start,100);layout();requestAnimationFrame(frame);setInterval(layout,600);addEventListener('resize',layout);}
start();
})();
