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
about:'A mystery inspired by the world of an empress who walked away. Explore the Golden Mansion, gather clues, crack the safe, unlock the study.',chapters:'01 The Golden Mansion — playable<br>02 The Abandoned Estate — locked<br>03 The Forgotten Facility — locked<br>04 The Final Secret — locked'};
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const p=$('panel');p.hidden=false;p.innerHTML=info[b.dataset.p]+'<br><small style="opacity:.6">(click to close)</small>';});
$('panel').onclick=function(){this.hidden=true;};
let playing=false,paused=false;
const lock=()=>{try{$('c').requestPointerLock();}catch(e){}};
$('c').addEventListener('click',()=>{if(playing&&!paused&&!game.modal&&!document.pointerLockElement)lock();});
let intro=null;
const STORY=[
 {w:'NARRATOR',t:'The Golden Mansion — once the private residence of Empress Navier of the Eastern Empire. Nine years ago, on the night she signed away her marriage to Emperor Sovieshu, the Empress vanished.',pos:[-2,2.2,11.6],look:[0,2.4,0]},
 {w:'NARRATOR',t:'No body. No farewell. Only an empty house and a fortune that was never found. The palace closed the case, and the doors were sealed.',pos:[1.8,1.9,5.5],look:[0,1.5,9]},
 {w:'INSPECTOR NIHARIKA',t:'Yesterday, an unsigned letter reached my desk. One line only: “The truth is still inside the house.”',pos:[.55,1.85,7.7],look:[0,1.8,9]},
 {w:'INSPECTOR NIHARIKA',t:'Empress Navier paid for my training when no one else believed in me. If she left something behind, she deserves to be found — and I owe her that.',pos:[-.9,1.9,7.4],look:[0,1.7,9]},
 {w:'INSPECTOR NIHARIKA',t:'Every room holds a secret. I only need to find the first clue.',pos:[.7,2.2,10.8],look:[0,3,-6]}];
function typeText(t){clearInterval(intro.tm);const el=$('stxt');el.textContent='';let k=0;intro.full=t;intro.typing=true;intro.tm=setInterval(()=>{el.textContent=t.slice(0,++k);if(k>=t.length){clearInterval(intro.tm);intro.typing=false;}},22);}
function showPage(){const p=STORY[intro.i];$('spk').textContent=p.w;typeText(p.t);intro.pos=new THREE.Vector3(...p.pos);intro.target=new THREE.Vector3(...p.look);}
function endIntro(){clearInterval(intro.tm);intro=null;$('story').hidden=true;$('hud').hidden=false;playing=true;paused=false;lock();game.objective('Search the hall. Find the first clue.');game.say('WASD move · Mouse look · E interact · V camera · J journal · Esc pause');}
function nextPage(){if(intro.typing){clearInterval(intro.tm);$('stxt').textContent=intro.full;intro.typing=false;return;}if(++intro.i>=STORY.length)return endIntro();showPage();}
function playIntro(){playing=false;$('hud').hidden=true;$('story').hidden=false;player.mesh.position.copy(player.pos);player.mesh.rotation.y=player.yaw;player.mesh.visible=true;
  const f=STORY[0];intro={i:0,look:new THREE.Vector3(...f.look)};cam.position.set(...f.pos);showPage();}
function introTick(){cam.position.lerp(intro.pos,.03);intro.look.lerp(intro.target,.05);cam.lookAt(intro.look);}
addEventListener('keydown',e=>{if(!intro)return;if(e.code==='Enter')nextPage();else if(e.code==='Escape')endIntro();});
let started=false,ch1Done=false;
function startGame(){$('menu').hidden=true;$('lobby').hidden=true;S.beep(300,.3);if(!started){started=true;playIntro();return;}$('hud').hidden=false;playing=true;paused=false;lock();}
$('start').onclick=startGame;
const CH=['The Golden Mansion','The Abandoned Estate','The Forgotten Facility','The Final Secret'];
const LOCK='<svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#d4af37" stroke-width="1.6"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1.4" fill="#d4af37"/></svg>';
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600);}
function showLobby(){playing=false;paused=false;$('pause').hidden=true;$('hud').hidden=true;$('menu').hidden=true;try{document.exitPointerLock();}catch(e){}$('lobby').hidden=false;
  $('lbProg').textContent='Unlocked 1 / 4 · Completed '+(ch1Done?1:0)+' / 4';
  $('cards').innerHTML=CH.map((name,i)=>i===0?`<div class="card open"><div class="photo p1"></div><div class="cn">CHAPTER 01</div><div class="ct">${name}</div><div class="st">${ch1Done?'✔ COMPLETED':started?'IN PROGRESS':'NEW CASE'}</div><button class="go">${ch1Done?'REPLAY':started?'RESUME':'START'}</button>${ch1Done?'<button class="go" id="cf">CASE FILE</button>':''}</div>`
   :`<div class="card locked" data-n="${i+1}"><div class="photo p${i+1}"><div class="lk">${LOCK}<span>LOCKED</span></div></div><div class="cn">CHAPTER 0${i+1}</div><div class="ct">${name}</div><div class="st">???</div></div>`).join('');
  document.querySelectorAll('.card.locked').forEach(el=>el.onclick=()=>{toast(ch1Done?'Chapter '+el.dataset.n+' is still sealed — coming soon.':'Locked. Finish Chapter 1 first.');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');});
  document.querySelector('.card.open .go').onclick=()=>{if(ch1Done){location.hash='#chapter1';location.reload();}else startGame();};if($('cf'))$('cf').onclick=showEpilogue;}
$('lbBack').onclick=()=>{$('lobby').hidden=true;$('menu').hidden=false;};$('lobbyBtn').onclick=showLobby;$('pLobby').onclick=showLobby;
const EPI='<p>The letter, the safe and the sealed study all told the same story: Empress Navier never ran. On the night she signed the divorce decree, she discovered that the court records had been quietly altered and that her fortune was being drained in her own name. She hid the proof — and her way out — where only a patient investigator would find it.</p><p>Niharika’s report reached the Eastern court within the week. The case Emperor Sovieshu’s ministers had closed nine years ago was reopened, and the capital began to whisper a different rumour: the Empress was not dead. She had crossed the western border and begun a new life — and a new marriage — far beyond their reach.</p><p>The hand-drawn map pointed to an estate no official record admitted existed. Someone wanted it forgotten. Niharika packed her notebook that night. <b>Chapter 2 — The Abandoned Estate</b> remains sealed… for now.</p>';
function showEpilogue(){$('epitxt').innerHTML=EPI;$('epi').hidden=false;}
$('epiOk').onclick=()=>{$('epi').hidden=true;};
game.onComplete=()=>{ch1Done=true;showLobby();showEpilogue();};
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
  else if(intro){introTick();}else if(!playing){cam.position.set(Math.sin(clock.elapsedTime*.1)*6,3,10);cam.lookAt(0,3,-8);}
  world.update(clock.elapsedTime);comp.render();})();
