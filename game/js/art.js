// TIDELIGHT art — original SVG illustrations.
// v5: portraits are drawn as shaped busts (head/jaw/neck/shoulders/torso,
// structured eyes-nose-lips, layered light and shadow) instead of stacked
// circles. No blush anywhere. Creatures use path silhouettes with shading.
(function (root) {
'use strict';
function C(h,s,l){ return 'hsl('+h+','+s+'%,'+l+'%)'; }
var UID=0;
function uid(p){ return p+(++UID); }
function n(v){ return Math.round(v*10)/10; }

/* Almond eye at natural proportion: white, iris, pupil, upper lash line.
   Wrapped in .eye so CSS blink (scaleY) still works. */
function oneEye(cx,cy,w,iris,delay){
  var h=w*0.52;
  return '<g class="eye" style="animation-delay:'+delay+'s">'
    +'<path d="M'+n(cx-w)+' '+cy+' Q'+n(cx-w*0.4)+' '+n(cy-h*1.25)+' '+cx+' '+n(cy-h)
    +' Q'+n(cx+w*0.55)+' '+n(cy-h*1.1)+' '+n(cx+w)+' '+cy
    +' Q'+n(cx+w*0.45)+' '+n(cy+h*1.05)+' '+cx+' '+n(cy+h)
    +' Q'+n(cx-w*0.55)+' '+n(cy+h*1.05)+' '+n(cx-w)+' '+cy+'Z" fill="#fdfbf6"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="'+n(w*0.46)+'" fill="'+iris+'"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="'+n(w*0.46)+'" fill="none" stroke="rgba(20,16,10,.55)" stroke-width="'+n(w*0.14)+'"/>'
    +'<circle cx="'+cx+'" cy="'+cy+'" r="'+n(w*0.22)+'" fill="#14100c"/>'
    +'<circle cx="'+n(cx-w*0.16)+'" cy="'+n(cy-w*0.2)+'" r="'+n(w*0.13)+'" fill="#fff"/>'
    +'<path d="M'+n(cx-w*1.02)+' '+n(cy-h*0.25)+' Q'+n(cx-w*0.35)+' '+n(cy-h*1.5)+' '+cx+' '+n(cy-h*1.18)
    +' Q'+n(cx+w*0.6)+' '+n(cy-h*1.25)+' '+n(cx+w*1.05)+' '+n(cy-h*0.3)
    +'" stroke="#2a1d16" stroke-width="'+n(Math.max(1.1,w*0.3))+'" fill="none" stroke-linecap="round"/>'
    +'<path d="M'+n(cx-w*0.8)+' '+n(cy+h*0.75)+' Q'+cx+' '+n(cy+h*1.35)+' '+n(cx+w*0.8)+' '+n(cy+h*0.75)
    +'" stroke="rgba(90,55,40,.4)" stroke-width="'+n(Math.max(.7,w*0.16))+'" fill="none" stroke-linecap="round"/>'
    +'</g>';
}
/* creature eyes: same almond structure, sized to the head, no blush */
function eyes(x,y,g,r,iris){
  var d=((x*7+y*13)%40)/10;
  return oneEye(x-g,y,r,iris||'#274b63',d)+(g?oneEye(x+g,y,r,iris||'#274b63',d):'');
}
function brow(cx,cy,w,tilt,color){
  return '<path d="M'+n(cx-w)+' '+n(cy+tilt)+' Q'+n(cx-w*0.2)+' '+n(cy-w*0.42)+' '+n(cx+w)+' '+n(cy-tilt)
    +'" stroke="'+color+'" stroke-width="'+n(w*0.34)+'" fill="none" stroke-linecap="round"/>';
}
function nose(cx,y,s,shadow){
  return '<path d="M'+n(cx+s*0.5)+' '+n(y-s*2.6)+' Q'+n(cx-s*0.7)+' '+n(y-s*0.4)+' '+n(cx-s*1.15)+' '+y
    +' Q'+cx+' '+n(y+s*1.05)+' '+n(cx+s*1.5)+' '+n(y+s*0.15)
    +'" stroke="'+shadow+'" stroke-width="'+n(s*0.52)+'" fill="none" stroke-linecap="round" opacity=".65"/>'
    +'<ellipse cx="'+n(cx-s*0.75)+'" cy="'+n(y+s*0.42)+'" rx="'+n(s*0.34)+'" ry="'+n(s*0.22)+'" fill="'+shadow+'" opacity=".5"/>'
    +'<ellipse cx="'+n(cx+s*0.95)+'" cy="'+n(y+s*0.42)+'" rx="'+n(s*0.34)+'" ry="'+n(s*0.22)+'" fill="'+shadow+'" opacity=".5"/>';
}
function mouth(cx,cy,w,style){
  if(style==='smirk')
    return '<path d="M'+n(cx-w)+' '+n(cy+w*0.18)+' Q'+n(cx+w*0.3)+' '+n(cy+w*0.72)+' '+n(cx+w)+' '+n(cy-w*0.34)
      +'" stroke="#7c4438" stroke-width="'+n(w*0.3)+'" fill="none" stroke-linecap="round"/>'
      +'<path d="M'+n(cx-w*0.55)+' '+n(cy+w*0.62)+' Q'+cx+' '+n(cy+w*1.02)+' '+n(cx+w*0.6)+' '+n(cy+w*0.4)
      +'" stroke="rgba(150,80,66,.55)" stroke-width="'+n(w*0.34)+'" fill="none" stroke-linecap="round"/>';
  if(style==='stern')
    return '<path d="M'+n(cx-w)+' '+cy+' Q'+cx+' '+n(cy+w*0.34)+' '+n(cx+w)+' '+cy
      +'" stroke="#6e3d33" stroke-width="'+n(w*0.32)+'" fill="none" stroke-linecap="round"/>';
  /* relaxed lips: upper lip line + lower lip volume, muted natural tone */
  return '<path d="M'+n(cx-w)+' '+cy+' Q'+n(cx-w*0.42)+' '+n(cy-w*0.52)+' '+n(cx-w*0.12)+' '+n(cy-w*0.2)
    +' Q'+cx+' '+n(cy-w*0.46)+' '+n(cx+w*0.14)+' '+n(cy-w*0.2)
    +' Q'+n(cx+w*0.45)+' '+n(cy-w*0.5)+' '+n(cx+w)+' '+cy
    +' Q'+n(cx+w*0.4)+' '+n(cy+w*0.95)+' '+cx+' '+n(cy+w*0.98)
    +' Q'+n(cx-w*0.42)+' '+n(cy+w*0.95)+' '+n(cx-w)+' '+cy+'Z" fill="#a85f4e"/>'
    +'<path d="M'+n(cx-w)+' '+cy+' Q'+cx+' '+n(cy+w*0.3)+' '+n(cx+w)+' '+cy
    +'" stroke="#74392e" stroke-width="'+n(w*0.2)+'" fill="none" stroke-linecap="round"/>'
    +'<path d="M'+n(cx-w*0.45)+' '+n(cy+w*0.62)+' Q'+cx+' '+n(cy+w*0.88)+' '+n(cx+w*0.45)+' '+n(cy+w*0.62)
    +'" stroke="rgba(255,220,200,.5)" stroke-width="'+n(w*0.2)+'" fill="none" stroke-linecap="round"/>';
}
function lantern(x,y,s){ return '<g transform="translate('+x+','+y+') scale('+s+')">'
  +'<circle r="15" fill="#ffd98a" opacity="0.3"/>'
  +'<path d="M-6 -12 h12 l2 5 v15 a4 4 0 0 1-4 4 h-8 a4 4 0 0 1-4-4 v-15Z" fill="#3a2c1c"/>'
  +'<path d="M-4.5 -6 h9 v13 h-9Z" fill="#ffca5f"/>'
  +'<path d="M0 -4 q3.4 4.4 0 9 q-3.4-4.6 0-9Z" fill="#fff3c4"/>'
  +'<path d="M-6 -12 q6-7 12 0" stroke="#8a5a1d" stroke-width="2.2" fill="none"/></g>'; }
function shadePath(d,op){ return '<path d="'+d+'" fill="#04101f" opacity="'+(op||0.22)+'"/>'; }
function linePath(d,color,w,op){ return '<path d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" opacity="'+(op||0.55)+'"/>'; }

/* ---------------- creatures: path silhouettes, layered shading ---------------- */
var BODY = {
 crab:function(h){return ''
   +'<path d="M30 74 l-16 8 M36 80 l-10 12 M64 80 l10 12 M70 74 l16 8" stroke="'+C(h,62,34)+'" stroke-width="5" fill="none" stroke-linecap="round"/>'
   +'<path d="M24 58 Q6 52 8 34 Q10 20 24 22 Q34 24 32 36 Q30 44 22 44 Q30 48 28 56 Q27 60 24 58Z" fill="'+C(h,72,46)+'"/>'
   +'<path d="M76 58 Q94 52 92 34 Q90 20 76 22 Q66 24 68 36 Q70 44 78 44 Q70 48 72 56 Q73 60 76 58Z" fill="'+C(h,72,42)+'"/>'
   +'<path d="M14 30 Q20 24 27 27 M86 30 Q80 24 73 27" stroke="'+C(h,80,66)+'" stroke-width="3" fill="none" stroke-linecap="round"/>'
   +'<path d="M22 62 Q20 40 50 38 Q80 40 78 62 Q76 78 50 79 Q24 78 22 62Z" fill="'+C(h,70,52)+'"/>'
   +shadePath('M64 40 Q79 46 78 62 Q76 78 50 79 Q68 72 68 56 Q68 46 64 40Z',0.2)
   +'<path d="M26 52 Q50 43 74 52 M30 66 Q50 58 70 66" stroke="'+C(h,65,36)+'" stroke-width="3" fill="none" opacity=".6"/>'
   +'<path d="M38 44 q2 14 0 28 M50 42 v34 M62 44 q-2 14 0 28" stroke="'+C(h,65,38)+'" stroke-width="2.6" fill="none" opacity=".5"/>'
   +'<path d="M42 40 l-2-9 M58 40 l2-9" stroke="'+C(h,62,36)+'" stroke-width="4" stroke-linecap="round"/>'
   +eyes(50,50,9,4.6)+lantern(50,24,0.72);},
 gull:function(h){return ''
   +'<path d="M38 62 Q14 58 4 34 Q22 36 34 48 Q26 30 34 16 Q44 34 44 52Z" fill="'+C(h,32,66)+'"/>'
   +'<path d="M62 62 Q86 58 96 34 Q78 36 66 48 Q74 30 66 16 Q56 34 56 52Z" fill="'+C(h,32,58)+'"/>'
   +'<path d="M12 40 Q24 44 34 54 M88 40 Q76 44 66 54" stroke="'+C(h,30,44)+'" stroke-width="2.6" fill="none" opacity=".6"/>'
   +'<path d="M34 84 Q30 58 44 46 Q50 41 56 46 Q70 58 66 84 Q50 92 34 84Z" fill="#eef3f7"/>'
   +shadePath('M56 46 Q70 58 66 84 Q58 88 52 88 Q62 68 56 46Z',0.14)
   +'<path d="M40 64 Q50 70 60 64 M42 74 Q50 79 58 74" stroke="#b9c9d6" stroke-width="2.6" fill="none"/>'
   +'<path d="M50 24 Q62 24 63 36 Q63 47 54 50 L46 50 Q37 47 37 36 Q38 24 50 24Z" fill="#f7fafc"/>'
   +'<path d="M55 38 L76 43 L56 50 Q52 44 55 38Z" fill="#e8930c"/>'
   +'<path d="M56 44 L72 44" stroke="#b96f06" stroke-width="2"/>'
   +eyes(48,36,6,3.8)
   +'<path d="M43 86 l-3 10 M57 86 l3 10" stroke="#e8930c" stroke-width="3.6" stroke-linecap="round"/>';},
 turtle:function(h){return ''
   +'<path d="M20 78 Q8 84 12 92 Q24 94 30 86Z M72 84 Q82 94 92 90 Q90 80 78 76Z" fill="'+C(h,42,52)+'"/>'
   +'<path d="M74 52 Q88 40 94 48 Q98 58 88 64 Q78 66 74 60Z" fill="'+C(h,40,58)+'"/>'
   +'<path d="M16 74 Q14 44 50 40 Q86 44 84 74 Q82 88 50 89 Q18 88 16 74Z" fill="'+C(h,46,40)+'"/>'
   +'<path d="M28 68 Q28 48 50 46 Q72 48 72 68 Q70 80 50 81 Q30 80 28 68Z" fill="'+C(h,50,50)+'"/>'
   +shadePath('M62 48 Q72 54 72 68 Q70 80 50 81 Q64 74 64 60 Q64 52 62 48Z',0.2)
   +'<path d="M50 46 v35 M31 54 Q50 62 69 54 M31 72 Q50 79 69 72 M38 48 Q34 64 38 79 M62 48 Q66 64 62 79" stroke="'+C(h,45,32)+'" stroke-width="2.8" fill="none" opacity=".75"/>'
   +eyes(86,52,4.6,3.4)+lantern(50,28,0.8);},
 eel:function(h){return ''
   +'<path d="M12 88 Q10 62 30 56 Q52 50 58 34 Q63 20 78 16 L88 26 Q76 32 72 46 Q66 68 44 74 Q24 80 22 92Z" fill="'+C(h,62,50)+'"/>'
   +shadePath('M58 34 Q63 20 78 16 L88 26 Q76 32 72 46 Q68 62 54 70 Q64 52 58 34Z',0.22)
   +'<path d="M20 76 Q36 64 52 58 M26 86 Q42 76 56 68" stroke="'+C(h,85,78)+'" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>'
   +'<path d="M34 54 q4-12 14-16 q-2 10-8 16Z" fill="'+C(h,70,62)+'"/>'
   +eyes(79,27,5,3.6)
   +'<path d="M84 36 q5 2 8-1" stroke="'+C(h,60,30)+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
   +'<path d="M28 24 l7 11 l-13 2 l11 9" stroke="#ffe066" stroke-width="4" fill="none" stroke-linejoin="round"/>';},
 squid:function(h){return ''
   +'<path d="M34 62 Q26 80 16 88 Q28 90 34 76 M44 66 Q40 86 32 94 Q44 94 47 78 M56 66 Q60 86 68 94 Q56 94 53 78 M66 62 Q74 80 84 88 Q72 90 66 76" fill="'+C(h,52,44)+'"/>'
   +'<path d="M50 8 Q72 12 74 38 Q75 56 64 64 Q50 70 36 64 Q25 56 26 38 Q28 12 50 8Z" fill="'+C(h,55,60)+'"/>'
   +shadePath('M62 14 Q73 22 74 38 Q75 56 64 64 Q58 67 52 68 Q64 52 62 30 Q61 20 62 14Z',0.22)
   +'<path d="M32 30 Q28 14 18 10 Q30 6 38 18Z M68 30 Q72 14 82 10 Q70 6 62 18Z" fill="'+C(h,58,50)+'"/>'
   +'<path d="M38 24 q3 14 1 28 M62 24 q-3 14-1 28" stroke="'+C(h,55,42)+'" stroke-width="2.6" fill="none" opacity=".55"/>'
   +eyes(50,42,10,5.2)
   +'<path d="M44 58 Q50 62 56 58" stroke="'+C(h,58,34)+'" stroke-width="3" fill="none" stroke-linecap="round"/>';},
 hermit:function(h){return ''
   +'<path d="M30 66 Q14 60 16 40 Q18 18 44 14 Q74 10 84 34 Q92 56 74 70 Q54 84 34 76Z" fill="'+C(h,58,52)+'"/>'
   +shadePath('M66 16 Q82 24 84 40 Q85 60 70 70 Q80 48 72 30 Q69 21 66 16Z',0.22)
   +'<path d="M34 64 Q24 44 42 32 Q62 20 74 36 Q83 50 70 62 Q56 72 44 62 Q34 53 42 42 Q50 33 59 40" stroke="'+C(h,62,36)+'" stroke-width="5" fill="none" stroke-linecap="round"/>'
   +'<path d="M24 76 Q14 72 12 82 Q20 90 30 86Z" fill="'+C(h,48,62)+'"/>'
   +'<path d="M28 84 l-10 8 M40 86 l-6 9" stroke="'+C(h,52,42)+'" stroke-width="4.4" stroke-linecap="round"/>'
   +'<path d="M20 74 Q8 58 22 47 Q40 49 40 67 Q38 81 20 74Z" fill="'+C(h,46,66)+'"/>'
   +'<path d="M14 62 Q6 56 9 47 Q17 48 19 55 Q14 57 16 62Z" fill="'+C(h,60,48)+'"/>'
   +eyes(24,61,5.6,4.2)+lantern(72,20,0.7);},
 angler:function(h){return ''
   +'<path d="M70 52 L94 34 Q90 52 94 70 L70 64Z" fill="'+C(h,42,34)+'"/>'
   +'<path d="M12 58 Q16 34 44 32 Q72 34 76 54 Q74 76 46 80 Q16 78 12 58Z" fill="'+C(h,44,30)+'"/>'
   +shadePath('M58 34 Q74 40 76 54 Q74 76 46 80 Q62 68 62 50 Q62 40 58 34Z',0.3)
   +'<path d="M16 64 Q34 76 58 68 Q48 82 30 78 Q18 74 16 64Z" fill="'+C(h,38,44)+'"/>'
   +'<path d="M22 62 l5 9 l5-8 l5 9 l5-8 l5 8" stroke="#eef4f8" stroke-width="3.4" fill="none" stroke-linejoin="round"/>'
   +'<path d="M30 44 Q44 38 58 44" stroke="'+C(h,50,52)+'" stroke-width="3" fill="none" opacity=".7"/>'
   +eyes(36,50,7,4.4,'#d9a441')
   +'<path d="M42 34 Q50 12 72 14" stroke="'+C(h,40,42)+'" stroke-width="4" fill="none" stroke-linecap="round"/>'
   +lantern(78,20,0.85);},
 orca:function(h){return ''
   +'<path d="M84 44 L98 28 Q96 46 99 60 L82 58Z" fill="#16222e"/>'
   +'<path d="M6 56 Q18 32 52 30 Q80 30 88 46 Q84 58 66 64 Q30 74 12 66 Q4 62 6 56Z" fill="#1d2b3a"/>'
   +'<path d="M14 62 Q40 74 68 62 Q54 76 30 72 Q18 69 14 62Z" fill="#e8f0f5"/>'
   +'<path d="M46 32 Q52 14 60 8 Q62 22 58 32Z" fill="#16222e"/>'
   +'<path d="M40 64 Q34 78 22 82 Q28 68 36 60Z" fill="#16222e"/>'
   +'<path d="M24 44 Q34 38 42 44 Q34 52 24 50Z" fill="#e8f0f5"/>'
   +eyes(28,54,0,3.6,'#0e1620')
   +'<path d="M10 58 Q20 63 30 60" stroke="#5a7186" stroke-width="2.6" fill="none" stroke-linecap="round"/>';},
 golem:function(h){return ''
   +'<path d="M24 52 L10 60 L14 88 L26 90 L28 64Z M76 52 L90 60 L86 88 L74 90 L72 64Z" fill="'+C(h,38,42)+'"/>'
   +'<path d="M30 88 L34 44 L50 36 L66 44 L70 88 Q50 94 30 88Z" fill="'+C(h,40,50)+'"/>'
   +shadePath('M56 40 L66 44 L70 88 Q60 91 52 91 Q60 66 56 40Z',0.24)
   +'<path d="M34 58 L48 52 M52 70 L66 62 M40 80 L54 74" stroke="'+C(h,36,34)+'" stroke-width="3" opacity=".7"/>'
   +'<path d="M34 42 Q26 24 38 16 Q44 26 42 38Z M50 38 Q46 16 60 10 Q64 24 58 36Z M64 42 Q66 26 78 24 Q76 38 68 44Z" fill="'+C(h,68,60)+'"/>'
   +'<path d="M38 30 q2 6 0 10 M56 24 q2 7 0 12 M70 32 q1 5-1 9" stroke="'+C(h,70,42)+'" stroke-width="2.6" fill="none" opacity=".7"/>'
   +'<path d="M36 46 Q50 40 64 46 L62 62 Q50 68 38 62Z" fill="'+C(h,42,56)+'"/>'
   +eyes(50,54,8,4.2,'#7a4a1e')
   +'<path d="M43 63 Q50 66 57 63" stroke="#33241c" stroke-width="3" fill="none" stroke-linecap="round"/>';},
 siren:function(h){return ''
   +'<path d="M36 30 Q24 52 30 74 Q36 60 40 48Z M64 30 Q76 52 70 74 Q64 60 60 48Z" fill="'+C(h,58,36)+'"/>'
   +'<path d="M42 58 Q34 78 40 92 Q46 84 50 88 Q54 84 60 92 Q66 78 58 58Z" fill="'+C(h,64,48)+'"/>'
   +'<path d="M40 70 q5 4 10 0 q5 4 10 0 M41 80 q4 4 9 0 q5 4 9 0" stroke="'+C(h,70,66)+'" stroke-width="2.4" fill="none" opacity=".8"/>'
   +'<path d="M38 92 Q50 84 62 92 L70 98 Q50 92 30 98Z" fill="'+C(h,68,60)+'"/>'
   +'<path d="M40 40 Q32 52 26 62 Q30 66 34 62 Q40 54 43 46Z M60 40 Q68 52 74 62 Q70 66 66 62 Q60 54 57 46Z" fill="#e8b98f"/>'
   +'<path d="M42 36 Q50 33 58 36 L57 58 Q50 62 43 58Z" fill="#f0c49c"/>'
   +shadePath('M54 35 L58 36 L57 58 Q54 60 51 60 Q55 48 54 35Z',0.16)
   +'<path d="M41 44 Q50 40 59 44 L58 52 Q50 55 42 52Z" fill="'+C(h,60,44)+'"/>'
   +'<path d="M50 12 Q64 14 65 30 Q65 42 58 46 Q62 32 54 26 Q44 21 38 30 Q34 38 42 46 Q35 42 35 30 Q36 14 50 12Z" fill="'+C(h,56,40)+'"/>'
   +'<path d="M42 18 Q36 28 38 40 M58 18 Q64 28 62 40" stroke="'+C(h,64,56)+'" stroke-width="2.4" fill="none" opacity=".8"/>'
   +'<path d="M50 20 Q58 20 58.5 29 Q58 38 53 41 Q50 42.6 47 41 Q42 38 41.5 29 Q42 20 50 20Z" fill="#f2c9a4"/>'
   +eyes(50,30,4.4,3.2,'#1e5a4d')
   +brow(45.6,25.6,3.2,0.5,'#274b42')+brow(54.4,25.6,3.2,-0.5,'#274b42')
   +nose(50,35.5,1.1,'#c98a5e')+mouth(50,38.6,3,'lips')
   +lantern(80,44,0.72);},
 kraken:function(h){return ''
   +'<path d="M28 60 Q12 72 16 90 Q26 84 30 70 M42 64 Q34 82 40 94 Q48 84 47 70 M58 64 Q66 82 60 94 Q52 84 53 70 M72 60 Q88 72 84 90 Q74 84 70 70" fill="'+C(h,50,38)+'"/>'
   +'<path d="M24 78 q3 3 6 1 M40 84 q3 3 6 1 M56 84 q3 3 6 1 M72 78 q3 3 6 1" stroke="'+C(h,62,66)+'" stroke-width="2.6" fill="none" opacity=".8"/>'
   +'<path d="M50 6 Q74 10 76 36 Q77 54 64 62 Q50 68 36 62 Q23 54 24 36 Q26 10 50 6Z" fill="'+C(h,50,46)+'"/>'
   +shadePath('M62 12 Q75 20 76 36 Q77 54 64 62 Q58 65 52 66 Q64 50 62 28 Q61 18 62 12Z',0.24)
   +'<path d="M34 24 Q42 16 52 15 M30 40 Q36 32 46 30" stroke="'+C(h,58,64)+'" stroke-width="3" fill="none" opacity=".65"/>'
   +eyes(50,40,11,5.6,'#3a2a5e')
   +brow(39,31,6,1.6,'#2c1e44')+brow(61,31,6,-1.6,'#2c1e44')
   +'<path d="M40 56 Q50 62 60 56" stroke="#241433" stroke-width="3.6" fill="none" stroke-linecap="round"/>';},
 whale:function(h){return ''
   +'<path d="M80 42 L97 26 Q94 44 98 58 L80 56Z" fill="'+C(h,52,40)+'"/>'
   +'<path d="M6 54 Q14 30 50 28 Q78 28 86 44 Q82 58 62 65 Q26 74 10 64 Q4 60 6 54Z" fill="'+C(h,54,46)+'"/>'
   +'<path d="M12 62 Q38 74 66 62 Q52 76 28 72 Q16 69 12 62Z" fill="'+C(h,58,76)+'"/>'
   +'<path d="M22 66 Q40 73 58 66 M28 71 Q42 76 54 71" stroke="'+C(h,48,58)+'" stroke-width="2.6" fill="none" opacity=".8"/>'
   +'<path d="M42 64 Q38 78 26 84 Q34 68 40 60Z" fill="'+C(h,52,38)+'"/>'
   +'<path d="M20 40 Q34 33 48 34" stroke="'+C(h,66,68)+'" stroke-width="3.4" fill="none" opacity=".7"/>'
   +eyes(26,50,0,3.8,'#173a52')
   +'<path d="M10 56 Q18 60 26 58" stroke="'+C(h,55,30)+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
   +lantern(56,16,0.9);},
 /* Ember Albatross: a seabird in a banking glide, side profile — one very
    long narrow wing raised, the other pressed down, streamlined cream body,
    wedge tail, and the albatross's long hooked bill. Dark ember wingtips. */
 phoenix:function(h){return ''
   /* far wing, raised high behind the back */
   +'<path d="M54 50 Q38 26 10 6 Q20 28 34 42 Q22 34 12 32 Q28 52 46 60 Q55 58 54 50Z" fill="'+C(h,70,36)+'"/>'
   +'<path d="M48 50 Q34 32 18 16" stroke="'+C(h,82,58)+'" stroke-width="2.6" fill="none" opacity=".85"/>'
   +'<path d="M12 8 L24 24 L15 23 L26 34 L13 33 Q8 20 12 8Z" fill="'+C(h,60,22)+'"/>'
   /* wedge tail fanning to the left */
   +'<path d="M28 54 L6 44 L13 56 L5 68 L28 67 Q32 60 28 54Z" fill="'+C(h,68,32)+'"/>'
   +'<path d="M24 55 L12 50 M24 62 L12 63" stroke="'+C(h,76,52)+'" stroke-width="2.4" stroke-linecap="round"/>'
   /* streamlined body, chest to the right, tapering to the tail */
   +'<path d="M24 57 Q36 43 60 41 Q78 41 84 49 Q80 61 62 66 Q38 71 26 64 Q21 61 24 57Z" fill="#f6e3c2"/>'
   +shadePath('M60 41 Q78 41 84 49 Q80 61 62 66 Q70 54 60 41Z',0.14)
   /* ember back / shoulder cape sweeping along the spine */
   +'<path d="M28 55 Q42 42 66 42 Q56 51 42 56 Q32 58 28 55Z" fill="'+C(h,84,50)+'"/>'
   +'<path d="M40 63 Q52 66 64 62" stroke="'+C(h,72,60)+'" stroke-width="2.4" fill="none"/>'
   /* near wing, pressed down in the bank, long and pointed */
   +'<path d="M60 54 Q44 78 14 97 Q34 95 48 78 Q40 88 30 92 Q50 84 60 66 Q63 58 60 54Z" fill="'+C(h,80,46)+'"/>'
   +'<path d="M56 60 Q42 78 24 90" stroke="'+C(h,87,66)+'" stroke-width="2.6" fill="none" opacity=".9"/>'
   +'<path d="M16 95 L30 82 L22 82 L34 72 L22 76 Q14 86 16 95Z" fill="'+C(h,62,24)+'"/>'
   /* head merged into the chest, pale crown, turned in profile */
   +'<path d="M68 52 Q66 37 78 35 Q88 34 90 43 Q91 52 82 55 Q72 57 68 52Z" fill="#f9ecd4"/>'
   +'<path d="M71 40 Q79 34 87 38" stroke="'+C(h,80,56)+'" stroke-width="2.8" fill="none"/>'
   /* long hooked bill pointing right, dark hooked tip, nostril ridge */
   +'<path d="M87 40 L99 44 Q101 47 97 49 L87 50 Q84 45 87 40Z" fill="#e9c88f"/>'
   +'<path d="M94 43 L99 44 Q101 47 97 49 L93 49Z" fill="#8a4a24"/>'
   +'<path d="M88 44 L96 46" stroke="#b98a4e" stroke-width="2"/>'
   +eyes(80,43,0,3.6,'#5a2c10');}
};
var SPELL = {
 flare:function(h){return lantern(50,44,1.6)+'<path d="M50 78 q-4 14 0 20 M34 74 q-10 10-12 18 M66 74 q10 10 12 18" stroke="#ffd98a" stroke-width="4" fill="none" stroke-linecap="round"/>';},
 mend:function(h){return '<path d="M18 24 h64 M18 44 h64 M18 64 h64 M30 14 v64 M50 14 v64 M70 14 v64" stroke="'+C(h,50,60)+'" stroke-width="3"/>'
   +'<path d="M50 34 v24 M38 46 h24" stroke="#7be495" stroke-width="9" stroke-linecap="round"/>';},
 surge:function(h){return '<path d="M6 66 Q26 40 46 60 Q62 76 78 52 Q90 34 96 44 L96 92 L6 92Z" fill="'+C(h,75,50)+'"/>'
   +'<path d="M6 52 Q24 30 42 46 Q58 60 74 38" stroke="#bfe9ff" stroke-width="6" fill="none" stroke-linecap="round"/>'
   +'<circle cx="30" cy="30" r="5" fill="#bfe9ff"/><circle cx="64" cy="22" r="4" fill="#bfe9ff"/>';},
 bless:function(h){return lantern(50,42,1.5)+'<path d="M20 84 Q50 66 80 84" stroke="#ffd98a" stroke-width="5" fill="none" stroke-linecap="round"/>'
   +'<path d="M26 30 l3 8 M74 30 l-3 8 M50 12 v10" stroke="#fff3c4" stroke-width="4" stroke-linecap="round"/>';},
 oil:function(h){return '<path d="M38 22 h24 l4 14 v44 a8 8 0 0 1-8 8 h-16 a8 8 0 0 1-8-8 v-44Z" fill="'+C(h,80,55)+'"/>'
   +'<rect x="42" y="12" width="16" height="12" rx="3" fill="#8a5a1d"/><path d="M38 52 q12-8 24 0 v28 h-24Z" fill="#ffe3a3"/>';},
 harpoon:function(h){return '<path d="M22 84 L72 26" stroke="#c98d4b" stroke-width="7" stroke-linecap="round"/>'
   +'<path d="M72 26 l14-14 l-2 18 l-14 8Z" fill="#dfe9f2"/><path d="M22 84 q-10 8-14 6 M22 84 q2 12-4 16" stroke="#f2f2f2" stroke-width="3" fill="none"/>';},
 storm:function(h){return '<path d="M24 48 Q14 30 34 24 Q42 12 58 16 Q76 12 82 28 Q94 36 86 48 Q70 56 50 54 Q32 54 24 48Z" fill="'+C(h,34,40)+'"/>'
   +'<path d="M34 30 Q48 22 64 26" stroke="'+C(h,36,58)+'" stroke-width="4" fill="none" opacity=".8"/>'
   +'<path d="M52 48 l-10 22 h12 l-8 20 l24-28 h-13 l8-14Z" fill="#ffe066"/>'
   +'<path d="M24 62 l-6 14 M78 58 l-6 14" stroke="#9fd8ff" stroke-width="4" stroke-linecap="round"/>';},
 beacon:function(h){return '<path d="M42 92 L46 40 h8 L58 92Z" fill="#e8eef4"/><path d="M44 66 h12 M45 52 h10" stroke="#d9534f" stroke-width="7"/>'
   +lantern(50,30,1.1)+'<path d="M36 30 L8 18 M36 36 L10 44 M64 30 L92 18 M64 36 L90 44" stroke="#ffd98a" stroke-width="4" opacity="0.8" stroke-linecap="round"/>';},
 undertow:function(h){return '<path d="M50 16 a34 34 0 1 1-24 58" stroke="'+C(h,75,50)+'" stroke-width="9" fill="none" stroke-linecap="round"/>'
   +'<path d="M50 34 a18 18 0 1 1-12 30" stroke="#bfe9ff" stroke-width="7" fill="none" stroke-linecap="round"/>'
   +'<circle cx="50" cy="52" r="6" fill="#e6f7ff"/>';},
 wind:function(h){return '<path d="M14 38 h44 a12 12 0 1 0-12-12 M10 56 h58 a12 12 0 1 1-12 12 M20 74 h30" stroke="'+C(h,60,65)+'" stroke-width="7" fill="none" stroke-linecap="round"/>';}
};
function creature(art,hue){
  var fn=BODY[art]||SPELL[art]||BODY.crab;
  return '<svg viewBox="0 0 100 100" class="art-svg" aria-hidden="true">'
    +'<ellipse cx="50" cy="94" rx="29" ry="5.5" fill="#04101f" opacity="0.32"/>'
    +fn(hue)+'</svg>';
}
function cardArt(card){
  var fn=BODY[card.art]||SPELL[card.art]||BODY.crab;
  var g=uid('g');
  return '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" class="art-svg" aria-hidden="true">'
    +'<rect width="100" height="100" fill="'+C(card.hue,42,27)+'"/>'
    +'<path d="M0 84 Q25 76 50 83 T100 82 V100 H0Z" fill="'+C(card.hue,48,19)+'"/>'
    +'<path d="M0 86 Q18 75 36 84 Q54 93 72 84 Q88 76 100 84 L100 100 L0 100Z" fill="#0d2b45" opacity="0.5"/>'
    +'<ellipse cx="50" cy="94" rx="29" ry="5.5" fill="#04101f" opacity="0.32"/>'
    +fn(card.hue)+'</svg>';
}

/* ---------------- hero busts ----------------
   Shared anatomy: torso/shoulders, neck, shaped head (temple-cheek-jaw-chin),
   ears, structured face. Each character keeps its costume identity. */
function hero(art,hue){
  var bg=uid('hb'), sk=uid('hs'), su=uid('hu'), clip=uid('hc');
  var skin = art==='king'   ? ['#e6f0e2','#c4dcc8','#93b59b']
           : art==='horror' ? ['#cfe8cf','#93c49b','#5d8f6b']
           : art==='admiral'? ['#f0c49c','#d99a68','#a96f42']
           : ['#f6d3ab','#eab98c','#c68d5c'];
  var suit = art==='keeper' ? ['#3d6a9e','#24486e','#132a45']
           : art==='smuggler'? ['#55636e','#333f49','#1a232c']
           : art==='admiral' ? ['#8a4630','#572a1c','#33170f']
           : art==='king'    ? ['#2f7263','#1b4a3f','#0c2b23']
           : [C(hue,48,46),C(hue,44,32),C(hue,44,20)];
  var s='<svg viewBox="0 0 100 100" class="art-svg hero-svg" aria-hidden="true"><defs>'
    +'<radialGradient id="'+bg+'" cx="50%" cy="30%"><stop offset="0%" stop-color="'+C(hue,52,40)+'"/>'
    +'<stop offset="62%" stop-color="'+C(hue,48,24)+'"/><stop offset="100%" stop-color="'+C(hue,52,13)+'"/></radialGradient>'
    +'<linearGradient id="'+sk+'" x1="0" y1="0" x2="1" y2="0.35"><stop offset="0%" stop-color="'+skin[0]+'"/>'
    +'<stop offset="58%" stop-color="'+skin[1]+'"/><stop offset="100%" stop-color="'+skin[2]+'"/></linearGradient>'
    +'<linearGradient id="'+su+'" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0%" stop-color="'+suit[0]+'"/>'
    +'<stop offset="58%" stop-color="'+suit[1]+'"/><stop offset="100%" stop-color="'+suit[2]+'"/></linearGradient>'
    +'<clipPath id="'+clip+'"><circle cx="50" cy="50" r="46.5"/></clipPath></defs>'
    +'<g clip-path="url(#'+clip+')">'
    +'<circle cx="50" cy="50" r="47" fill="url(#'+bg+')"/>'
    +'<g fill="#fff" opacity="0.55"><circle cx="16" cy="20" r="1.3"/><circle cx="85" cy="16" r="1.1"/>'
    +'<circle cx="91" cy="40" r="1"/><circle cx="10" cy="46" r="1"/></g>'
    +'<path d="M0 88 Q16 80 32 87 Q48 94 64 87 Q82 79 100 87 L100 100 L0 100Z" fill="#081c30" opacity="0.65"/>';

  /* back hair / hood / fins behind the head */
  if(art==='smuggler'){
    s+='<path d="M50 6 Q76 8 79 36 Q80 58 70 72 L30 72 Q20 58 21 36 Q24 8 50 6Z" fill="#2c3844"/>'
      +'<path d="M50 10 Q71 12 74 36 Q74 54 66 66 L34 66 Q26 54 26 36 Q29 12 50 10Z" fill="#46586a"/>';
  } else if(art==='horror'){
    s+='<path d="M33 30 Q16 26 8 10 Q24 12 34 22Z M67 30 Q84 26 92 10 Q76 12 66 22Z" fill="'+C(hue,50,36)+'"/>'
      +'<path d="M30 44 Q14 44 6 34 Q20 32 30 38Z M70 44 Q86 44 94 34 Q80 32 70 38Z" fill="'+C(hue,54,44)+'"/>'
      +'<path d="M28 36 Q18 30 14 20 M72 36 Q82 30 86 20" stroke="'+C(hue,58,58)+'" stroke-width="2.4" fill="none" opacity=".7"/>';
  } else if(art==='king'){
    s+='<path d="M30 34 Q22 62 28 84 Q34 66 34 46Z M70 34 Q78 62 72 84 Q66 66 66 46Z" fill="#7fae94"/>';
  }

  /* torso with shoulders */
  s+='<path d="M14 100 C16 84 26 74 40 70 L60 70 C74 74 84 84 86 100Z" fill="url(#'+su+')"/>'
    +shadePath('M62 71 C74 75 84 85 86 100 L66 100 Q70 84 62 71Z',0.25);
  /* neck + jaw shadow */
  s+='<path d="M43 58 L57 58 L56 72 Q50 76 44 72Z" fill="'+skin[2]+'"/>'
    +'<path d="M43 58 L57 58 L56.6 64 Q50 68 43.4 64Z" fill="rgba(70,40,25,.35)"/>';
  /* ears */
  if(art!=='horror'){
    s+='<path d="M32.5 40 Q27 39 27.5 46 Q28 53 33 54Z" fill="'+skin[1]+'"/>'
      +'<path d="M67.5 40 Q73 39 72.5 46 Q72 53 67 54Z" fill="'+skin[2]+'"/>'
      +'<path d="M30.5 44 Q29.5 48 31.5 50.5 M69.5 44 Q70.5 48 68.5 50.5" stroke="rgba(120,70,45,.55)" stroke-width="1.6" fill="none"/>';
  }
  /* head: forehead, temples, cheekbones, jaw, chin */
  if(art==='horror'){
    s+='<path d="M50 14 Q64 15 67 30 Q68 42 64 52 L58 63 Q50 68 42 63 L36 52 Q32 42 33 30 Q36 15 50 14Z" fill="url(#'+sk+')"/>'
      +'<path d="M34 34 Q50 28 66 34 L64 40 Q50 35 36 40Z" fill="rgba(20,50,32,.4)"/>'
      +'<path d="M38 52 q4 3 8 1 M54 53 q4 2 8-1 M42 60 q8 3 16 0" stroke="rgba(30,70,45,.5)" stroke-width="2" fill="none"/>';
  } else {
    s+='<path d="M50 15 Q62.5 15.5 66.5 27 Q68.5 38 65.5 49 Q62.5 59.5 56 64.5 Q50 68 44 64.5'
      +' Q37.5 59.5 34.5 49 Q31.5 38 33.5 27 Q37.5 15.5 50 15Z" fill="url(#'+sk+')"/>'
      /* soft modelling: lit cheek plane + shadow side, no pink blush */
      +'<path d="M37 34 Q35 48 40 58 Q36 46 37 34Z" fill="rgba(255,240,220,.35)"/>'
      +'<path d="M63 30 Q66 44 60 58 Q65 44 63 30Z" fill="rgba(110,62,38,.22)"/>';
  }

  /* hair, hats, crowns */
  if(art==='keeper'){
    s+='<path d="M33 34 Q31 18 44 14 L56 14 Q69 18 67 34 Q64 24 54 22 Q40 20 33 34Z" fill="#5a3d28"/>'
      +'<path d="M38 20 Q46 16 56 18 M36 26 Q46 21 58 23" stroke="#7d5836" stroke-width="2.2" fill="none" opacity=".8"/>'
      +'<path d="M31 26 Q34 10 50 9 Q66 10 69 26 Q50 19 31 26Z" fill="#e9eef2"/>'
      +'<path d="M31 26 Q50 19 69 26 L71 30 Q50 23 29 30Z" fill="#1d3a5c"/>'
      +shadePath('M56 11 Q66 14 69 26 Q62 22 56 21Z',0.18)
      +'<circle cx="50" cy="15.5" r="3.4" fill="#e8bc55"/><path d="M50 12.8 v5.4 M47.6 15.5 h4.8" stroke="#8a5a1d" stroke-width="1.3"/>';
  } else if(art==='smuggler'){
    s+='<path d="M33 36 Q34 18 50 16 Q66 18 67 36 Q62 24 50 23 Q38 24 33 36Z" fill="#2e2119"/>'
      +'<path d="M40 21 Q48 17 58 19" stroke="#57402c" stroke-width="2.2" fill="none" opacity=".8"/>'
      +'<path d="M28 30 Q50 16 72 30 L70 36 Q50 24 30 36Z" fill="#394855"/>'
      +'<circle cx="68.5" cy="55" r="2.2" fill="none" stroke="#e8bc55" stroke-width="1.6"/>';
  } else if(art==='admiral'){
    s+='<path d="M33 36 Q33 20 44 16 L56 16 Q67 20 67 36 Q63 25 50 24 Q37 25 33 36Z" fill="#4a382c"/>'
      +'<path d="M18 30 Q30 12 50 12 Q70 12 82 30 Q84 36 74 35 Q50 26 26 35 Q16 36 18 30Z" fill="#4a2a1e"/>'
      +'<path d="M18 30 Q50 14 82 30" stroke="#e8a54b" stroke-width="2.8" fill="none"/>'
      +shadePath('M62 15 Q76 20 82 30 Q70 25 60 23Z',0.25)
      +'<path d="M68 18 Q78 4 90 4 Q84 16 72 23Z" fill="#d96f3c"/>'
      +'<path d="M72 18 Q80 10 87 8" stroke="#a34a24" stroke-width="2" fill="none"/>'
      +'<circle cx="50" cy="20" r="4" fill="#e8bc55"/><circle cx="50" cy="20" r="1.8" fill="#8a5a1d"/>';
  } else if(art==='king'){
    s+='<path d="M34 30 L36 8 L45 22 L50 4 L55 22 L64 8 L66 30 Q50 23 34 30Z" fill="#d9ab45"/>'
      +'<path d="M50 4 L55 22 L64 8 L66 30 Q58 26 50 25Z" fill="#b98c30"/>'
      +'<path d="M34 30 Q50 23 66 30 L66 35 Q50 28 34 35Z" fill="#c9a24d"/>'
      +'<circle cx="50" cy="28.5" r="3.4" fill="#4fb3d9"/><circle cx="40" cy="30" r="2.4" fill="#c94f5e"/>'
      +'<circle cx="60" cy="30" r="2.4" fill="#4fae7a"/>';
  } else { /* horror: ridged horns + sprout */
    s+='<path d="M38 18 Q30 6 20 4 Q30 14 33 24Z M62 18 Q70 6 80 4 Q70 14 67 24Z" fill="#e6ddc4"/>'
      +'<path d="M33 16 q-4-4-8-6 M67 16 q4-4 8-6" stroke="#b3a67f" stroke-width="2" fill="none"/>'
      +'<path d="M50 15 Q49 7 43 4 M50 15 Q53 7 60 5" stroke="#3f8a5f" stroke-width="3" fill="none" stroke-linecap="round"/>'
      +'<path d="M43 4 Q36 0 33 4 Q38 9 44 7Z M60 5 Q67 1 70 5 Q65 10 59 8Z" fill="#5cc97e"/>';
  }

  /* face */
  var iris = art==='king' ? '#1e6a5a' : art==='horror' ? '#b8860b' : art==='admiral' ? '#4a2e1c' : '#2e4a63';
  var browC = art==='king' ? '#5d7a68' : art==='horror' ? '#24402e' : art==='admiral' ? '#3a2a20' : '#4a3220';
  var stern = (art==='admiral'||art==='king'||art==='horror');
  s+=brow(42.5,36.5,4.6,stern?1.5:0.4,browC)+brow(57.5,36.5,4.6,stern?-1.5:-0.4,browC)
    +eyes(50,42,7.5,4.4,iris);
  if(art==='horror'){
    s+='<ellipse cx="45.5" cy="52" rx="1.7" ry="2.4" fill="rgba(20,50,32,.65)"/>'
      +'<ellipse cx="54.5" cy="52" rx="1.7" ry="2.4" fill="rgba(20,50,32,.65)"/>'
      +'<path d="M38 59 Q50 66 62 59 L59 66 Q50 70 41 66Z" fill="#4a2432"/>'
      +'<path d="M42 61.5 l2.6 5 l2.6-4.4 M52.8 62.1 l2.6 4.4 l2.6-5" fill="#f2ecd8"/>'
      +'<path d="M45 66.5 l2-3.6 l2 3.4 M53 66.3 l2-3.4 l2 3.6" fill="#e6ddc4"/>';
  } else {
    s+=nose(50,52,1.9,'#b97e52');
    if(art==='admiral'){
      s+='<path d="M36 54 Q34 74 50 78 Q66 74 64 54 Q58 62 50 61 Q42 62 36 54Z" fill="#5d4634"/>'
        +'<path d="M42 66 q1 7-1 11 M50 68 v11 M58 66 q-1 7 1 11" stroke="#7d6248" stroke-width="2.4" fill="none" opacity=".85"/>'
        +'<path d="M38 57 Q44 52.5 50 56.5 Q56 52.5 62 57 Q56 62 50 60.5 Q44 62 38 57Z" fill="#4a382c"/>'
        +mouth(50,60.5,4,'stern');
    } else if(art==='king'){
      s+='<path d="M35 52 Q32 78 42 90 Q46 80 50 92 Q54 80 58 90 Q68 78 65 52 Q58 61 50 60 Q42 61 35 52Z" fill="#a9cbb4"/>'
        +'<path d="M41 64 q-2 12 1 20 M50 66 q0 14 0 22 M59 64 q2 12-1 20" stroke="#7fae94" stroke-width="2.6" fill="none" opacity=".9"/>'
        +mouth(50,59,4.2,'stern');
    } else if(art==='smuggler'){
      s+='<path d="M37 54 Q40 65 50 66.5 Q60 65 63 54 Q61 63 50 64 Q39 63 37 54Z" fill="rgba(46,33,25,.38)"/>'
        +'<path d="M60 47 l4.5 6" stroke="rgba(150,80,60,.75)" stroke-width="1.7" stroke-linecap="round"/>'
        +mouth(50,59,5,'smirk');
    } else {
      s+=mouth(50,59,5.2,'lips');
    }
  }

  /* costume detail over torso */
  if(art==='keeper'){
    s+='<path d="M40 70 L50 84 L60 70 L64 72 L52 92 L48 92 L36 72Z" fill="#16283f"/>'
      +'<path d="M43 71 L50 80 L57 71 L54 69 L50 74 L46 69Z" fill="#f0e3c2"/>'
      +'<circle cx="50" cy="88" r="2.2" fill="#e8bc55"/><circle cx="50" cy="95" r="2.2" fill="#e8bc55"/>'
      +'<path d="M30 76 Q40 72 44 76 M70 76 Q60 72 56 76" stroke="#16283f" stroke-width="2.4" fill="none" opacity=".7"/>'
      /* arm raised holding the lantern */
      +'<path d="M70 80 Q80 78 81 69 L87 71 Q85 85 73 89Z" fill="'+suit[1]+'"/>'
      +'<path d="M80 70 q4-3 6.5 0 q1 4-3 5 q-4.5 0-3.5-5Z" fill="'+skin[1]+'"/>'
      +lantern(82,83,0.66);
  } else if(art==='smuggler'){
    s+='<path d="M34 68 Q50 76 66 68 L68 78 Q50 87 32 78Z" fill="#b04438"/>'
      +'<path d="M38 72 Q50 78 62 72 M36 77 Q50 84 64 77" stroke="#7e2d24" stroke-width="2.6" fill="none"/>'
      +'<path d="M60 78 L64 92 L54 94 L52 80Z" fill="#a83a30"/>'
      +'<path d="M24 100 L66 72 L72 78 L36 100Z" fill="#241a12" opacity=".85"/>'
      +'<rect x="46" y="82" width="9" height="7" rx="1.6" fill="#c9a24d" transform="rotate(-32 50 85)"/>';
  } else if(art==='admiral'){
    s+='<path d="M18 78 Q26 71 36 70 L34 78 Q26 79 20 84Z M82 78 Q74 71 64 70 L66 78 Q74 79 80 84Z" fill="#e8a54b"/>'
      +'<path d="M22 82 v6 M28 80 v6 M72 80 v6 M78 82 v6" stroke="#c9822e" stroke-width="2.2"/>'
      +'<path d="M42 72 L50 84 L58 72 L62 74 L50 92 L38 74Z" fill="#33170f"/>'
      +'<circle cx="38" cy="88" r="3" fill="#e8bc55"/><path d="M36 84 h4 l-1 5 h-2Z" fill="#c94f43"/>'
      +'<circle cx="62" cy="88" r="3" fill="#dfe9f2"/><path d="M60 84 h4 l-1 5 h-2Z" fill="#35719e"/>';
  } else if(art==='king'){
    s+='<path d="M36 70 Q50 80 64 70 L68 78 Q50 90 32 78Z" fill="#c9a24d"/>'
      +'<path d="M40 74 Q50 81 60 74" stroke="#8a5a1d" stroke-width="2.4" fill="none"/>'
      +'<circle cx="50" cy="84" r="4.4" fill="#4fb3d9"/><circle cx="50" cy="84" r="4.4" fill="none" stroke="#e8bc55" stroke-width="1.8"/>'
      +'<path d="M28 84 Q36 80 42 84 M72 84 Q64 80 58 84" stroke="#0c2b23" stroke-width="2.6" fill="none" opacity=".8"/>';
  } else {
    s+='<path d="M30 78 q6-5 12 0 M58 78 q6-5 12 0 M38 88 q6-5 12 0 M52 90 q6-5 12 0" stroke="'+C(hue,50,26)+'" stroke-width="2.8" fill="none" opacity=".8"/>'
      +'<path d="M24 74 Q16 66 18 56 Q26 62 28 70Z M76 74 Q84 66 82 56 Q74 62 72 70Z" fill="'+C(hue,52,40)+'"/>';
  }
  s+='</g>'
    +'<circle cx="50" cy="50" r="46.5" fill="none" stroke="#c9a24d" stroke-width="2.6"/>'
    +'<path d="M16 24 A45 45 0 0 1 42 6.5" stroke="#ffe9b8" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.55"/>'
    +'</svg>';
  return s;
}
function relicIcon(icon){
  var paths={key:'M38 62 a16 16 0 1 1 12-12 l26-26 M64 36 l10 10 M54 46 l8 8',
    bell:'M50 20 a24 24 0 0 1 24 24 c0 16 6 22 6 22 H20 s6-6 6-22 a24 24 0 0 1 24-24 M42 78 a8 8 0 0 0 16 0',
    coat:'M36 18 L20 34 L30 44 V84 H70 V44 L80 34 L64 18 Q50 30 36 18Z',
    lens:'M50 14 a36 36 0 1 0 0 72 a36 36 0 1 0 0-72 M50 30 a20 20 0 1 0 0 40 a20 20 0 1 0 0-40',
    net:'M18 24 h64 M18 46 h64 M18 68 h64 M30 14 v66 M50 14 v66 M70 14 v66',
    anchor:'M50 16 v56 M30 34 h40 M22 58 a28 20 0 0 0 56 0 M22 58 l-4-12 M22 58 l12-4 M78 58 l4-12 M78 58 l-12-4',
    jar:'M34 28 h32 v10 h6 v40 a8 8 0 0 1-8 8 H36 a8 8 0 0 1-8-8 V38 h6Z',
    compass:'M50 12 a38 38 0 1 0 0 76 a38 38 0 1 0 0-76 M64 36 L54 54 L36 64 L46 46Z'};
  return '<svg viewBox="0 0 100 100" class="art-svg" aria-hidden="true">'
    +'<circle cx="50" cy="50" r="46" fill="#2b2118"/><circle cx="50" cy="50" r="46" fill="none" stroke="#c9a24d" stroke-width="3"/>'
    +'<path d="'+(paths[icon]||paths.key)+'" stroke="#ffd98a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

/* v8: AI-painted illustration assets (local files, offline) */
function imgArt(src,cls,alt){ return '<img class="'+cls+'" src="'+src+'" alt="'+(alt||'')+'" draggable="false">'; }
function cardArtImg(card){ return imgArt('assets/art-'+card.art+'.webp','art-img',card.name); }
function creatureImg(art){ return imgArt('assets/art-'+art+'.webp','art-img',art); }
function heroImg(art,hue,pose){
  var src='assets/hero-'+art+(pose?'-'+pose:'')+'.webp';
  return '<span class="hero-frame">'+imgArt(src,'hero-img',art)+'</span>';
}
root.TLArt={creature:creatureImg,cardArt:cardArtImg,hero:heroImg,relicIcon:relicIcon};
})(typeof window!=='undefined'?window:globalThis);
