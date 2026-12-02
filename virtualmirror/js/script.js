const cv=document.getElementById('c'),c=cv.getContext('2d'),W=480,H=270,WW=600,WH=440,X0=20,Y0=20,X1=580,Y1=420,PI=Math.PI,rnd=Math.random;
cv.width=W;cv.height=H;
const K={},J={};
const kd=k=>{if(!K[k])J[k]=1;K[k]=1},ku=k=>{K[k]=0};
addEventListener('keydown',e=>{if(e.code=='Tab'||e.code.startsWith('Arrow')||e.code=='Space')e.preventDefault();if(e.code=='Escape')pause();kd(e.code)});
addEventListener('keyup',e=>ku(e.code));
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();kd(k)};['pointerup','pointercancel','pointerleave'].forEach(t=>b['on'+t]=()=>ku(k))});
let stk=null,drag=null;
const cp=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
cv.onpointerdown=e=>{if(paused)return;const[x,y]=cp(e);if(e.pointerType!='mouse'&&x<W*.5)stk={id:e.pointerId,ox:x,oy:y,x,y};else drag={id:e.pointerId,x:e.clientX};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(stk&&e.pointerId==stk.id){const q=cp(e);stk.x=q[0];stk.y=q[1]}else if(drag&&e.pointerId==drag.id){if(mode==3)cam.yaw+=(e.clientX-drag.x)*.008;drag.x=e.clientX}};
cv.onpointerup=cv.onpointercancel=e=>{if(stk&&e.pointerId==stk.id)stk=null;if(drag&&e.pointerId==drag.id)drag=null};
const ov=document.getElementById('ov'),ot=document.getElementById('ot'),od=document.getElementById('od'),go=document.getElementById('go'),pauseButton=document.getElementById('z');
function show(t,d,b){ot.textContent=t;od.innerHTML=d;go.textContent=b;ov.style.display='flex'}
const HELP='Déplacement : ZQSD / WASD ou stick tactile (moitié gauche)<br><b>Section 2D</b> : flèches = frapper dans 4 directions · J = frapper<br><b>Section 3D</b> : ←/→ ou glisser = caméra libre · L (maintenir) = verrouiller un ennemi<br>Espace = saut · Maj = roulade (4 dir. en 2D, 360° en 3D) · K = parade (au bon moment = riposte, balles renvoyées)<br>E = nova magique (40 énergie) · R = traverser le miroir (2D ⇄ 3D) · Échap = pause<br>Élimine tous les ennemis, puis entre dans le miroir.';
function pause(){if(over)return;paused=true;show('PAUSE',HELP,'▶ REPRENDRE')}
pauseButton.onclick=pause;
go.onclick=()=>{if(over)reset();paused=false;ov.style.display='none'};
const nrm=a=>Math.atan2(Math.sin(a),Math.cos(a)),snap=a=>nrm(Math.round(a/(PI/2))*PI/2),lA=(a,b,k)=>nrm(a+nrm(b-a)*Math.min(1,k));
let mode=2,room=1,paused=true,over=false,P,E=[],PR=[],CO=[],TX=[],FX=[],TR=[],portal=false,gold=0,lock=null,banner=0,flash=0,shk=0,tm=0,trailTimer=0;
const cam={x:0,y:0,yaw:-PI/2,cx:0,cy:0,z:60};
const O=[[150,220],[450,220],[300,300]];
const WL=[];for(let i=X0-16;i<X1+16;i+=40){const e=Math.min(i+40,X1+16);WL.push([i,Y0-16,e,Y0],[i,Y1,e,Y1+16])}
for(let j=Y0;j<Y1;j+=40){const e=Math.min(j+40,Y1);WL.push([X0-16,j,X0,e],[X1,j,X1+16,e])}
function reset(){P={x:300,y:380,z:0,vz:0,hp:6,ar:5,en:100,fa:-PI/2,at:0,acd:0,sw:1,cmb:0,cmt:0,roll:0,rdx:0,rdy:-1,pT:-1,pcd:0,inv:0,ht:0,fl:0};room=1;mode=2;gold=0;over=false;lock=null;spawn();banner=2.2}
function spawn(){E=[];PR=[];CO=[];TR=[];trailTimer=0;portal=false;P.x=300;P.y=380;const n=Math.min(8,2+room);
 for(let i=0;i<n;i++){const r=rnd(),k=r<.5?1:(r<.85||room<2)?2:3,hp=k==1?8:k==2?6:20;E.push({x:60+rnd()*480,y:50+rnd()*170,z:0,k,hp,m:hp,st:0,t:0,stun:0,fl:0,kx:0,ky:0,cd:1+rnd()*1.5,dr:rnd()<.5?1:-1,fc:1})}}
function setMode(m){mode=m;flash=1;banner=2.2;if(m==3)cam.yaw=P.fa;else P.fa=snap(P.fa)}
function col(e,r){e.x=Math.max(X0+r,Math.min(X1-r,e.x));e.y=Math.max(Y0+r,Math.min(Y1-r,e.y));for(const o of O){const nx=Math.max(o[0]-13,Math.min(o[0]+13,e.x)),ny=Math.max(o[1]-13,Math.min(o[1]+13,e.y));let dx=e.x-nx,dy=e.y-ny,d=Math.hypot(dx,dy);if(d<r){if(d<.01){dx=0;dy=-1;d=1}e.x=nx+dx/d*r;e.y=ny+dy/d*r}}}
function pr(x,y,z){if(mode==2)return[x-cam.x,y-cam.y-z,1,y];
 const a=cam.yaw,ca=Math.cos(a),sa=Math.sin(a),dx=x-cam.cx,dy=y-cam.cy,d=dx*ca+dy*sa;if(d<6)return null;const f=200/d;return[W/2+(-dx*sa+dy*ca)*f,H*.33+(cam.z-z)*f,f,d]}
const dd=p=>mode==2?p[3]:-p[3];
function hit(e,dm,nx,ny,big){e.hp-=dm;e.fl=.12;e.kx=nx*(big?260:140);e.ky=ny*(big?260:140);e.stun=big?.5:.2;P.en=Math.min(100,P.en+4);TX.push({x:e.x,y:e.y,z:26,t:.7,s:Math.round(dm),c:big?'#ffd23a':'#fff'});if(big)shk=.5;
 if(e.hp<=0){E=E.filter(q=>q!=e);for(let i=0;i<1+e.k;i++)CO.push({x:e.x,y:e.y,vx:(rnd()-.5)*140,vy:(rnd()-.5)*140})}}
function atk(){P.acd=.34;P.at=.18;P.sw=-P.sw;P.cmb=P.cmt>0?P.cmb+1:0;P.cmt=.9;const big=P.cmb%3==2,dm=(big?6:3)*(P.z>6?1.5:1);
 for(const e of E){const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1;if(d<(big?50:40)&&(Math.abs(nrm(Math.atan2(dy,dx)-P.fa))<1.2||d<14))hit(e,dm,dx/d,dy/d,big)}
 for(const p of PR)if(p.o==0&&Math.hypot(p.x-P.x,p.y-P.y)<44){p.o=1;p.vx=Math.cos(P.fa)*170;p.vy=Math.sin(P.fa)*170}}
function nova(){P.en-=40;FX.push({x:P.x,y:P.y,r:6,t:.5,n:1,c:'#7fd4ff'});shk=1;for(const e of E.slice()){const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1;if(d<100)hit(e,6,dx/d,dy/d,1)}for(const p of PR)if(p.o==0&&Math.hypot(p.x-P.x,p.y-P.y)<100)p.t=0}
function hurt(d,j){if(P.inv>0||P.roll>0)return 0;if(j&&P.z>10)return 0;
 if(P.pT>=0&&P.pT<.28){P.en=Math.min(100,P.en+12);FX.push({x:P.x,y:P.y,r:4,t:.25,n:0,c:'#fff'});shk=.6;return 2}
 if(P.pT>=0)d>>=1;const a=Math.min(P.ar,d);P.ar-=a;P.hp-=d-a;P.inv=.5;P.ht=0;P.fl=.15;shk=.8;if(d)TX.push({x:P.x,y:P.y,z:30,t:.7,s:'-'+d,c:'#ff5a5a'});return 1}
function nextRoom(){room++;spawn();lock=null;P.fa=-PI/2;P.hp=Math.min(6,P.hp+1);setMode(mode==2?3:2)}
function upd(dt){
 let mx=(K.KeyD?1:0)-(K.KeyA?1:0),my=(K.KeyS?1:0)-(K.KeyW?1:0);
 if(stk){const dx=stk.x-stk.ox,dy=stk.y-stk.oy,q=Math.hypot(dx,dy);if(q>4){const l=Math.min(1,q/28);mx+=dx/q*l;my+=dy/q*l}}
 const h=Math.hypot(mx,my);if(h>1){mx/=h;my/=h}
 const mv=h>.1;let wx=mx,wy=my;
 if(mode==3){const a=cam.yaw,ca=Math.cos(a),sa=Math.sin(a);wx=-my*ca-mx*sa;wy=-my*sa+mx*ca;cam.yaw+=((K.ArrowRight?1:0)-(K.ArrowLeft?1:0))*2.4*dt}
 if(J.KeyR)setMode(mode==2?3:2);
 if(K.KeyL){if(!lock||!E.includes(lock)){lock=null;let b=330;for(const e of E){const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<b){b=d;lock=e}}}}else lock=null;
 if(lock){const a=Math.atan2(lock.y-P.y,lock.x-P.x);P.fa=mode==2?snap(a):a;if(mode==3)cam.yaw=lA(cam.yaw,a,8*dt)}
 else if(mv&&P.roll<=0){const a=Math.atan2(wy,wx);P.fa=mode==2?snap(a):lA(P.fa,a,14*dt)}
 if(J.ShiftLeft&&P.roll<=0&&P.z<=0&&P.pT<0){let dx=Math.cos(P.fa),dy=Math.sin(P.fa);if(mv){if(mode==2){if(Math.abs(wx)>Math.abs(wy)){dx=Math.sign(wx);dy=0}else{dy=Math.sign(wy);dx=0}}else{dx=wx/h;dy=wy/h}}P.rdx=dx;P.rdy=dy;P.roll=.32;P.inv=.4}
 if(J.KeyK&&P.pcd<=0&&P.roll<=0&&P.pT<0)P.pT=0;
 if(P.pT>=0){if(K.KeyK)P.pT+=dt;else{P.pT=-1;P.pcd=.35}}
 P.pcd-=dt;
 if(J.Space&&P.z<=0&&P.roll<=0)P.vz=170;
 if(P.vz||P.z>0){P.z+=P.vz*dt;P.vz-=520*dt;if(P.z<=0){P.z=0;P.vz=0}}
 let ar=null;if(mode==2)for(const[k,a]of[['ArrowRight',0],['ArrowDown',PI/2],['ArrowLeft',PI],['ArrowUp',-PI/2]])if(K[k])ar=a;
 P.acd-=dt;P.at-=dt;P.cmt-=dt;
 if((K.KeyJ||ar!==null)&&P.acd<=0&&P.roll<=0&&P.pT<0){if(ar!==null&&!lock)P.fa=ar;atk()}
 if(J.KeyE&&P.en>=40)nova();
 if(P.roll>0){P.roll-=dt;P.x+=P.rdx*240*dt;P.y+=P.rdy*240*dt}
 else if(mv){let sp=88;if(P.pT>=0)sp*=.35;if(P.at>0)sp*=.6;P.x+=wx*sp*dt;P.y+=wy*sp*dt}
 if(mv||P.roll>0){trailTimer-=dt;if(trailTimer<=0){const dx=P.roll>0?P.rdx:wx,dy=P.roll>0?P.rdy:wy;TR.push({x:P.x-dx*7,y:P.y-dy*7,vx:-dx*8,vy:-dy*8,t:.34,life:.34,r:3+rnd()*2});trailTimer=.07}}else trailTimer=0;
 for(const q of TR){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt}TR=TR.filter(q=>q.t>0);
 col(P,6);P.inv-=dt;P.fl-=dt;P.ht+=dt;if(P.ht>2.5&&P.ar<5){P.ar++;P.ht=1.6}P.en=Math.min(100,P.en+3*dt);
 const dk=Math.pow(.02,dt);
 for(const e of E.slice()){e.fl-=dt;e.x+=e.kx*dt;e.y+=e.ky*dt;e.kx*=dk;e.ky*=dk;
  if(e.stun>0){e.stun-=dt;col(e,7);continue}
  const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;e.fc=Math.cos(Math.atan2(dy,dx))>=0?1:-1;
  if(e.k==2){if(e.st==0){const v=d>150?1:d<95?-1:0;e.x+=(ux*v-uy*e.dr*.5)*42*dt;e.y+=(uy*v+ux*e.dr*.5)*42*dt;e.cd-=dt;if(e.cd<=0&&d<250){e.st=1;e.t=.6}}
   else{e.t-=dt;if(e.t<=0){PR.push({x:e.x,y:e.y,z:10,vx:ux*115,vy:uy*115,o:0,t:4});e.cd=1.8+rnd();e.st=0}}}
  else{const br=e.k==3;
   if(e.st==0){e.x+=ux*(br?36:52)*dt;e.y+=uy*(br?36:52)*dt;if(d<(br?32:25)){e.st=1;e.t=br?.8:.5}}
   else if(e.st==1){e.t-=dt;if(e.t<=0){if(d<(br?46:36)){if(hurt(br?3:2,true)==2){e.stun=1.3}}e.st=2;e.t=.7}}
   else{e.t-=dt;if(e.t<=0)e.st=0}}
  col(e,7)}
 for(const p of PR.slice()){p.x+=p.vx*dt;p.y+=p.vy*dt;p.t-=dt;
  if(p.x<X0||p.x>X1||p.y<Y0||p.y>Y1||O.some(o=>Math.abs(p.x-o[0])<13&&Math.abs(p.y-o[1])<13))p.t=0;
  if(p.o==0&&Math.hypot(p.x-P.x,p.y-P.y)<9&&P.z<16){const r=hurt(1,false);if(r==2){p.o=1;p.vx=Math.cos(P.fa)*170;p.vy=Math.sin(P.fa)*170}else if(r==1)p.t=0}
  else if(p.o==1)for(const e of E.slice())if(Math.hypot(p.x-e.x,p.y-e.y)<11){hit(e,6,Math.sign(p.vx),Math.sign(p.vy),1);p.t=0;break}}
 PR=PR.filter(p=>p.t>0);
 for(const q of CO.slice()){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=dk;q.vy*=dk;col(q,3);if(Math.hypot(q.x-P.x,q.y-P.y)<22){gold++;CO=CO.filter(w=>w!=q)}}
 for(const t of TX)t.t-=dt;TX=TX.filter(t=>t.t>0);
 for(const f of FX){f.t-=dt;f.r+=(f.n?260:120)*dt}FX=FX.filter(f=>f.t>0);
 if(!E.length&&!portal){portal=true;banner=0}
 if(portal&&Math.hypot(P.x-300,P.y-80)<22)nextRoom();
 banner=Math.max(0,banner-dt);flash=Math.max(0,flash-dt*1.4);
 if(P.hp<=0){over=true;show('DÉFAITE','Salle '+room+' · Or : '+gold,'↻ REJOUER')}
 if(mode==2){cam.x=Math.max(0,Math.min(WW-W,P.x-W/2));cam.y=Math.max(0,Math.min(WH-H,P.y-H/2+10))}
 else{const a=cam.yaw;cam.cx=Math.max(X0+6,Math.min(X1-6,P.x-Math.cos(a)*95));cam.cy=Math.max(Y0+6,Math.min(Y1-6,P.y-Math.sin(a)*95));cam.z=62+P.z*.5}}
// ---------- rendu ----------
const T=(s,x,y,col,sz,al)=>{c.font='bold '+sz+'px "Courier New",monospace';c.textAlign=al||'left';c.fillStyle='#000';c.fillText(s,x+1,y+1);c.fillStyle=col;c.fillText(s,x,y)};
function poly(p){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill();c.lineWidth=1;c.strokeStyle=c.fillStyle;c.stroke()}
const rgb=(k,f)=>`rgb(${k[0]*f|0},${k[1]*f|0},${k[2]*f|0})`;
function box(x0,y0,x1,y1,zh,k){const q=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],F=[];
 for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],p=pr(a[0],a[1],0),pp=pr(b[0],b[1],0),u=pr(a[0],a[1],zh),v=pr(b[0],b[1],zh);if(p&&pp&&u&&v)F.push([p[3]+pp[3],i,[p,pp,v,u]])}
 F.sort((m,n)=>n[0]-m[0]);for(const f of F){c.fillStyle=rgb(k,[.7,.55,.8,.6][f[1]]);poly(f[2])}
 const tp=q.map(a=>pr(a[0],a[1],zh));if(tp.every(Boolean)){c.fillStyle=rgb(k,1.15);poly(tp)}}
function floor2(){c.fillStyle='#241c3a';c.fillRect(0,0,W,H);const ox=-cam.x,oy=-cam.y;
 for(let i=X0;i<X1;i+=20)for(let j=Y0;j<Y1;j+=20){c.fillStyle=((i+j)/20&1)?'#2b3f55':'#27394f';c.fillRect(i+ox,j+oy,20,20);if((i*7+j*13)%97==0){c.fillStyle='#1f2f42';c.fillRect(i+ox+5,j+oy+8,8,2)}}
 c.fillStyle='#3b2d5e';c.fillRect(X0-8+ox,Y0-18+oy,576,18);c.fillRect(X0-8+ox,Y0+oy,8,400);c.fillRect(X1+ox,Y0+oy,8,400);c.fillRect(X0-8+ox,Y1+oy,576,8);
 c.fillStyle='#5a4a8a';c.fillRect(X0-8+ox,Y0-3+oy,576,3);for(let i=X0;i<X1;i+=40){c.fillStyle='#2c2248';c.fillRect(i+ox,Y0-18+oy,2,15)}}
function floor3(){const g=c.createLinearGradient(0,0,0,H*.4);g.addColorStop(0,'#0e0a22');g.addColorStop(1,'#2a1c4a');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(let i=X0;i<X1;i+=40)for(let j=Y0;j<Y1;j+=40){const a=pr(i,j,0),b=pr(i+40,j,0),d=pr(i+40,j+40,0),e=pr(i,j+40,0);if(!a||!b||!d||!e)continue;c.fillStyle=((i+j)/40&1)?'#2b3f55':'#27394f';poly([a,b,d,e])}}
function sh(g,r){c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(g[0],g[1],r*g[2],r*g[2]*.4,0,0,7);c.fill()}
function spr(p,k,fl,fc,sc){const s=p[2]*sc,x=p[0],y=p[1];
 const Q=(ox,oy,w,h,cl)=>{c.fillStyle=fl?'#fff':cl;const X=fc>0?ox:-ox-w;c.fillRect(Math.round(x+X*s),Math.round(y+oy*s),Math.ceil(w*s),Math.ceil(h*s))};
 if(k==0){Q(-5,-5,4,5,'#2a2a44');Q(1,-5,4,5,'#2a2a44');Q(-6,-13,12,9,'#4f86e8');Q(-6,-8,12,2,'#27407a');Q(-9,-12,3,6,'#cfd6e6');Q(6,-12,3,6,'#cfd6e6');Q(-6,-21,12,9,'#c9cfdd');Q(-4,-18,9,3,'#1a1a2a');Q(-1,-25,3,5,'#e84a4a')}
 else if(k==1||k==3){const b=k==3;Q(-5,-4,4,4,b?'#6a2a1a':'#2f6a2a');Q(1,-4,4,4,b?'#6a2a1a':'#2f6a2a');Q(-5,-11,10,8,b?'#c4503a':'#58b04a');Q(-6,-19,12,8,b?'#e0644a':'#78e064');Q(-9,-18,3,3,b?'#e0644a':'#78e064');Q(6,-18,3,3,b?'#e0644a':'#78e064');Q(-4,-16,2,2,'#ee2222');Q(2,-16,2,2,'#ee2222');Q(7,-15,3,11,'#8a5a2a')}
 else{Q(-5,-4,4,4,'#222');Q(1,-4,4,4,'#222');Q(-5,-13,10,10,'#8a54c8');Q(-5,-20,10,7,'#f0c8a0');Q(-7,-24,14,4,'#3a2060');Q(-4,-28,8,5,'#3a2060');Q(2,-17,2,2,'#222');Q(5,-11,8,3,'#999');Q(11,-12,2,2,'#ffa030')}}
const fcx=a=>mode==2?(Math.cos(a)>=0?1:-1):(Math.sin(a-cam.yaw)>=0?1:-1);
function swd(a,len,w,al){const p0=pr(P.x,P.y,P.z+10),p1=pr(P.x+Math.cos(a)*len,P.y+Math.sin(a)*len,P.z+10);if(!p0||!p1)return;c.globalAlpha=al;c.strokeStyle='#e9f6ff';c.lineWidth=w*p0[2];c.lineCap='round';c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke();c.globalAlpha=1;c.lineCap='butt'}
function dp(){const g=pr(P.x,P.y,0),p=pr(P.x,P.y,P.z);if(!g||!p)return;sh(g,8);c.globalAlpha=P.roll>0?.55:(P.inv>0&&(tm*20|0)%2?.5:1);
 const fc=fcx(P.fa);spr(p,0,P.fl>0,fc,P.roll>0?.85:1);c.globalAlpha=1;
 if(P.at>0){const q=1-P.at/.18;for(let i=0;i<4;i++)swd(P.fa+P.sw*(-1.1+2.2*q)-P.sw*i*.3,32,3.2-i*.5,1-i*.28)}else swd(P.fa-.7*fc,15,2,.9);
 if(P.pT>=0){const q=pr(P.x+Math.cos(P.fa)*11,P.y+Math.sin(P.fa)*11,P.z+11);if(q){c.fillStyle=P.pT<.28?'#fff':'#7ab8ff';c.beginPath();c.arc(q[0],q[1],8*q[2],0,7);c.fill();c.strokeStyle='#223a7a';c.lineWidth=1.5;c.stroke()}}}
function de(e){const g=pr(e.x,e.y,0);if(!g)return;const sc=e.k==3?1.45:1;sh(g,8*sc);spr(g,e.k==3?3:e.k,e.fl>0||(e.st==1&&(tm*14|0)%2),e.fc,sc);
 if(e.st==1)T('!',g[0],g[1]-28*g[2]*sc,'#ff4',12*Math.min(g[2],2),'center');
 if(e.stun>.3)T('✦',g[0],g[1]-28*g[2]*sc,'#7fd4ff',10*Math.min(g[2],2),'center');
 if(e.hp<e.m){const w=14*g[2]*sc,x=g[0]-w/2,y=g[1]-26*g[2]*sc;c.fillStyle='#000';c.fillRect(x-1,y-1,w+2,4);c.fillStyle='#e0383c';c.fillRect(x,y,w*e.hp/e.m,2)}}
function render(){
 c.save();if(shk>0){c.translate((rnd()-.5)*shk*5,(rnd()-.5)*shk*5);shk=Math.max(0,shk-.04)}
 mode==2?floor2():floor3();
 const it=[];
 if(mode==3)for(const w of WL){const p=pr((w[0]+w[2])/2,(w[1]+w[3])/2,0);if(p)it.push([dd(p),()=>box(w[0],w[1],w[2],w[3],46,[84,66,140])])}
 for(const o of O){const p=pr(o[0],o[1],0);if(p)it.push([dd(p),()=>{if(mode==3)box(o[0]-13,o[1]-13,o[0]+13,o[1]+13,26,[181,128,63]);else{const x=p[0],y=p[1];c.fillStyle='#7a5028';c.fillRect(x-13,y+1,26,12);c.fillStyle='#b5803f';c.fillRect(x-13,y-21,26,22);c.fillStyle='#8a5a2a';c.fillRect(x-1,y-21,2,34);c.fillRect(x-13,y-10,26,2)}}])}
 for(const e of E){const p=pr(e.x,e.y,0);if(p)it.push([dd(p),()=>de(e)])}
 {const p=pr(P.x,P.y,0);if(p)it.push([dd(p),dp])}
 for(const q of CO){const p=pr(q.x,q.y,0);if(p)it.push([dd(p),()=>{const b=pr(q.x,q.y,3+Math.abs(Math.sin(tm*6+q.x))*3);c.fillStyle='#ffd23a';c.fillRect(b[0]-2*b[2],b[1]-2*b[2],4*b[2],4*b[2]);c.fillStyle='#fff6a0';c.fillRect(b[0]-b[2],b[1]-b[2],b[2]*1.5,b[2]*1.5)}])}
 for(const q of TR){const p=pr(q.x,q.y,2);if(p)it.push([dd(p),()=>{c.fillStyle='rgba(190,205,225,'+(q.t/q.life*.2)+')';c.beginPath();c.ellipse(p[0],p[1],q.r*p[2],q.r*.65*p[2],0,0,2*PI);c.fill()}])}
 for(const q of PR){const p=pr(q.x,q.y,q.z);if(p)it.push([dd(p),()=>{c.fillStyle=q.o?'#6cf':'#ff9a3a';c.beginPath();c.arc(p[0],p[1],3.6*p[2],0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(p[0],p[1],1.5*p[2],0,7);c.fill()}])}
 if(portal){const p=pr(300,80,0);if(p)it.push([dd(p),()=>{const s=p[2],x=p[0],y=p[1];sh(p,12);c.fillStyle='#e8c860';c.beginPath();c.ellipse(x,y-20*s,14*s,22*s,0,0,7);c.fill();c.fillStyle=(tm*4|0)%2?'#9fdcff':'#cfeaff';c.beginPath();c.ellipse(x,y-20*s,11*s,19*s,0,0,7);c.fill();c.fillStyle='#fff';c.fillRect(x-5*s+Math.sin(tm*3)*3*s,y-34*s,2*s,26*s)}])}
 it.sort((a,b)=>a[0]-b[0]);for(const i of it)i[1]();
 for(const f of FX){c.strokeStyle=f.c;c.lineWidth=2;c.globalAlpha=Math.min(1,f.t*3);c.beginPath();for(let i=0;i<=28;i++){const a=i/28*2*PI,p=pr(P.x+Math.cos(a)*f.r,P.y+Math.sin(a)*f.r,2);if(!p)continue;i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();c.globalAlpha=1}
 if(lock&&E.includes(lock)){const g=pr(lock.x,lock.y,0);if(g){const s=g[2];c.strokeStyle='#ff3a3a';c.lineWidth=2;c.beginPath();c.ellipse(g[0],g[1],12*s,5*s,0,0,7);c.stroke();T('▼',g[0],g[1]-(lock.k==3?44:34)*s,'#ff3a3a',10*Math.min(s,2),'center')}}
 for(const t of TX){const p=pr(t.x,t.y,t.z+(.7-t.t)*30);if(p)T(''+t.s,p[0],p[1],t.c,9*(mode==2?1:Math.min(1.7,p[2]*.8)),'center')}
 c.restore();hud()}
function bar(y,v,m,cl,lab){c.fillStyle=cl;c.fillRect(8,y+1,8,8);c.fillStyle='#1a1426';c.fillRect(20,y,96,10);c.fillStyle=cl;c.fillRect(20,y,96*Math.max(0,v)/m,10);c.strokeStyle='#000';c.lineWidth=1;c.strokeRect(20.5,y+.5,95,9);T(lab,68,y+8,'#fff',8,'center')}
function hud(){
 c.fillStyle='rgba(12,9,28,.78)';c.fillRect(3,3,120,44);c.strokeStyle='#000';c.strokeRect(3.5,3.5,119,43);
 bar(7,P.hp,6,'#e0383c',Math.max(0,P.hp)+'/6');bar(19,P.ar,5,'#9aa6bc',P.ar+'/5');bar(31,P.en,100,'#3a7bd5',Math.floor(P.en)+'/100');
 c.fillStyle='rgba(12,9,28,.78)';c.fillRect(W-62,4,58,44);c.strokeStyle='#000';c.strokeRect(W-61.5,4.5,57,43);
 const mx=W-58,my=8,sc=.088;c.fillStyle='#2b3f55';c.fillRect(mx,my,WW*sc,WH*sc);
 if(portal){c.fillStyle='#7fd4ff';c.fillRect(mx+296*sc,my+76*sc,4,4)}
 c.fillStyle='#ff4a4a';for(const e of E)c.fillRect(mx+e.x*sc-1,my+e.y*sc-1,3,3);c.fillStyle='#6f6';c.fillRect(mx+P.x*sc-1.5,my+P.y*sc-1.5,4,4);
 c.fillStyle='#ffd23a';c.beginPath();c.arc(W-56,57,4,0,7);c.fill();T(''+gold,W-49,60,'#fff',9);
 T('MODE '+mode+'D',W-33,71,mode==2?'#8f8':'#7fd4ff',8,'center');
 T('SALLE '+room,W-33,81,'#d8d4ee',8,'center');
 if(banner>0){c.globalAlpha=Math.min(1,banner*2);T('SALLE '+room+' · SECTION '+mode+'D',W/2,48,'#ffd23a',14,'center');c.globalAlpha=1}
 if(portal&&(tm*2|0)%2)T('✦ Entre dans le miroir ✦',W/2,H-12,'#7fd4ff',11,'center');
 if(lock)T('VERROUILLÉ',W/2,H-30,'#ff5a5a',8,'center');
 if(stk){c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2;c.beginPath();c.arc(stk.ox,stk.oy,24,0,7);c.stroke();const dx=stk.x-stk.ox,dy=stk.y-stk.oy,q=Math.min(24,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.arc(stk.ox+Math.cos(a)*q,stk.oy+Math.sin(a)*q,10,0,7);c.fill()}
 if(flash>0){c.fillStyle='rgba(220,240,255,'+flash*.85+')';c.fillRect(0,0,W,H)}}
let last=performance.now();
function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;tm+=dt;if(!paused&&!over)upd(dt);render();for(const k in J)delete J[k];requestAnimationFrame(loop)}
reset();show('VIRTUAL MIRROR',HELP,'▶ JOUER');requestAnimationFrame(loop);
