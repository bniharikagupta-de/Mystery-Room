let ctx,vol=.5;const A=()=>ctx||(ctx=new AudioContext());
export const setVol=v=>{vol=+v;};
export function beep(f=440,d=.15,type='sine',g=.15){try{const c=A(),o=c.createOscillator(),n=c.createGain();o.type=type;o.frequency.value=f;n.gain.value=Math.max(g*vol,.0002);n.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.connect(n).connect(c.destination);o.start();o.stop(c.currentTime+d);}catch(e){}}
export const step=()=>beep(90+Math.random()*30,.06,'triangle',.2);export const pickup=()=>{beep(660,.1);setTimeout(()=>beep(880,.15),90);};
export const door=()=>beep(70,.5,'sawtooth',.2);export const fail=()=>beep(150,.3,'square',.1);export const win=()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.4),i*140));
