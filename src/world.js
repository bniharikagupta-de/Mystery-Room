import * as THREE from 'three';
export function buildWorld(scene){
  const colliders=[],interactables=[];
  const M=(c,r=.6,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
  const wood=M(0x3a1f12,.5),gold=M(0xd4af37,.3,.8),wall=M(0x8a6a45,.8),marble=M(0xcfc6b4,.15,.1),red=M(0x6b0f1a,.9);
  const box=(w,h,d,x,y,z,m,col=true)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;scene.add(o);if(col){o.userData.box=new THREE.Box3().setFromObject(o);colliders.push(o.userData.box);}return o;};
  scene.background=new THREE.Color(0x07090f);scene.fog=new THREE.Fog(0x07090f,18,40);
  box(20,.2,28,0,-.1,-1,marble,false);box(6,.02,14,0,.01,4,red,false);
  box(20,8,.4,0,4,-14.5,wall);box(20,8,.4,0,4,12.2,wall);box(.4,8,28,-10.2,4,-1,wall);box(.4,8,28,10.2,4,-1,wall);box(20,.3,28,0,8.1,-1,M(0x5a4630),false);
  for(let i=0;i<10;i++)box(6,.3*(i+1),.6,0,.15*(i+1),-5-i*.6-.3,i%2?wood:M(0xd8cfbb,.5),false);
  box(20,3,2.4,0,1.5,-12.8,M(0x4a2f1c),false);box(7,3,2.4,6.5,1.5,-12.8,wood);box(7,3,2.4,-6.5,1.5,-12.8,wood);
  for(const s of[-3.1,3.1])box(.15,1,6.4,s,2,-8.3,wood,false);
  box(1.6,.9,1.6,0,.45,4,wood);box(.3,.6,.3,0,1.2,4,M(0xf5f0e6,.4),false);
  box(2.4,2.4,.8,-8.8,1.2,-2,M(0x6e6258));box(.2,.2,.2,-8.8,2.5,-2,gold,false);
  for(const z of[3,-1])box(1.2,.8,2.4,-8.6,.4,z+2,M(0x6a3a2a,.8));
  box(.9,2.6,3,9.4,1.3,-3,wood);box(.4,4,.4,-5,2,-8,M(0xcfc6b4));box(.4,4,.4,5,2,-8,M(0xcfc6b4));
  box(2,2.6,.1,0,5,-14.2,M(0x2a1a10),false);box(1.7,2.3,.05,0,5,-14.12,M(0x1a2a4a),false);
  const door=box(2.2,3.2,.3,0,4.6,-14.2,M(0x2b1608));door.add(new THREE.Mesh(new THREE.SphereGeometry(.1),gold));
  box(2.8,3,.6,-5,1.5,11.7,wood);box(.8,.8,.5,9.6,1.6,3,M(0x222831,.3,.9));
  scene.add(new THREE.AmbientLight(0x404a70,.55));
  const chand=new THREE.PointLight(0xffd9a0,90,30,1.6);chand.position.set(0,7,0);scene.add(chand);
  const cm=new THREE.Mesh(new THREE.TorusGeometry(1,.08,8,24),gold);cm.rotation.x=Math.PI/2;cm.position.set(0,7,0);scene.add(cm);
  for(const[x,z]of[[-9.5,-6],[9.5,-6],[-9.5,6],[9.5,6],[0,10]]){const l=new THREE.PointLight(0xffb060,22,14,1.8);l.position.set(x,3.2,z);scene.add(l);}
  const win=new THREE.PointLight(0x5a7cff,25,20);win.position.set(0,6,-12);scene.add(win);
  const I=(id,x,y,z,label)=>interactables.push({id,pos:new THREE.Vector3(x,y,z),label});
  I('letter',0,1,4,'Read letter on table');I('book',-5,1.5,11,'Inspect bookshelf');I('portrait',0,3.5,-13.5,'Examine portrait');
  I('safe',9.6,1.6,3,'Open wall safe');I('door',0,3.6,-13,'Study door');I('statue',-8.8,1.6,-2,'Examine fireplace mantel');
  const groundY=(x,z)=>{if(z<-11.6)return 3;if(z<-5&&Math.abs(x)<3)return Math.min(3,.3*(Math.floor((-5-z)/.6)+1));return 0;};
  return{colliders,interactables,groundY,door};
}
