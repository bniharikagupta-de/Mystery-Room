import * as THREE from 'three';
export function buildWorld(scene){
  const colliders=[],interactables=[],flick=[];
  const tex=(w,h,draw,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;};
  const M=o=>new THREE.MeshStandardMaterial(o);const hid=new THREE.MeshBasicMaterial({visible:false});
  const flame=new THREE.MeshBasicMaterial({color:0xffd27a}),glow=new THREE.MeshBasicMaterial({color:0x7f9cf0});
  const gold=M({color:0xd4af37,emissive:0x4a3708,roughness:.3,metalness:.6}),stone=M({color:0xcdbfa6,roughness:.7}),dark=M({color:0x120a06,roughness:.9}),velvet=M({color:0x5b2a22,roughness:.95}),cream=M({color:0xf2ead6,roughness:.5});
  const marble=(rx,ry)=>M({map:tex(512,512,(g,w,h)=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#2d2926':'#d9d0bf';g.fillRect(i*w/2,j*h/2,w/2,h/2);}for(let k=0;k<90;k++){g.strokeStyle=`rgba(80,70,60,${Math.random()*.25})`;g.beginPath();let x=Math.random()*w,y=Math.random()*h;g.moveTo(x,y);for(let s=0;s<6;s++){x+=Math.random()*60-30;y+=Math.random()*60-30;g.lineTo(x,y);}g.stroke();}},rx,ry),roughness:.14,metalness:.12});
  const wood=(rx,ry)=>M({map:tex(256,256,(g,w,h)=>{g.fillStyle='#4b2a17';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(${Math.random()<.5?'20,10,4':'130,75,38'},${Math.random()*.13})`;g.fillRect(Math.random()*w,0,1+Math.random()*2,h);}g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=7;g.strokeRect(8,8,w-16,h-16);g.strokeStyle='rgba(212,175,55,.35)';g.lineWidth=2;g.strokeRect(18,18,w-36,h-36);},rx,ry),roughness:.45,metalness:.05});
  const pap=(rx,ry)=>M({map:tex(256,256,(g,w,h)=>{g.fillStyle='#a98652';g.fillRect(0,0,w,h);g.strokeStyle='rgba(235,200,110,.45)';g.lineWidth=2;for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x=w/4+i*w/2,y=h/4+j*h/2;g.beginPath();g.moveTo(x,y-50);g.quadraticCurveTo(x+42,y,x,y+50);g.quadraticCurveTo(x-42,y,x,y-50);g.stroke();g.beginPath();g.arc(x,y,9,0,6.3);g.stroke();}for(let i=0;i<3000;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.05})`;g.fillRect(Math.random()*w,Math.random()*h,2,2);}},rx,ry),roughness:.85});
  const rug=M({map:tex(512,512,(g,w,h)=>{g.fillStyle='#5a0b16';g.fillRect(0,0,w,h);g.strokeStyle='#d4af37';g.lineWidth=12;g.strokeRect(20,20,w-40,h-40);g.lineWidth=3;g.strokeRect(52,52,w-104,h-104);g.beginPath();g.moveTo(w/2,95);g.lineTo(w-95,h/2);g.lineTo(w/2,h-95);g.lineTo(95,h/2);g.closePath();g.stroke();g.beginPath();g.arc(w/2,h/2,60,0,6.3);g.stroke();for(let i=0;i<5000;i++){g.fillStyle=`rgba(255,190,150,${Math.random()*.06})`;g.fillRect(Math.random()*w,Math.random()*h,2,2);}},1,2.33),roughness:.97});
  const runner=M({color:0x6b0f1a,roughness:.97});
  const box=(w,h,d,x,y,z,m,col=true,cast=true)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;scene.add(o);if(col){o.userData.box=new THREE.Box3().setFromObject(o);colliders.push(o.userData.box);}return o;};
  const cyl=(rt,rb,h,x,y,z,m,seg=20)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);o.position.set(x,y,z);o.receiveShadow=true;scene.add(o);return o;};
  const ball=(r,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),m);o.position.set(x,y,z);scene.add(o);return o;};
  scene.background=new THREE.Color(0x07090f);scene.fog=new THREE.Fog(0x07090f,20,46);
  // shell
  box(20,.2,28,0,-.1,-1,marble(7,10),false);box(6,.02,14,0,.01,4,rug,false,false);
  box(8.9,8,.4,-5.55,4,-14.5,pap(3,3));box(8.9,8,.4,5.55,4,-14.5,pap(3,3));box(2.2,1.8,.4,0,7.1,-14.5,pap(1,1));box(20,8,.4,0,4,12.2,pap(7,3));box(.4,8,28,-10.2,4,-1,pap(10,3));box(.4,8,28,10.2,4,-1,pap(10,3));
  box(20,.3,28,0,8.1,-1,M({color:0xd8c9a8,roughness:.9}),false,false);
  for(const x of[-7.5,-2.5,2.5,7.5])box(.3,.25,28,x,7.82,-1,wood(1,6),false,false);for(const z of[-11,-6,-1,4,9])box(20,.25,.3,0,7.82,z,wood(6,1),false,false);
  for(const s of[-1,1]){box(.1,2.6,28,s*9.95,1.3,-1,wood(10,1),false,false);box(.14,.12,28,s*9.93,2.65,-1,gold,false,false);}
  box(20,2.6,.1,0,1.3,11.95,wood(7,1),false,false);box(20,.12,.14,0,2.65,11.93,gold,false,false);
  // grand stairs + landing
  for(let i=0;i<10;i++){const z=-5-i*.6-.3;box(6,.3*(i+1),.6,0,.15*(i+1),z,marble(1.5,.3),false);box(2.8,.03,.6,0,.3*(i+1)+.015,z,runner,false,false);}
  box(20,3,2.7,0,1.5,-12.95,marble(6,1),false);box(7,3,2.7,6.5,1.5,-12.95,hid);box(7,3,2.7,-6.5,1.5,-12.95,hid);box(6,3,.6,0,1.5,-11.3,marble(1.5,.5),false);box(2.8,.03,.6,0,3.015,-11.3,runner,false,false);
  for(const s of[-1,1]){box(.2,3,6.6,s*3.1,1.5,-8.3,hid);for(let i=0;i<10;i++)cyl(.04,.04,1,s*3.1,.3*(i+1)+.5,-5.3-i*.6,wood(1,1),8);
    const r=box(.16,.1,6.04,s*3.1,2.65,-8,wood(1,1),false,false);r.rotation.x=.4636;
    for(let k=0;k<12;k++)cyl(.04,.04,1,s*(3.5+k*.55),3.5,-11.7,wood(1,1),8);box(6.6,.1,.16,s*6.5,4.05,-11.7,wood(1,1),false,false);}
  // pillars, table, flowers
  for(const s of[-1,1]){box(.4,4,.4,s*5,2,-8,hid);cyl(.28,.32,4,s*5,2,-8,cream,24);cyl(.4,.4,.15,s*5,4.05,-8,gold,24);}
  box(1.6,.9,1.6,0,.45,4,hid);cyl(.9,.9,.08,0,.9,4,wood(1,1),32);cyl(.12,.14,.85,0,.45,4,wood(1,1));cyl(.45,.5,.06,0,.03,4,wood(1,1),24);
  cyl(.16,.1,.4,0,1.14,4,cream);for(let i=0;i<16;i++)ball(.09+Math.random()*.05,(Math.random()-.5)*.4,1.45+Math.random()*.25,4+(Math.random()-.5)*.4,Math.random()<.2?M({color:0x2f6b3a}):cream);
  // fireplace, mirror, candles
  box(2.4,2.4,.8,-8.8,1.2,-2,hid);box(.8,2.4,2.4,-8.8,1.2,-2,stone,false);box(.1,1.1,1.2,-8.38,.65,-2,dark,false,false);box(1,.12,2.8,-8.7,2.45,-2,wood(1,1),false,false);
  box(.08,2.5,1.9,-9.93,4.6,-2,gold,false,false);box(.06,2.2,1.6,-9.88,4.6,-2,M({color:0xaab4c4,roughness:.04,metalness:1}),false,false);
  for(const dz of[-.8,0,.8]){cyl(.04,.06,.35,-8.7,2.68,-2+dz,gold,10);cyl(.025,.025,.2,-8.7,2.95,-2+dz,cream,8);ball(.04,-8.7,3.1,-2+dz,flame);}
  const fire=new THREE.PointLight(0xff7a2a,16,9,1.8);fire.position.set(-8.2,.8,-2);scene.add(fire);flick.push([fire,16,1.3]);ball(.18,-8.5,.4,-2,new THREE.MeshBasicMaterial({color:0xff6a1a}));
  // sofas, bookcases, safe
  for(const zz of[5,1]){box(1.2,.8,2.4,-8.6,.4,zz,hid);box(1.1,.45,2.3,-8.6,.35,zz,velvet,false);box(.35,.95,2.3,-9.3,.85,zz,velvet,false);for(const d of[-1.15,1.15])box(1,.65,.25,-8.6,.55,zz+d,velvet,false);}
  box(.9,2.6,3,9.4,1.3,-3,wood(1,1));box(2.8,3,.6,-5,1.5,11.7,wood(1,1));
  const books=(cx,cz,len,alongX,off,y0=0)=>{for(let row=0;row<5;row++){let t=-len/2;while(t<len/2-.1){const bw=.05+Math.random()*.07,col=new THREE.Color().setHSL(Math.random(),.45,.2+Math.random()*.15);const mm=M({color:col,roughness:.8}),y=.45+row*.5+y0,p=t+bw/2;
    if(alongX)box(bw,.34,.28,cx+p,y,cz+off,mm,false,false);else box(.28,.34,bw,cx+off,y,cz+p,mm,false,false);t+=bw+.01;}}};
  books(-5,11.7,2.5,true,-.15);books(9.4,-3,2.8,false,-.5);
  const sm=M({color:0x2a313b,roughness:.4,metalness:.6});
  box(.5,.8,.8,9.6,1.6,3,hid);box(.05,.8,.8,9.825,1.6,3,sm,false,false);box(.5,.05,.8,9.6,1.975,3,sm,false,false);box(.5,.05,.8,9.6,1.225,3,sm,false,false);box(.5,.8,.05,9.6,1.6,2.625,sm,false,false);box(.5,.8,.05,9.6,1.6,3.375,sm,false,false);
  const sl=new THREE.PointLight(0xffd9a0,0,4,1.5);sl.position.set(9.5,1.6,3);scene.add(sl);
  const key=new THREE.Group(),km=M({color:0xffd24a,emissive:0x8a6a10,roughness:.3,metalness:.5});key.position.set(9.6,1.28,3);key.visible=false;
  const kg=(g,x,y,z)=>{const q=new THREE.Mesh(g,km);q.position.set(x,y,z);key.add(q);return q;};
  kg(new THREE.CylinderGeometry(.012,.012,.24,8),0,0,0).rotation.x=Math.PI/2;kg(new THREE.TorusGeometry(.05,.014,8,16),0,0,-.15).rotation.x=Math.PI/2;kg(new THREE.BoxGeometry(.03,.02,.04),0,0,.1);kg(new THREE.BoxGeometry(.03,.02,.03),0,0,.05);scene.add(key);
  const sd=new THREE.Group();sd.position.set(9.35,1.6,2.6);scene.add(sd);
  const dm=new THREE.Mesh(new THREE.BoxGeometry(.05,.8,.8),sm);dm.position.set(0,0,.4);dm.castShadow=true;sd.add(dm);
  const dial=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.04,20),gold);dial.rotation.z=Math.PI/2;dial.position.set(-.04,.05,.4);sd.add(dial);
  const hd=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,.2),gold);hd.position.set(-.06,-.22,.4);sd.add(hd);
  const safe={light:sl,key,target:0,angle:0};
  // paintings, windows
  const paint=(x,y,z,w,h,ry,hue)=>{const c=tex(128,128,(g,W,H)=>{const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,`hsl(${hue},35%,18%)`);gr.addColorStop(1,`hsl(${hue+40},30%,8%)`);g.fillStyle=gr;g.fillRect(0,0,W,H);for(let i=0;i<14;i++){g.fillStyle=`hsla(${hue+Math.random()*60},40%,${20+Math.random()*25}%,.5)`;g.beginPath();g.arc(Math.random()*W,Math.random()*H,6+Math.random()*22,0,6.3);g.fill();}});
    const f=box(w+.25,h+.25,.08,x,y,z,gold,false,false),p=box(w,h,.1,x,y,z,M({map:c,roughness:.6}),false,false);f.rotation.y=p.rotation.y=ry;};
  const loader=new THREE.TextureLoader();
  const photo=(url,x,y,z,maxW,maxH,ry)=>{const grp=new THREE.Group();grp.position.set(x,y,z);grp.rotation.y=ry;scene.add(grp);
    loader.load(url,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const a=t.image.width/t.image.height;let w=maxH*a,h=maxH;if(w>maxW){w=maxW;h=maxW/a;}
      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w+.3,h+.3,.08),gold));grp.add(new THREE.Mesh(new THREE.BoxGeometry(w,h,.1),new THREE.MeshStandardMaterial({map:t,roughness:.5,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.3})));});};
  const pp=(x,y,z,w,h,ry,hue,crown)=>{const c=tex(256,320,(g,W,H)=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,`hsl(${hue},30%,16%)`);gr.addColorStop(1,'#0a0705');g.fillStyle=gr;g.fillRect(0,0,W,H);
    g.fillStyle=`hsl(${hue+180},45%,28%)`;g.beginPath();g.ellipse(W/2,H+10,95,115,0,0,6.3);g.fill();g.fillStyle='#c79a78';g.fillRect(W/2-14,170,28,40);g.beginPath();g.ellipse(W/2,125,40,52,0,0,6.3);g.fill();
    g.fillStyle='#120c0a';g.beginPath();g.ellipse(W/2,100,46,46,0,Math.PI,0);g.fill();g.fillRect(W/2-46,100,10,60);g.fillRect(W/2+36,100,10,60);
    if(crown){g.fillStyle='#d4af37';g.beginPath();g.moveTo(W/2-34,78);for(let i=0;i<5;i++){g.lineTo(W/2-34+i*17,58);g.lineTo(W/2-25+i*17,78);}g.fill();}
    g.strokeStyle='rgba(212,175,55,.55)';g.lineWidth=3;g.beginPath();g.arc(W/2,205,28,0,3.14);g.stroke();});
    const f=box(w+.25,h+.25,.08,x,y,z,gold,false,false),p=box(w,h,.1,x,y,z,M({map:c,roughness:.6}),false,false);f.rotation.y=p.rotation.y=ry;};
  photo('/portraits/empress.jpg',4.2,4.9,-14.2,2,2.8,0);photo('/portraits/couple.jpg',-4.2,4.9,-14.2,2.8,2.4,0);
  pp(-6,4.9,11.92,1.5,1.9,Math.PI,25,false);pp(6,4.9,11.92,1.5,1.9,Math.PI,200,true);paint(0,4.9,11.92,3,1.8,Math.PI,15);pp(-9.92,4.6,1,1.5,1.9,Math.PI/2,300,false);pp(9.92,4.6,1.5,1.5,1.9,-Math.PI/2,40,true);paint(-9.9,4.6,6,2,2.6,Math.PI/2,30);paint(-9.9,4.6,-8,2,2.6,Math.PI/2,200);paint(9.9,4.6,7,2,2.6,Math.PI/2,10);paint(9.9,4.6,-8,2,2.6,Math.PI/2,260);
  for(const x of[-8,8]){box(1.7,3.4,.05,x,5.6,-14.27,glow,false,false);box(1.9,.12,.1,x,5.6,-14.25,gold,false,false);box(.1,3.6,.1,x,5.6,-14.25,gold,false,false);}
  const door=box(2.2,3.2,.2,0,4.6,-14.5,wood(1,1));door.geometry.translate(1.1,0,0);door.position.x=-1.1;const hnd=new THREE.Mesh(new THREE.SphereGeometry(.1),gold);hnd.position.set(1.9,0,.15);door.add(hnd);
  // ---- the study (floor at y=3, behind the door)
  const sw=wood(3,1);
  box(10,.2,8,0,2.9,-18.7,wood(5,4),false);box(2.2,.2,.4,0,2.9,-14.5,wood(1,1),false);
  box(.4,4.2,8.4,-5.2,5.1,-18.7,sw);box(.4,4.2,8.4,5.2,5.1,-18.7,sw);box(10.8,4.2,.4,0,5.1,-22.9,sw);box(10.8,.3,8.4,0,7.35,-18.7,M({color:0xd8c9a8,roughness:.9}),false,false);
  box(5,.02,4,0,3.01,-18.2,rug,false,false);
  box(3,.9,1.2,0,3.45,-21,hid);box(3,.1,1.3,0,3.9,-21,wood(1,1),false);for(const s of[-1,1])box(.5,.8,1.1,s*1.3,3.45,-21,wood(1,1),false);
  const mp=tex(256,160,(g,w,h)=>{g.fillStyle='#d8c08a';g.fillRect(0,0,w,h);g.strokeStyle='#6b4a22';g.lineWidth=2;g.beginPath();g.moveTo(20,120);g.bezierCurveTo(70,30,120,140,170,60);g.bezierCurveTo(200,20,220,90,240,50);g.stroke();g.strokeRect(6,6,w-12,h-12);g.strokeStyle='#8a1a1a';g.lineWidth=5;g.beginPath();g.moveTo(160,50);g.lineTo(184,74);g.moveTo(184,50);g.lineTo(160,74);g.stroke();});
  box(1.4,.02,.9,0,3.96,-20.95,M({map:mp,roughness:.9}),false,false);
  cyl(.14,.2,.08,-1.2,3.98,-21.1,gold);cyl(.03,.03,.3,-1.2,4.17,-21.1,gold,8);cyl(.1,.2,.18,-1.2,4.38,-21.1,M({color:0x1f5a3a,emissive:0x0e2a1a,roughness:.5}));ball(.06,-1.2,4.27,-21.1,flame);
  box(.5,3.4,5,-4.7,4.7,-18.7,wood(1,1));box(.5,3.4,5,4.7,4.7,-18.7,wood(1,1));books(-4.7,-18.7,4.6,false,.3,3);books(4.7,-18.7,4.6,false,-.3,3);
  paint(0,5.4,-22.62,2.2,1.5,0,15);
  const sr=new THREE.PointLight(0xffc27a,55,16,1.6);sr.position.set(0,6.2,-18.7);scene.add(sr);flick.push([sr,55,.6]);const dl=new THREE.PointLight(0xffd9a0,10,6,1.8);dl.position.set(-1.2,4.5,-21);scene.add(dl);
  // lights
  scene.add(new THREE.AmbientLight(0x56608a,.8));
  const ch=new THREE.PointLight(0xffd9a0,130,34,1.5);ch.position.set(0,6.4,0);ch.castShadow=true;ch.shadow.mapSize.set(1024,1024);ch.shadow.bias=-.002;ch.shadow.normalBias=.05;scene.add(ch);flick.push([ch,130,.5]);
  cyl(.03,.03,.95,0,7.48,0,gold,8);
  for(const[r,y,n]of[[1.6,0,16],[1,-.5,10],[.5,-.9,6]]){const t=new THREE.Mesh(new THREE.TorusGeometry(r,.06,8,32),gold);t.rotation.x=Math.PI/2;t.position.set(0,7+y,0);scene.add(t);
    for(let i=0;i<n;i++){const a=i/n*6.283,x=Math.cos(a)*r,z=Math.sin(a)*r;cyl(.035,.035,.25,x,7+y+.15,z,cream,8);ball(.045,x,7+y+.33,z,flame);const d=new THREE.Mesh(new THREE.OctahedronGeometry(.07),M({color:0xfff2d0,transparent:true,opacity:.75,roughness:.05,emissive:0x443322}));d.position.set(x,7+y-.18,z);d.scale.y=2;scene.add(d);}}
  for(const[x,z]of[[-9.5,-6],[9.5,-6],[-9.5,8],[9.5,8]]){const s=Math.sign(x),l=new THREE.PointLight(0xffb060,24,14,1.8);l.position.set(x,3.4,z);scene.add(l);flick.push([l,24,1]);box(.15,.3,.15,s*9.85,3.2,z,gold,false,false);ball(.07,s*9.7,3.5,z,flame);}
  const win=new THREE.PointLight(0x5a7cff,28,22);win.position.set(0,6,-12);scene.add(win);
  const I=(id,x,y,z,label)=>interactables.push({id,pos:new THREE.Vector3(x,y,z),label});
  I('letter',0,1,4,'Read letter on table');I('book',8.9,1.5,-3,'Inspect bookshelf');I('portrait',4.2,4,-13.4,'Examine the Empress portrait');
  I('safe',9.6,1.6,3,'Open wall safe');I('door',0,3.6,-13,'Study door');I('statue',-8.8,1.6,-2,'Examine fireplace mantel');I('map',0,3.9,-20.1,'Examine the map on the desk');
  const groundY=(x,z)=>{if(z<-11.6)return 3;if(z<-5&&Math.abs(x)<3)return Math.min(3,.3*(Math.floor((-5-z)/.6)+1));return 0;};
  const update=t=>{flick.forEach(([l,b,a],i)=>{l.intensity=b*(1+.05*a*(Math.sin(t*9+i*2)+Math.sin(t*23+i)*.5));});safe.angle+=(safe.target-safe.angle)*.06;sd.rotation.y=safe.angle;door.rotation.y+=((door.userData.target||0)-door.rotation.y)*.06;};
  return{colliders,interactables,groundY,door,update,safe};
}
