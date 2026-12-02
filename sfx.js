/* A Better Muslim - UI sound effects, synthesized with WebAudio.
   No audio files, no third-party assets. Kid-friendly, short, pleasant.
   Autoplay-safe: the AudioContext is created/resumed on the first user gesture. */
(function(){
let ctx=null,master=null,enabled=true;
function ac(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;ctx=new AC();master=ctx.createGain();master.gain.value=0.5;master.connect(ctx.destination)}if(ctx.state==="suspended")ctx.resume();return ctx}
function unlock(){if(ctx&&ctx.state==="suspended")ctx.resume()}
window.addEventListener("pointerdown",unlock,{passive:true});
window.addEventListener("keydown",unlock);
function note(f,t0,dur,type,g,slideTo){const c=ac();if(!c||!enabled)return;const o=c.createOscillator(),v=c.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t0);if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t0+dur);v.gain.setValueAtTime(0.0001,t0);v.gain.linearRampToValueAtTime(g||0.25,t0+0.008);v.gain.exponentialRampToValueAtTime(0.0001,t0+dur);o.connect(v);v.connect(master);o.start(t0);o.stop(t0+dur+0.05)}
function now(){const c=ac();return c?c.currentTime:0}
const SFX={
 setEnabled(b){enabled=!!b},
 tap(){const t=now();note(660,t,0.06,"sine",0.12)},
 correct(){const t=now();note(988,t,0.09,"triangle",0.22);note(1319,t+0.08,0.22,"triangle",0.22)},
 wrong(){const t=now();note(196,t,0.16,"triangle",0.16,165);note(147,t+0.12,0.2,"triangle",0.12)},
 combo(){const t=now();[1047,1319,1568,2093].forEach((f,i)=>note(f,t+i*0.055,0.12,"triangle",0.18))},
 levelup(){const t=now();[523,659,784,1047,1319].forEach((f,i)=>note(f,t+i*0.07,0.16,"triangle",0.2));note(2093,t+0.38,0.3,"sine",0.12)},
 complete(){const t=now();[523,659,784].forEach((f,i)=>note(f,t+i*0.09,0.14,"triangle",0.2));note(1047,t+0.27,0.35,"triangle",0.22);note(1319,t+0.32,0.4,"sine",0.14)},
 badge(){const t=now();[1568,1976,2637].forEach((f,i)=>note(f,t+i*0.06,0.18,"sine",0.16));note(3136,t+0.2,0.3,"sine",0.1)}
};
window.SFX=SFX;
})();
