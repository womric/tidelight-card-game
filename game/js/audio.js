// TIDELIGHT audio — WebAudio synth, zero audio files.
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
function noise(dur,vol,when){
  if(muted) return; var c=ac(); if(!c) return;
  var t=c.currentTime+(when||0), len=c.sampleRate*dur, buf=c.createBuffer(1,len,c.sampleRate),
      d=buf.getChannelData(0);
  for(var i=0;i<len;i++) d[i]=(Math.random()*2-1)*(1-i/len);
  var src=c.createBufferSource(); src.buffer=buf;
  var g=c.createGain(); g.gain.setValueAtTime(vol||0.15,t);
  g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  var f=c.createBiquadFilter(); f.type='lowpass'; f.frequency.value=900;
  src.connect(f); f.connect(g); g.connect(c.destination); src.start(t);
}
var S={
  play:function(chain){ tone(420+chain*70,0.14,'triangle',0.12,0,180); },
  summon:function(){ tone(300,0.18,'sine',0.14,0,220); noise(0.12,0.05); },
  hit:function(big){ noise(big?0.28:0.16,big?0.28:0.16); tone(big?90:140,0.2,'square',0.08,0,-60); },
  death:function(){ tone(520,0.35,'sawtooth',0.07,0,-380); },
  heal:function(){ tone(660,0.2,'sine',0.1); tone(880,0.25,'sine',0.1,0.1); },
  chain:function(n){ tone(600+n*110,0.16,'triangle',0.14); tone(900+n*110,0.2,'triangle',0.1,0.07); },
  tide:function(){ noise(0.7,0.08); tone(196,0.6,'sine',0.06,0,60); },
  win:function(){ [523,659,784,1047].forEach(function(f,i){tone(f,0.4,'triangle',0.14,i*0.14);}); },
  lose:function(){ [392,330,262,196].forEach(function(f,i){tone(f,0.45,'triangle',0.12,i*0.17);}); },
  click:function(){ tone(700,0.06,'triangle',0.07); },
  toggle:function(){ muted=!muted; return muted; },
  isMuted:function(){ return muted; }
};
root.TLAudio=S;
})(typeof window!=='undefined'?window:globalThis);
