import * as THREE from 'three';
import {buildWorld} from './world.js';import {Player} from './player.js';import {Game} from './game.js';import * as S from './audio.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
const $=id=>document.getElementById(id);
const r=new THREE.WebGLRenderer({canvas:$('c'),antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(70,1,.1,100);
const world=buildWorld(scene),player=new Player(scene,world,cam),game=new Game(world,player);
const comp=new EffectComposer(r);comp.addPass(new RenderPass(scene,cam));comp.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.45,.6,.85));comp.addPass(new OutputPass());
const rs=()=>{r.setSize(innerWidth,innerHeight);comp.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();};addEventListener('resize',rs);rs();
const info={controls:'WASD move · Shift sprint · Space jump · Mouse look · E interact · V camera (3rd / 1st / cinematic) · I inventory · J journal · Esc pause',
about:'An original investigation game. Explore the Golden Mansion, gather clues, crack the safe, unlock the study.',chapters:'01 The Golden Mansion — playable<br>02 The Abandoned Estate — locked<br>03 The Forgotten Facility — locked<br>04 The Final Secret — locked'};
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const p=$('panel');p.hidden=false;p.innerHTML=info[b.dataset.p]+'<br><small style="opacity:.6">(click to close)</small>';});
$('panel').onclick=function(){this.hidden=true;};
let playing=false,paused=false;
const lock=()=>{try{$('c').requestPointerLock();}catch(e){}};
$('c').addEventListener('click',()=>{if(playing&&!paused&&!game.modal&&!document.pointerLockElement)lock();});
$('start').onclick=()=>{$('menu').hidden=true;$('hud').hidden=false;playing=true;lock();S.beep(300,.3);};
const pause=v=>{paused=v;$('pause').hidden=!v;if(v)document.exitPointerLock();else lock();};
$('resume').onclick=()=>pause(false);
$('exit').onclick=()=>{$('menu').hidden=true;$('bye').hidden=false;try{window.close();}catch(e){}};
$('back').onclick=()=>{$('bye').hidden=true;$('menu').hidden=false;};
$('quit').onclick=()=>{paused=false;playing=false;$('pause').hidden=true;$('hud').hidden=true;document.exitPointerLock();$('bye').hidden=false;};$('vol').oninput=e=>S.setVol(e.target.value);
document.querySelectorAll('[data-p2]').forEach(b=>b.onclick=()=>{$('panel2').innerHTML=game.panel(b.dataset.p2);});
addEventListener('keydown',e=>{if(!playing)return;if(e.code==='Escape')pause(!paused);if(e.code==='KeyI'||e.code==='KeyJ'){pause(true);$('panel2').innerHTML=game.panel(e.code==='KeyI'?'inv':'jour');}});
const names=['Third-person','First-person','Cinematic'];const clock=new THREE.Clock();let st=0;
(function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05);
  if(playing&&!paused&&!game.modal){player.update(dt,!!player.cine);game.tick();st+=dt;if(player.walk&&st>(player.keys.ShiftLeft?.28:.45)){st=0;S.step();}$('cam').textContent='[V] '+names[player.mode];}
  else if(!playing){cam.position.set(Math.sin(clock.elapsedTime*.1)*6,3,10);cam.lookAt(0,3,-8);}
  world.update(clock.elapsedTime);comp.render();})();
