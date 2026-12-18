// PEKING CLASH audio — WebAudio synth percussion band （锣鼓经）, zero audio files.
// Drum = pitch-dropping sine + skin noise; gong/cymbals = inharmonic metal
// partials + filtered noise; woodblock （梆子） = short high knock.
(function (root) {
'use strict';
var ctx=null, muted=false;
function ac(){ if(!ctx){ try{ ctx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} }
  if(ctx&&ctx.state==='suspended') ctx.resume(); return ctx; }
function tone(f,dur,type,vol,when,slide){
  if(muted) return; var c=ac(); if(!c) return;
  var t=c.currentTime+(when||0), o=c.createOscillator(), g=c.createGain();
  o.type=type||'sine'; o.frequency.setValueAtTime(f,t);
  if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+dur);
  g.gain.setValueAtTime(vol||0.12,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+dur+0.02);
}
function noise(dur,vol,when,fc,ftype,slideTo){
  if(muted) return; var c=ac(); if(!c) return;
  var t=c.currentTime+(when||0), len=Math.max(1,c.sampleRate*dur|0),
      buf=c.createBuffer(1,len,c.sampleRate), d=buf.getChannelData(0);
  for(var i=0;i<len;i++) d[i]=(Math.random()*2-1)*(1-i/len);
  var src=c.createBufferSource(); src.buffer=buf;
  var g=c.createGain(); g.gain.setValueAtTime(vol||0.15,t);
  g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  var f=c.createBiquadFilter(); f.type=ftype||'lowpass'; f.frequency.setValueAtTime(fc||900,t);
  if(slideTo) f.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  src.connect(f); f.connect(g); g.connect(c.destination); src.start(t);
}
/* 板鼓/堂鼓： membrane thump */
function drum(big,when,vol){
  tone(big?150:185,0.22,'sine',vol||(big?0.34:0.24),when,big?-95:-110);
  noise(0.07,0.1,when,1400);
}
/* 大锣/小锣： inharmonic partials, slow bloom decay */
function gong(big,when,vol){
  var base=big?98:196, v=vol||(big?0.2:0.12), dur=big?1.5:0.8;
  [1,1.48,2.09,2.94,4.2].forEach(function(m,i){
    tone(base*m*(1+(Math.random()-0.5)*0.004),dur*(1-i*0.13),'sine',v/(i+1),when);
  });
  noise(dur*0.5,v*0.35,when,2600,'bandpass');
}
/* 钹： bright clash, fast decay */
function cymbal(when,vol){
  noise(0.32,vol||0.14,when,6200,'highpass');
  [5230,7410,9870].forEach(function(f){ tone(f,0.18,'square',0.012,when); });
}
/* 梆子 woodblock knock */
function knock(when,hi){ tone(hi?1560:1180,0.055,'triangle',0.16,when,-420); noise(0.03,0.05,when,3200); }
/* 水袖/刀光 whoosh: bandpass sweep up */
function whoosh(when){ noise(0.22,0.16,when,500,'bandpass',3400); }
var S={
  /* 出牌：鼓点 + 小钹，连打越高鼓越密 */
  play:function(chain){ drum(false,0,0.2); knock(0.02,chain%2===0);
    if(chain>=2) cymbal(0.03,0.08+Math.min(0.08,chain*0.015)); },
  /* 登场亮相：鼓 + 小锣 */
  summon:function(){ drum(true,0,0.26); gong(false,0.05,0.1); },
  /* 命中：鼓重击 + 钹；重击加 大锣 */
  hit:function(big){ drum(true,0,big?0.42:0.3); cymbal(0,big?0.2:0.12);
    if(big) gong(true,0.02,0.16); },
  slash:function(){ whoosh(0); },
  death:function(){ gong(true,0,0.18); drum(true,0.06,0.2); },
  /* 润腔：京胡式五声音阶滑音 */
  heal:function(){ tone(587,0.22,'triangle',0.1,0,120); tone(880,0.3,'triangle',0.1,0.11,60); },
  /* 连打爆发：鼓滚奏 + 钹 */
  chain:function(n){ for(var i=0;i<4;i++) drum(false,i*0.055,0.14+i*0.05);
    cymbal(0.24,0.16); knock(0.24,true); },
  /* 回合切换锣鼓点：大锣-鼓-钹 （急急风收头） */
  tide:function(){ gong(true,0,0.14); drum(true,0.16,0.26); cymbal(0.3,0.12); knock(0.3,true); },
  foeTurn:function(){ knock(0,false); knock(0.13,false); drum(false,0.26,0.2); },
  battleStart:function(){ gong(true,0,0.22); drum(true,0.22,0.3); cymbal(0.4,0.16); },
  /* 谢幕锣鼓齐鸣 */
  win:function(){ gong(true,0,0.2); [0,0.18,0.36,0.54].forEach(function(w,i){
      drum(i%2===0,w+0.1,0.28); knock(w+0.1,i%2===0); });
    cymbal(0.85,0.2); gong(false,0.85,0.14); },
  lose:function(){ gong(true,0,0.18); gong(true,0.7,0.1); drum(true,1.3,0.14); },
  click:function(){ knock(0,true); },
  toggle:function(){ muted=!muted; return muted; },
  isMuted:function(){ return muted; }
};
root.TLAudio=S;
})(typeof window!=='undefined'?window:globalThis);
