'use strict';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const fmt$=n=>'$'+Math.round(n).toLocaleString();
// ---------- save ----------
let S=JSON.parse(localStorage.getItem('bdr_save')||'null')||{cash:12000,owned:['pico'],car:'pico',bl:0,blCars:[],best:{},quality:'med',mods:{}};
function save(){localStorage.setItem('bdr_save',JSON.stringify(S));$('cash').textContent=fmt$(S.cash);}
function carDef(id){let c=CARS.find(x=>x.id===id);if(c)return c;
 const b=BLACKLIST.find(x=>'bl'+x.n===id);if(b)return{id,name:b.car,tier:5,price:0,top:b.top,acc:b.acc,hnd:b.hnd,color:b.color,body:3};return CARS[0];}
function mods(id){if(!S.mods[id])S.mods[id]={perf:{},vis:{},paint:null,finish:'gloss',vinyl:0,tint:0,glow:'#ff2e88'};return S.mods[id];}
function stats(id){const c=carDef(id),m=mods(id),p=k=>m.perf[k]||0;
 return{top:c.top+p('engine')*6+p('turbo')*9,acc:clamp(c.acc+p('trans')*.45+p('turbo')*.5+p('engine')*.2,0,12),
 hnd:clamp(c.hnd+p('susp')*.45+p('tires')*.4,0,12),brake:1+p('brakes')*.35,nitro:p('nitro')};}
// ---------- three setup ----------
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,S.quality==='high'?2:S.quality==='med'?1.5:1));
renderer.setSize(innerWidth,innerHeight);$('game').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x3a2a6b);
scene.fog=new THREE.Fog(0x5a3a7a,60,420);
const camera=new THREE.PerspectiveCamera(68,innerWidth/innerHeight,.1,1200);
scene.add(new THREE.HemisphereLight(0xffc9a3,0x2a1a4a,.95));
const sun=new THREE.DirectionalLight(0xff9a5c,1.1);sun.position.set(-80,60,-120);scene.add(sun);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
// ---------- track ----------
const pts=[];for(let i=0;i<28;i++){const t=i/27;pts.push(new THREE.Vector3(
 Math.sin(t*9.5)*95+Math.sin(t*23)*26, -t*150+Math.sin(t*14)*7, -t*2600));}
const curve=new THREE.CatmullRomCurve3(pts);
const LEN=curve.getLength(), ROAD_W=11;
function frameAt(s){const u=clamp(s/LEN,0,1),p=curve.getPointAt(u),t=curve.getTangentAt(u);
 const side=new THREE.Vector3(-t.z,0,t.x).normalize();return{p,t,side,u};}
function ribbon(width,y,mat,off=0){const seg=420,pos=[],idx=[],uv=[];
 for(let i=0;i<=seg;i++){const f=frameAt(i/seg*LEN);
  const a=f.p.clone().addScaledVector(f.side,off-width/2),b=f.p.clone().addScaledVector(f.side,off+width/2);
  pos.push(a.x,a.y+y,a.z,b.x,b.y+y,b.z);uv.push(0,i*.5,1,i*.5);
  if(i<seg){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const m=new THREE.Mesh(g,mat);scene.add(m);return m;}
ribbon(90,-.35,new THREE.MeshLambertMaterial({color:0x2e4a34}));               // ground
ribbon(ROAD_W,0,new THREE.MeshLambertMaterial({color:0x2b2b33}));              // asphalt
ribbon(.45,.02,new THREE.MeshBasicMaterial({color:0xf5f0e0}),-ROAD_W/2+.4);
ribbon(.45,.02,new THREE.MeshBasicMaterial({color:0xf5f0e0}),ROAD_W/2-.4);
// center dashes + guardrails + props (instanced)
function inst(geo,mat,list){const m=new THREE.InstancedMesh(geo,mat,list.length),d=new THREE.Object3D();
 list.forEach((it,i)=>{d.position.copy(it.p);d.rotation.set(it.rx||0,it.ry||0,it.rz||0);
  const sc=it.s||1;d.scale.set(sc,it.sy||sc,sc);d.updateMatrix();m.setMatrixAt(i,d.matrix);});
 scene.add(m);return m;}
{const dashes=[],rails=[],trees=[],rocks=[],houses=[],lamps=[],arches=[];
 for(let s=8;s<LEN;s+=14){const f=frameAt(s);dashes.push({p:f.p.clone().setY(f.p.y+.03),ry:Math.atan2(f.t.x,f.t.z)});}
 for(let s=0;s<LEN;s+=9){const f=frameAt(s),ry=Math.atan2(f.t.x,f.t.z);
  [-1,1].forEach(sd=>rails.push({p:f.p.clone().addScaledVector(f.side,sd*(ROAD_W/2+.7)).setY(f.p.y+.45),ry}));}
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
 for(let s=20;s<LEN;s+=16){const f=frameAt(s),u=s/LEN,sd=rnd()<.5?-1:1,off=13+rnd()*38;
  const p=f.p.clone().addScaledVector(f.side,sd*off);p.y=f.p.y-1+rnd()*3;
  if(u>.33&&u<.5&&rnd()<.6)houses.push({p,ry:rnd()*3,s:.8+rnd()});
  else if(u>.5&&u<.66&&rnd()<.7)rocks.push({p,ry:rnd()*3,s:.8+rnd()*1.6});
  else trees.push({p,ry:rnd()*3,s:.8+rnd()*1.3});}
 for(let s=30;s<LEN;s+=55){const f=frameAt(s),sd=(s/55|0)%2?1:-1;
  lamps.push({p:f.p.clone().addScaledVector(f.side,sd*(ROAD_W/2+1.6)).setY(f.p.y+3.4)});}
 for(let s=LEN*.52;s<LEN*.64;s+=26){const f=frameAt(s);
  arches.push({p:f.p.clone().setY(f.p.y+5.2),ry:Math.atan2(f.t.x,f.t.z)});}
 inst(new THREE.BoxGeometry(.28,.04,3.2),new THREE.MeshBasicMaterial({color:0xffe9a8}),dashes);
 inst(new THREE.BoxGeometry(.25,.8,9),new THREE.MeshLambertMaterial({color:0xb8c4cc}),rails);
 inst(new THREE.ConeGeometry(2.4,8,6),new THREE.MeshLambertMaterial({color:0x1e5638}),trees);
 inst(new THREE.DodecahedronGeometry(2.6),new THREE.MeshLambertMaterial({color:0x6b5a6e}),rocks);
 inst(new THREE.BoxGeometry(7,5,7),new THREE.MeshLambertMaterial({color:0xd9b48c}),houses);
 inst(new THREE.SphereGeometry(.42,8,8),new THREE.MeshBasicMaterial({color:0xffd9a0}),lamps);
 inst(new THREE.TorusGeometry(ROAD_W/2+1.2,.8,6,14,Math.PI),new THREE.MeshLambertMaterial({color:0x4a3a55}),arches);
 // mountains + lake + start/finish gantries
 const mts=[];for(let i=0;i<46;i++){const f=frameAt(rnd()*LEN),sd=rnd()<.5?-1:1;
  mts.push({p:f.p.clone().addScaledVector(f.side,sd*(170+rnd()*220)).setY(f.p.y+18),s:2+rnd()*3.4,sy:2.6+rnd()*3});}
 inst(new THREE.ConeGeometry(46,95,5),new THREE.MeshLambertMaterial({color:0x3d2c5e}),mts);
 const lake=new THREE.Mesh(new THREE.PlaneGeometry(340,520),new THREE.MeshPhongMaterial({color:0x2a5a9e,shininess:120}));
 const lf=frameAt(LEN*.07);lake.rotation.x=-Math.PI/2;
 lake.position.copy(lf.p).addScaledVector(lf.side,-190);lake.position.y=lf.p.y-2;scene.add(lake);
 [30,LEN-30].forEach(s=>{const f=frameAt(s),g=new THREE.Mesh(new THREE.BoxGeometry(ROAD_W+4,.9,.9),
   new THREE.MeshBasicMaterial({color:0xffb02e}));g.position.copy(f.p).setY(f.p.y+6);
   g.rotation.y=Math.atan2(f.t.x,f.t.z);scene.add(g);});}
// ---------- car builder ----------
function buildCar(def,m){const g=new THREE.Group();
 const paint=m&&m.paint!=null?m.paint:def.color;
 const fin=m?m.finish:'gloss';
 const bodyMat=new THREE.MeshPhongMaterial({color:paint,shininess:fin==='matte'?4:fin==='metallic'?140:80,
  specular:fin==='pearl'?0xffc9ff:0x888888});
 const kit=m?(m.vis.bodykit||0):0,w=1.86+kit*.09,len=4.35+def.body*.14;
 const body=new THREE.Mesh(new THREE.BoxGeometry(w,.52,len),bodyMat);body.position.y=.48;g.add(body);
 const nose=new THREE.Mesh(new THREE.BoxGeometry(w*.94,.34,1.0),bodyMat);
 nose.position.set(0,.38,len/2+.32);nose.rotation.x=.1;g.add(nose);
 const tint=m?m.tint:0;
 const cab=new THREE.Mesh(new THREE.BoxGeometry(w*.78,.5,len*.42),
  new THREE.MeshPhongMaterial({color:[0x9fd4ff,0x5a7a99,0x141a24,0xdfe9f2][tint],shininess:160}));
 cab.position.set(0,.94,-len*.05);g.add(cab);
 if(kit>0){const skirt=new THREE.Mesh(new THREE.BoxGeometry(w+.22,.3,len*.96),
   new THREE.MeshLambertMaterial({color:0x16161e}));skirt.position.y=.22;g.add(skirt);}
 const hood=m?(m.vis.hood||0):0;
 if(hood>0){const h=new THREE.Mesh(new THREE.BoxGeometry(.9,.16,1.1),
   new THREE.MeshLambertMaterial({color:hood===2?0x111116:paint}));
   h.position.set(0,.8,len*.3);g.add(h);}
 const roof=m?(m.vis.roof||0):0;
 if(roof>0){const r=new THREE.Mesh(new THREE.BoxGeometry(.6,.2,.8),bodyMat);
   r.position.set(0,1.28,len*.08);g.add(r);}
 const spo=m?(m.vis.spoiler||0):(def.body>=3?2:0);
 if(spo>0){const sm=new THREE.MeshLambertMaterial({color:spo>=4?0x111116:0x1c1c26});
   const wing=new THREE.Mesh(new THREE.BoxGeometry(w*.98,.09,.55),sm);
   wing.position.set(0,.78+spo*.17,-len/2+.1);wing.rotation.x=-.16;g.add(wing);
   [-1,1].forEach(sd=>{const post=new THREE.Mesh(new THREE.BoxGeometry(.09,.34+spo*.16,.3),sm);
     post.position.set(sd*w*.36,.6+spo*.08,-len/2+.1);g.add(post);});}
 const vinyl=m?m.vinyl:0;
 if(vinyl>0){const vm=new THREE.MeshBasicMaterial({color:vinyl===3?0xff6a00:0xffffff});
   if(vinyl===1)[-0.32,0.32].forEach(x=>{const s=new THREE.Mesh(new THREE.BoxGeometry(.34,.03,len+.6),vm);
     s.position.set(x,.76,.15);g.add(s);});
   else[-1,1].forEach(sd=>{const s=new THREE.Mesh(new THREE.BoxGeometry(.03,.3,len*.7),vm);
     s.position.set(sd*(w/2+.02),.5,0);s.rotation.x=vinyl===2?.18:0;g.add(s);});}
 const rimC=[0x333340,0xd7dde3,0x8a93a3,0xffb02e,0x14141a][m?(m.vis.rims||0):1];
 const wheelG=new THREE.CylinderGeometry(.37,.37,.3,14),tyre=new THREE.MeshLambertMaterial({color:0x0c0c10});
 g.userData.wheels=[];
 [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([sx,sz])=>{const wg=new THREE.Group();
   const t=new THREE.Mesh(wheelG,tyre);t.rotation.z=Math.PI/2;wg.add(t);
   const rim=new THREE.Mesh(new THREE.CylinderGeometry(.21,.21,.32,6),
     new THREE.MeshPhongMaterial({color:rimC,shininess:120}));rim.rotation.z=Math.PI/2;wg.add(rim);
   wg.position.set(sx*(w/2-.02),.37,sz*(len/2-.75));g.add(wg);g.userData.wheels.push(wg);});
 [-1,1].forEach(sd=>{const hl=new THREE.Mesh(new THREE.BoxGeometry(.42,.16,.08),
    new THREE.MeshBasicMaterial({color:0xfff2c4}));hl.position.set(sd*w*.3,.5,len/2+.8);g.add(hl);
   const tl=new THREE.Mesh(new THREE.BoxGeometry(.46,.14,.08),
    new THREE.MeshBasicMaterial({color:0xff2233}));tl.position.set(sd*w*.3,.56,-len/2-.02);g.add(tl);});
 if(m&&m.glow){const glow=new THREE.Mesh(new THREE.PlaneGeometry(w+1.1,len+1.2),
   new THREE.MeshBasicMaterial({color:new THREE.Color(m.glow),transparent:true,opacity:.4,
   blending:THREE.AdditiveBlending,depthWrite:false}));
   glow.rotation.x=-Math.PI/2;glow.position.y=.06;g.add(glow);}
 return g;}
function placeCar(mesh,s,lat,heading){const f=frameAt(s);
 mesh.position.copy(f.p).addScaledVector(f.side,lat);mesh.position.y=f.p.y+.05;
 mesh.rotation.y=Math.atan2(f.t.x,f.t.z)+(heading||0);return f;}
// ---------- race state ----------
let mode=null,race=null,playerMesh=null,aiMeshes=[],traffic=[],camMode=0,keys={},lastT=performance.now(),menuAngle=0;
function clearActors(){[playerMesh,...aiMeshes,...traffic.map(t=>t.mesh)].forEach(m=>{if(m)scene.remove(m);});
 aiMeshes=[];traffic=[];}
function showMenuCar(){clearActors();playerMesh=buildCar(carDef(S.car),mods(S.car));scene.add(playerMesh);
 placeCar(playerMesh,60,0,0);}
function startRace(m,blIdx){mode=m;clearActors();
 document.querySelectorAll('.panel').forEach(p=>p.classList.remove('on'));
 $('hud').style.display='block';
 document.querySelectorAll('.touch').forEach(t=>t.classList.add('on'));
 const st=stats(S.car);
 race={s:60,lat:0,speed:0,heading:0,boost:.5,time:0,count:3.2,finished:false,bl:blIdx,
   end:m==='sprint'?LEN*.52:LEN-40,drift:0};
 playerMesh=buildCar(carDef(S.car),mods(S.car));scene.add(playerMesh);
 const rivals=m==='race'?5:(m==='blacklist'?1:0);
 for(let i=0;i<rivals;i++){let def,skill;
  if(m==='blacklist'){const b=BLACKLIST[blIdx];def={name:b.car,top:b.top,acc:b.acc,hnd:b.hnd,color:b.color,body:3};skill=b.skill;}
  else{const pool=CARS.slice(0,4+Math.min(8,S.bl));const c=pool[(Math.random()*pool.length)|0];
   def=c;skill=.74+Math.random()*.14;}
  const mesh=buildCar(def,null);scene.add(mesh);aiMeshes.push(mesh);
  race['ai'+i]={s:60-(i%2)*9,lat:(i%2?2.6:-2.6)+((i/2)|0)*0,speed:0,def,skill,latT:(Math.random()*6-3)};}
 for(let i=0;i<16;i++){const def=CARS[(Math.random()*6)|0];
  const mesh=buildCar(def,null);scene.add(mesh);
  traffic.push({mesh,s:300+Math.random()*(LEN-600),lat:Math.random()<.5?-2.7:2.7,speed:14+Math.random()*10});}
 msg(m==='blacklist'?BLACKLIST[blIdx].alias+' — GO!':'3');}
let msgT=0;function msg(t){$('msg').textContent=t;msgT=1.6;}
function endRace(win,note){if(race.finished)return;race.finished=true;
 $('hud').style.display='none';document.querySelectorAll('.touch').forEach(t=>t.classList.remove('on'));
 let cash=0,title=win?'🏆 YOU WIN':'Finished',lines=[note||''];
 const t=race.time,mm=(t/60)|0,ss=(t%60).toFixed(1);
 lines.push('Time: '+mm+':'+String(ss).padStart(4,'0'));
 if(mode==='race'){cash=win?8000:1500;}
 if(mode==='trial'||mode==='sprint'){const key=mode;
   if(!S.best[key]||t<S.best[key]){S.best[key]=t;lines.push('★ New personal best!');}
   cash=mode==='trial'?4000:2000;}
 if(mode==='blacklist'){const b=BLACKLIST[race.bl];
   if(win){cash=b.bounty;if(race.bl===S.bl){S.bl++;
     const id='bl'+b.n;if(!S.owned.includes(id))S.owned.push(id);
     lines.push('🔑 You won the '+b.car+'! Find it in your garage.');
     lines.push(S.bl>=15?'👑 BLACKLIST COMPLETE — the road is yours.':'Next: #'+BLACKLIST[S.bl].n+' '+BLACKLIST[S.bl].alias);}}
   else{title='💨 Beaten by '+b.alias;cash=500;lines.push('"'+b.quote+'"');}}
 if(mode==='free'){cash=0;title='Free Drive';}
 S.cash+=cash;if(cash)lines.push('Cash earned: '+fmt$(cash));
 save();$('resTitle').textContent=title;
 $('resBody').innerHTML='<div class="card" style="width:min(560px,92vw)">'+lines.filter(Boolean).map(l=>'<p>'+l+'</p>').join('')+'</div>';
 show('results');showMenuCar();}
function stepRace(dt){const st=stats(S.car);
 if(race.count>0){race.count-=dt;const c=Math.ceil(race.count);
   msg(race.count<=0?'GO!':String(c));placeCar(playerMesh,race.s,race.lat,0);
   aiMeshes.forEach((m,i)=>placeCar(m,race['ai'+i].s,race['ai'+i].lat,0));return;}
 race.time+=dt;
 const gas=keys.gas?1:0,brake=keys.brake?1:0,steer=(keys.left?-1:0)+(keys.right?1:0);
 const topMS=st.top/3.6,accel=st.acc*2.6;
 const boosting=keys.boost&&race.boost>0&&race.speed>5;
 if(boosting){race.boost=Math.max(0,race.boost-dt*(.34-st.nitro*.035));}
 if(gas)race.speed+=accel*dt*(1-race.speed/(topMS*(boosting?1.22:1)))+(boosting?9+st.nitro*1.6:0)*dt;
 if(brake)race.speed-=(race.speed>1?16*st.brake:6)*dt;
 race.speed-=race.speed*.12*dt;race.speed=clamp(race.speed,-9,topMS*1.25);
 const drift=keys.hand&&Math.abs(steer)>0&&race.speed>16;
 if(drift){race.boost=clamp(race.boost+dt*.16,0,1);race.speed-=race.speed*.35*dt;}
 const latRate=steer*(3.2+st.hnd*.55)*(drift?1.7:1)*clamp(Math.abs(race.speed)/14,0,1.25);
 race.lat+=latRate*dt*(race.speed<0?-1:1);
 race.heading=lerp(race.heading,steer*(drift?.55:.22)*clamp(race.speed/30,0,1),dt*7);
 if(Math.abs(race.lat)>ROAD_W/2-.9){race.lat=clamp(race.lat,-ROAD_W/2+.9,ROAD_W/2-.9);
   if(race.speed>12){race.speed*=.55;msg('💥 RAIL!');}}
 race.s+=race.speed*dt;
 traffic.forEach(tr=>{tr.s+=tr.speed*dt;if(tr.s>LEN-80)tr.s=200;
   placeCar(tr.mesh,tr.s,tr.lat,0);
   if(Math.abs(tr.s-race.s)<4.6&&Math.abs(tr.lat-race.lat)<1.8&&race.speed>tr.speed){
     race.speed=tr.speed*.6;race.lat+=race.lat<tr.lat?-1.2:1.2;msg('💥 TRAFFIC!');}});
 let pos=1;
 aiMeshes.forEach((m,i)=>{const a=race['ai'+i];
   const target=(a.def.top/3.6)*a.skill*(1+Math.sin(race.time*.4+i*2)*.02);
   const rubber=clamp((race.s-a.s)*.0012,-.06,.09);
   a.speed+=clamp(target*(1+rubber)-a.speed,-14*dt,7*dt);
   a.s+=a.speed*dt;
   if(Math.random()<dt*.25)a.latT=Math.random()*6.4-3.2;
   a.lat=lerp(a.lat,a.latT,dt*.7);
   if(Math.abs(a.s-race.s)<4.6&&Math.abs(a.lat-race.lat)<1.8){race.speed*=.8;a.speed*=.92;}
   placeCar(m,a.s,a.lat,clamp((a.latT-a.lat)*.06,-.2,.2));
   m.userData.wheels.forEach(w=>w.rotation.x+=a.speed*dt/.37);
   if(a.s>race.s)pos++;});
 const f=placeCar(playerMesh,race.s,race.lat,race.heading);
 playerMesh.userData.wheels.forEach(w=>w.rotation.x+=race.speed*dt/.37);
 playerMesh.rotation.z=lerp(playerMesh.rotation.z,-steer*.05,dt*6);
 // camera
 const back=camMode===1?6.5:11,up=camMode===1?2.2:4.2;
 const camPos=f.p.clone().addScaledVector(f.t,-back).addScaledVector(f.side,race.lat*.72);
 camPos.y=f.p.y+up;camera.position.lerp(camPos,1-Math.pow(.0015,dt));
 const look=f.p.clone().addScaledVector(f.t,26).addScaledVector(f.side,race.lat*.6);
 look.y=f.p.y+1.4;camera.lookAt(look);
 if(boosting)camera.fov=lerp(camera.fov,76,dt*5);else camera.fov=lerp(camera.fov,68,dt*5);
 camera.updateProjectionMatrix();
 // sector sky
 const sec=SECTORS[clamp((race.s/LEN*6)|0,0,5)];
 scene.background.lerp(new THREE.Color(sec.sky),dt*.5);
 scene.fog.color.lerp(new THREE.Color(sec.fog),dt*.5);
 // HUD
 const kmh=Math.abs(race.speed*3.6);
 $('speed').textContent=Math.round(kmh);
 $('gear').textContent=race.speed<-.5?'R':kmh<2?'N':String(clamp(1+(kmh/52|0),1,6));
 $('boostfill').style.width=(race.boost*100)+'%';
 const total=aiMeshes.length+1,prog=clamp((race.s-60)/(race.end-60)*100,0,100);
 $('raceinfo').innerHTML=(aiMeshes.length?'POS '+pos+'/'+total+'<br>':'')+
   sec.name+' · '+prog.toFixed(0)+'%<br>'+((race.time/60)|0)+':'+String((race.time%60).toFixed(1)).padStart(4,'0');
 drawMinimap(pos);
 if(msgT>0){msgT-=dt;if(msgT<=0)$('msg').textContent='';}
 if(race.s>=race.end){const win=aiMeshes.every((m,i)=>race['ai'+i].s<race.end)||pos===1;
   endRace(aiMeshes.length?pos===1:true);}
 if(mode==='blacklist'&&race['ai0']&&race['ai0'].s>=race.end&&race.s<race.end)endRace(false);}
function drawMinimap(){const c=$('minimap'),x=c.getContext('2d');
 x.clearRect(0,0,150,190);x.strokeStyle='#ffb02e';x.lineWidth=3;x.beginPath();
 for(let i=0;i<=40;i++){const p=curve.getPointAt(i/40);
   const px=75+p.x*.32,py=182-(i/40)*172;i?x.lineTo(px,py):x.moveTo(px,py);}
 x.stroke();const dot=(s,col,r)=>{const p=curve.getPointAt(clamp(s/LEN,0,1));
   x.fillStyle=col;x.beginPath();x.arc(75+p.x*.32,182-(s/LEN)*172,r,0,7);x.fill();};
 aiMeshes.forEach((m,i)=>dot(race['ai'+i].s,'#ff4455',4));dot(race.s,'#7dff8a',5);}
// ---------- UI ----------
function show(id){document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('on',p.id===id));
 if(id==='garage')renderGarage();if(id==='blacklist')renderBlacklist();save();}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{mode=null;show(b.dataset.go);showMenuCar();});
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>startRace(b.dataset.mode));
$('again').onclick=()=>startRace(mode,race?race.bl:undefined);
function statBars(st){const bar=(l,v,m)=>l+'<div class="statbar"><i style="width:'+clamp(v/m*100,0,100)+'%"></i></div>';
 return bar('Top speed '+Math.round(st.top)+' km/h',st.top,340)+bar('Acceleration',st.acc,12)+bar('Handling',st.hnd,12);}
function renderBlacklist(){let h='<table><tr><th>#</th><th>Racer</th><th>Car</th><th>Bounty</th><th></th></tr>';
 BLACKLIST.forEach((b,i)=>{const state=i<S.bl?'beaten':i===S.bl?'next':'locked';
  h+='<tr class="'+state+'"><td>'+b.n+'</td><td>'+b.alias+(state==='beaten'?' ✓':'')+'</td><td>'+b.car+
   '<br><small>'+b.top+' km/h</small></td><td>'+fmt$(b.bounty)+'</td><td>'+
   (state==='next'?'<button class="btn" style="width:auto;padding:8px 14px" onclick="startRace(\'blacklist\','+i+')">RACE</button>':
    state==='beaten'?'<button class="btn" style="width:auto;padding:8px 14px" onclick="startRace(\'blacklist\','+i+')">REMATCH</button>':'🔒')+'</td></tr>';});
 $('blist').innerHTML=h+'</table>';}
function renderGarage(){const cur=carDef(S.car),st=stats(S.car);
 $('garageSub').textContent='Driving: '+cur.name+' · '+Math.round(st.top)+' km/h';
 let h='';const all=[...CARS.map(c=>c.id),...S.owned.filter(id=>id.startsWith('bl'))];
 [...new Set(all)].forEach(id=>{const c=carDef(id),own=S.owned.includes(id);
  h+='<div class="card"><h3>'+c.name+'</h3><p>Tier '+c.tier+' · '+c.top+' km/h</p>'+statBars(stats(id))+
   (S.car===id?'<p style="color:#7dff8a;font-weight:800">▶ SELECTED</p>':
    own?'<button class="btn" style="width:auto" onclick="pickCar(\''+id+'\')">SELECT</button>':
    '<button class="btn" style="width:auto" '+(S.cash<c.price?'disabled':'')+' onclick="buyCar(\''+id+'\')">BUY '+fmt$(c.price)+'</button>')+'</div>';});
 $('carRow').innerHTML=h;
 const m=mods(S.car);
 $('perfRow').innerHTML=PERF.map(p=>{const lv=m.perf[p.id]||0,next=lv+1;
  return '<div class="card"><h3>'+p.name+'</h3><p>'+p.tiers[lv]+' · Lv '+lv+'/4<br>'+p.desc+'</p>'+
  (next<5?'<button class="btn" style="width:auto" '+(S.cash<p.cost[next]?'disabled':'')+
   ' onclick="buyPerf(\''+p.id+'\')">'+p.tiers[next]+' — '+fmt$(p.cost[next])+'</button>':'<p style="color:#ffb02e">MAX</p>')+'</div>';}).join('');
 $('visRow').innerHTML=VISUAL.map(p=>{const lv=m.vis[p.id]||0;
  return '<div class="card"><h3>'+p.name+'</h3><p>'+p.opts[lv]+'</p>'+
   p.opts.map((o,i)=>i===lv?'':'<button class="btn" style="width:auto;padding:7px 10px;font-size:13px" '+
    (S.cash<p.cost[i]?'disabled':'')+' onclick="buyVis(\''+p.id+'\','+i+')">'+o+(p.cost[i]?' '+fmt$(p.cost[i]):'')+'</button>').join('')+'</div>';}).join('');
 $('paintRow').innerHTML=PAINTS.map(c=>'<span class="swatch'+(m.paint===c?' sel':'')+
   '" style="background:#'+c.toString(16).padStart(6,'0')+'" onclick="setPaint('+c+')"></span>').join('');
 $('finish').value=m.finish;$('vinyl').value=m.vinyl;$('tint').value=m.tint;$('glow').value=m.glow;}
window.pickCar=id=>{S.car=id;save();renderGarage();showMenuCar();};
window.buyCar=id=>{const c=carDef(id);if(S.cash<c.price)return;S.cash-=c.price;S.owned.push(id);S.car=id;save();renderGarage();showMenuCar();};
window.buyPerf=id=>{const p=PERF.find(x=>x.id===id),m=mods(S.car),lv=(m.perf[id]||0)+1;
 if(lv>4||S.cash<p.cost[lv])return;S.cash-=p.cost[lv];m.perf[id]=lv;save();renderGarage();};
window.buyVis=(id,i)=>{const p=VISUAL.find(x=>x.id===id),m=mods(S.car);
 if(S.cash<p.cost[i])return;S.cash-=p.cost[i];m.vis[id]=i;save();renderGarage();showMenuCar();};
window.setPaint=c=>{mods(S.car).paint=c;save();renderGarage();showMenuCar();};
$('applyVisual').onclick=()=>{if(S.cash<500)return;S.cash-=500;const m=mods(S.car);
 m.finish=$('finish').value;m.vinyl=+$('vinyl').value;m.tint=+$('tint').value;m.glow=$('glow').value;
 save();renderGarage();showMenuCar();};
$('quality').value=S.quality;
$('quality').onchange=e=>{S.quality=e.target.value;save();
 renderer.setPixelRatio(Math.min(devicePixelRatio,S.quality==='high'?2:S.quality==='med'?1.5:1));};
$('resetSave').onclick=()=>{if(confirm('Reset all progress?')){localStorage.removeItem('bdr_save');location.reload();}};
// ---------- input ----------
const KEYMAP={KeyW:'gas',ArrowUp:'gas',KeyS:'brake',ArrowDown:'brake',KeyA:'left',ArrowLeft:'left',
 KeyD:'right',ArrowRight:'right',Space:'hand',ShiftLeft:'boost',ShiftRight:'boost'};
addEventListener('keydown',e=>{if(KEYMAP[e.code]){keys[KEYMAP[e.code]]=true;e.preventDefault();}
 if(e.code==='KeyC')camMode=(camMode+1)%2;
 if(e.code==='KeyR'&&race&&mode){race.lat=0;race.speed=Math.max(race.speed,8);}
 if(e.code==='Escape'&&mode){mode=null;$('hud').style.display='none';
   document.querySelectorAll('.touch').forEach(t=>t.classList.remove('on'));show('menu');showMenuCar();}});
addEventListener('keyup',e=>{if(KEYMAP[e.code])keys[KEYMAP[e.code]]=false;});
document.querySelectorAll('.touch button').forEach(b=>{const k=b.dataset.k;
 const on=e=>{e.preventDefault();keys[k==='gas'?'gas':k==='brake'?'brake':k]=true;};
 const off=e=>{e.preventDefault();keys[k]=false;};
 b.addEventListener('touchstart',on);b.addEventListener('touchend',off);
 b.addEventListener('mousedown',on);b.addEventListener('mouseup',off);});
// ---------- loop ----------
let frames=0;const STATIC=location.search.includes('static');
function loop(now){if(!STATIC||++frames<40)requestAnimationFrame(loop);
 const dt=clamp((now-lastT)/1000,0,.05);lastT=now;
 if(mode&&race&&!race.finished)stepRace(dt);
 else{menuAngle+=dt*.35;const f=frameAt(60);
   camera.position.set(f.p.x+Math.sin(menuAngle)*9,f.p.y+2.6,f.p.z+Math.cos(menuAngle)*9);
   camera.lookAt(f.p.x,f.p.y+.8,f.p.z);}
 renderer.render(scene,camera);}
save();showMenuCar();requestAnimationFrame(loop);
