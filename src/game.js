import * as THREE from 'three';
import * as S from './audio.js';
export class Game{
  constructor(world,player){this.w=world;this.p=player;this.inv=[];this.journal=[];this.flags={};this.done=false;this.cur=null;this.ui={msg:document.getElementById('msg'),obj:document.getElementById('obj'),prompt:document.getElementById('prompt')};this.objective('Investigate the hall. Empress Navier left something behind.');
    addEventListener('keydown',e=>{if(e.code==='KeyE')this.interact();});}
  say(t){const m=this.ui.msg;m.textContent=t;m.style.display='block';clearTimeout(this.tm);this.tm=setTimeout(()=>m.style.display='none',6000);}
  objective(t){this.ui.obj.textContent='◆ '+t;const k=document.getElementById('task');k.classList.remove('pulse');void k.offsetWidth;k.classList.add('pulse');}
  give(i){this.inv.push(i);S.pickup();}
  near(){let b=null,bd=2.3;const c=this.p.pos.clone();c.y+=1;for(const i of this.w.interactables){const d=i.pos.distanceTo(c);if(d<bd){bd=d;b=i;}}return b;}
  tick(){this.cur=this.near();this.ui.prompt.textContent=this.cur&&!this.done?`[E] ${this.cur.label}`:'';}
  clue(id,txt,digit,obj){if(!this.flags[id]){this.flags[id]=1;this.give(`Clue: digit ${digit} (${id})`);this.journal.push(txt);this.p.cine={t:0,focus:this.cur.pos.clone()};setTimeout(()=>this.p.cine=null,2800);this.objective(['','Something is hidden in this hall. Keep looking — not everything is on the surface.','A pattern is forming… but one piece is still missing.','Numbers mean nothing alone. Find what they protect.'][['letter','book','portrait'].filter(k=>this.flags[k]).length]);}this.say(txt);}
  interact(){const n=this.cur;if(!n||this.done)return;const f=this.flags;
    if(n.id==='letter')this.clue('letter','Letter: "The Empress hid her fortune. The first number is where the guests are welcomed — SEVEN lamps burn by the door."',7,'Find the other two digits: the bookshelf on the east wall and the portrait by the study door.');
    else if(n.id==='book')this.clue('book','Ledger in the bookshelf: "Three generations. Three heirs. THREE is the family number."',3,'One digit left: the portrait.');
    else if(n.id==='portrait')this.clue('portrait','Behind the portrait plate: "Nine candles for the nine years she was gone." — NINE.',9,'Open the wall safe on the east wall.');
    else if(n.id==='statue')this.say('Engraved on the mantel: "Order of discovery: letter, book, portrait."');
    else if(n.id==='safe'){const sf=this.w.safe;if(f.key)return this.say('The safe is empty.');
      if(f.safeOpen){f.key=1;sf.key.visible=false;sf.light.intensity=0;n.label='Safe (empty)';this.give('Study Key');this.journal.push('Opened the safe (739) and took the Study Key.');this.objective('A locked door awaits at the top of the stairs.');return this.say('You take the brass Study Key.');}
      if(!(f.letter&&f.book&&f.portrait)){S.fail();return this.say('A 3-digit combination lock. You have not found all the clues yet.');}
      this.keypad(c=>{if(c==='739'){f.safeOpen=1;sf.target=-1.9;sf.key.visible=true;sf.light.intensity=7;n.label='Take the Study Key';this.objective('Something lies inside the safe.');this.p.cine={t:0,focus:n.pos.clone()};setTimeout(()=>this.p.cine=null,2800);S.door();this.say('The safe swings open. A brass key lies inside.');}else{S.fail();this.say('Wrong code.');}});}
    else if(n.id==='door'){if(f.doorOpen)return this.say('The study door stands open.');if(!f.key){S.fail();return this.say('Locked. You need a key.');}f.doorOpen=1;this.w.door.userData.target=1.6;this.w.colliders.splice(this.w.colliders.indexOf(this.w.door.userData.box),1);S.door();this.objective('The study holds what the Empress hid.');this.say('The lock turns. The door swings open.');}
    else if(n.id==='map'){if(f.map)return;f.map=1;this.done=true;this.objective('Chapter 1 complete.');this.say('A hand-drawn map marks an estate beyond the hills… CHAPTER 1 COMPLETE.');S.win();this.journal.push('Chapter 1 complete. The map points to an abandoned estate.');this.p.cine={t:0,focus:n.pos.clone()};setTimeout(()=>this.p.cine=null,3500);setTimeout(()=>this.onComplete&&this.onComplete(),4200);}}
  keypad(cb){this.modal=true;try{document.exitPointerLock();}catch(e){}const k=document.getElementById('keypad'),i=document.getElementById('kin');k.hidden=false;i.value='';i.focus();
    const done=v=>{k.hidden=true;this.modal=false;try{document.getElementById('c').requestPointerLock();}catch(e){}if(v!==null)cb(v);};
    i.oninput=()=>{i.value=i.value.replace(/\D/g,'');};document.getElementById('kok').onclick=()=>done(i.value);document.getElementById('kcancel').onclick=()=>done(null);
    i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')done(i.value);if(e.key==='Escape')done(null);};}
  panel(k){const a=k==='inv'?this.inv:this.journal;return a.length?a.map(i=>'• '+i).join('<br><br>'):'Nothing yet.';}
}
