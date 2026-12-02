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
let started=false,ch1Done=false;
function startGame(){$('menu').hidden=true;$('lobby').hidden=true;$('hud').hidden=false;playing=true;paused=false;lock();S.beep(300,.3);if(!started){started=true;game.say('WASD move · Mouse look · E interact · V camera · J journal · Esc pause');}}
$('start').onclick=startGame;
const CH=['The Golden Mansion','The Abandoned Estate','The Forgotten Facility','The Final Secret'];
const LOCK='<svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#d4af37" stroke-width="1.6"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1.4" fill="#d4af37"/></svg>';
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600);}
function showLobby(){playing=false;paused=false;$('pause').hidden=true;$('hud').hidden=true;$('menu').hidden=true;try{document.exitPointerLock();}catch(e){}$('lobby').hidden=false;
  $('lbProg').textContent='Unlocked 1 / 4 · Completed '+(ch1Done?1:0)+' / 4';
  $('cards').innerHTML=CH.map((name,i)=>i===0?`<div class="card open"><div class="photo p1"></div><div class="cn">CHAPTER 01</div><div class="ct">${name}</div><div class="st">${ch1Done?'✔ COMPLETED':started?'IN PROGRESS':'NEW CASE'}</div><button class="go">${ch1Done?'REPLAY':started?'RESUME':'START'}</button></div>`
   :`<div class="card locked" data-n="${i+1}"><div class="photo p${i+1}"><div class="lk">${LOCK}<span>LOCKED</span></div></div><div class="cn">CHAPTER 0${i+1}</div><div class="ct">${name}</div><div class="st">???</div></div>`).join('');
  document.querySelectorAll('.card.locked').forEach(el=>el.onclick=()=>{toast(ch1Done?'Chapter '+el.dataset.n+' is still sealed — coming soon.':'Locked. Finish Chapter 1 first.');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');});
  document.querySelector('.card.open .go').onclick=()=>{if(ch1Done){location.hash='#chapter1';location.reload();}else startGame();};}
$('lbBack').onclick=()=>{$('lobby').hidden=true;$('menu').hidden=false;};$('lobbyBtn').onclick=showLobby;$('pLobby').onclick=showLobby;
game.onComplete=()=>{ch1Done=true;showLobby();};
if(location.hash==='#chapter1'){history.replaceState(null,'',location.pathname);startGame();}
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
