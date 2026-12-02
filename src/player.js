import * as THREE from 'three';
export class Player{
  constructor(scene,world,cam){this.w=world;this.cam=cam;this.pos=new THREE.Vector3(0,0,9);this.vy=0;this.yaw=0;this.pitch=0;this.mode=0;this.keys={};this.t=0;this.walk=false;this.cine=null;
    const g=this.mesh=new THREE.Group(),M=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
    const jacket=new THREE.Mesh(new THREE.CapsuleGeometry(.3,.8,6,12),M(0x101c3c,.4));jacket.position.y=1.1;
    const head=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),M(0xb98560,.6));head.position.y=1.85;
    const hair=new THREE.Mesh(new THREE.SphereGeometry(.22,16,12),M(0x050505,.3));hair.position.set(0,1.9,.04);
    const tail=new THREE.Mesh(new THREE.CapsuleGeometry(.07,.5,4,8),M(0x050505,.3));tail.position.set(0,1.75,.3);tail.rotation.x=-.5;
    this.legs=[0,1].map(i=>{const l=new THREE.Mesh(new THREE.CapsuleGeometry(.11,.6,4,8),M(0x15151c,.7));l.position.set(i?.15:-.15,.45,0);return l;});
    const eL=new THREE.Mesh(new THREE.SphereGeometry(.03,8,8),M(0x050505,.2)),eR=eL.clone(),bd=new THREE.Mesh(new THREE.SphereGeometry(.018,8,8),M(0xaa1020,.4));eL.position.set(-.07,1.87,-.185);eR.position.set(.07,1.87,-.185);bd.position.set(0,1.93,-.19);g.add(jacket,head,hair,tail,eL,eR,bd,...this.legs);scene.add(g);
    addEventListener('keydown',e=>{this.keys[e.code]=1;if(e.code==='KeyV')this.mode=(this.mode+1)%3;});addEventListener('keyup',e=>this.keys[e.code]=0);
    addEventListener('mousemove',e=>{if(document.pointerLockElement){this.yaw-=e.movementX*.0025;this.pitch=Math.max(-1.2,Math.min(1.2,this.pitch-e.movementY*.0025));}});}
  collide(){const p=this.pos,r=.4;for(const b of this.w.colliders){if(b.max.y<=p.y+.35||b.min.y>p.y+1.8)continue;
    const cx=Math.max(b.min.x,Math.min(p.x,b.max.x)),cz=Math.max(b.min.z,Math.min(p.z,b.max.z));let dx=p.x-cx,dz=p.z-cz,d=Math.hypot(dx,dz);
    if(d<r){if(d<1e-4){dx=1;dz=0;d=1;}p.x=cx+dx/d*r;p.z=cz+dz/d*r;}}}
  clampCam(){const q=this.cam.position,s=this.pos.z<-14.9,X=s?4.6:9.5,c=(v,a,b)=>Math.max(a,Math.min(b,v));q.x=c(q.x,-X,X);q.z=c(q.z,s?-22.3:-13.7,s?-14.9:11.5);q.y=c(q.y,.4,s?6.9:7.4);}
  update(dt,frozen){const k=this.keys,s=Math.sin(this.yaw),c=Math.cos(this.yaw);let f=(k.KeyW?1:0)-(k.KeyS?1:0),rt=(k.KeyD?1:0)-(k.KeyA?1:0);
    if(frozen){f=rt=0;}const sp=(k.ShiftLeft?6.5:3.4)*dt,l=Math.hypot(f,rt)||1;this.walk=!!(f||rt);
    this.pos.x+=(-s*f+c*rt)/l*sp;this.pos.z+=(-c*f-s*rt)/l*sp;this.collide();
    const gy=this.w.groundY(this.pos.x,this.pos.z);this.vy-=20*dt;this.pos.y+=this.vy*dt;
    if(this.pos.y<=gy){this.pos.y=gy;this.vy=0;if(k.Space&&!frozen)this.vy=6;}
    this.t+=dt*(k.ShiftLeft?12:8)*(this.walk?1:0);this.legs.forEach((l,i)=>l.rotation.x=Math.sin(this.t+i*Math.PI)*.7);
    const m=this.mesh;m.position.copy(this.pos);m.rotation.y=this.yaw;m.visible=this.mode!==1;
    const eye=this.pos.clone();eye.y+=1.65;
    if(this.cine){const t=this.cine.t+=dt,a=this.cine.focus;const b=Math.atan2(-a.x,-a.z)+Math.sin(t*.7)*.6;this.cam.position.set(a.x+Math.sin(b)*3.4,a.y+.9,a.z+Math.cos(b)*3.4);this.clampCam();this.cam.lookAt(a);return;}
    if(this.mode===1){this.cam.position.lerp(eye,.5);this.cam.rotation.set(this.pitch,this.yaw,0,'YXZ');}
    else if(this.mode===0){const d=new THREE.Vector3(Math.sin(this.yaw)*3.2*Math.cos(this.pitch),Math.sin(this.pitch)*3+.9,Math.cos(this.yaw)*3.2*Math.cos(this.pitch));
      this.cam.position.lerp(eye.clone().add(d),.2);this.clampCam();this.cam.lookAt(eye.x,eye.y-.1,eye.z);}
    else{this.cam.position.lerp(new THREE.Vector3(Math.max(-9,Math.min(9,eye.x+6)),Math.min(7,eye.y+3),Math.max(-13,Math.min(11,eye.z+9))),.03);this.clampCam();this.cam.lookAt(eye);}}
}
