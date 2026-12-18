// PEKING CLASH UI — rendering, input, stage-combat animation. Logic in engine.js.
(function () {
'use strict';
var D=window.TLData, E=window.TLEngine, A=window.TLArt, S=window.TLAudio, I=window.TLI18n;
var t=I.t;
var $=function(id){return document.getElementById(id);};
var run=null, selHand=-1, selAttacker=-1, shownGlory=0, busy=false;

/* living stage: gold dust drifting in the footlights (transform/opacity only) */
(function(){ var scene=$('scene'); if(!scene) return;
  for(var j=0;j<9;j++){ var m=document.createElement('div'); m.className='mote';
    var ms=2+Math.random()*3;
    m.style.cssText='left:'+(4+Math.random()*92)+'%;top:'+(14+Math.random()*76)+'%;width:'+ms+'px;height:'+ms+'px;'
      +'animation-duration:'+(3.5+Math.random()*4)+'s;animation-delay:-'+(Math.random()*5)+'s';
    scene.appendChild(m); }
})();

/* 3D hover tilt: cards lean toward the cursor, avatars turn to follow it.
   Transform-only, delegated, restores the element's own base transform. */
(function(){
  var SEL='.card,.node-card,.relic-card,.hero-portrait,#titleHero,#endArt';
  var current=null;
  function reset(el){ if(el){ el.style.transform=el.dataset.baseT||''; } }
  document.addEventListener('mousemove',function(e){
    var el=e.target.closest?e.target.closest(SEL):null;
    if(el!==current){ reset(current); current=el;
      if(el&&el.dataset.baseT===undefined) el.dataset.baseT=el.style.transform||''; }
    if(!el) return;
    var r=el.getBoundingClientRect();
    var px=(e.clientX-r.left)/r.width-0.5, py=(e.clientY-r.top)/r.height-0.5;
    var isAvatar=el.classList.contains('hero-portrait')||el.id==='titleHero'||el.id==='endArt';
    if(isAvatar){
      el.style.transform='rotateY('+(px*34)+'deg) rotateX('+(-py*20)+'deg) scale(1.07)';
    } else if(el.classList.contains('card')){
      var lift=el.closest('#hand')?-26:-12;
      el.style.transform=(el.dataset.baseT||'')+' translateY('+lift+'px) scale(1.09)'
        +' rotateX('+(-py*17)+'deg) rotateY('+(px*20)+'deg)';
      el.style.zIndex=12;
    } else {
      el.style.transform='translateY(-8px) scale(1.04) rotateX('+(-py*11)+'deg) rotateY('+(px*13)+'deg)';
    }
  },{passive:true});
  document.addEventListener('mouseleave',function(){ reset(current); current=null; });
})();

function toast(msg){ var t=$('toast'); t.textContent=msg; t.classList.remove('hidden');
  clearTimeout(t._h); t._h=setTimeout(function(){t.classList.add('hidden');},2100); }
function show(id){ if(id!=='battle'){ $('toast').classList.add('hidden'); $('fxLayer').innerHTML=''; }
  ['title','map','battle','reward','end'].forEach(function(x){
  $('screen-'+x).classList.toggle('hidden',x!==id); }); }

function cardHTML(id,opts){
  opts=opts||{}; var c=D.CARDS[id];
  var stats=c.kind==='minion'
    ? '<div class="stats"><span class="atk">'+c.atk+'</span><span class="chp">'+c.hp+'</span></div>' : '';
  return '<button class="card rar-'+c.rar+(opts.cls?' '+opts.cls:'')+'" '+(opts.attrs||'')+(opts.disabled?' disabled':'')+'>'
    +'<span class="cost">'+c.cost+'</span>'
    +'<div class="art">'+A.cardArt(c)+'</div>'
    +'<span class="rar">'+I.rar(c.rar)+'</span>'
    +'<div class="cname">'+I.cardName(id,c.name)+'</div><div class="ctext">'+I.cardText(id,c.text)+'</div>'
    +stats+(opts.key?'<span class="keyhint">'+opts.key+'</span>':'')+'</button>';
}
function renderTop(){
  $('hpBox').textContent=run?((I.lang==='zh'?'生命 ':'HP ')+Math.max(0,run.hp)+' / '+run.maxhp):'';
  $('relicBar').innerHTML=run?run.relics.map(function(r){
    return '<div class="relic-chip" title="'+I.relicName(r,D.RELICS[r].name)+' — '+I.relicText(r,D.RELICS[r].text)+'">'+A.relicIcon(D.RELICS[r].icon)+'</div>';
  }).join(''):'';
  animateGlory();
  var mb=$('multBadge');
  if(run&&run.battle&&run.phase==='battle'&&run.battle.chain>0){
    mb.textContent='×'+E.mult(run).toFixed(1).replace(/\.0$/,'')+' '+t('chain')+' '+run.battle.chain;
  } else mb.textContent='';
}
function animateGlory(){
  var target=run?run.glory:0, el=$('gloryNum');
  if(shownGlory===target){ el.textContent=target.toLocaleString(); return; }
  var from=shownGlory, start=performance.now();
  function step(t){ var p=Math.min(1,(t-start)/650), e=1-Math.pow(1-p,3);
    shownGlory=Math.round(from+(target-from)*e);
    el.textContent=shownGlory.toLocaleString();
    if(p<1) requestAnimationFrame(step); }
  requestAnimationFrame(step);
  var mb=$('multBadge'); mb.classList.remove('hot'); void mb.offsetWidth; mb.classList.add('hot');
}

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang = I.lang==='zh' ? 'zh-CN' : 'en';
  document.title = t('pageTitle');
  $('brand').textContent = t('brand');
  $('gloryLabel').textContent = t('glory');
  $('gloryBox').title = t('gloryTitle');
  $('muteBtn').title = t('soundTitle');
  $('langBtn').textContent = t('langBtn');
  $('gameTitle').textContent = t('gameTitle');
  $('tagline').textContent = t('tagline');
  $('startBtn').textContent = t('startBtn');
  $('howto').innerHTML = t('howto');
  $('keysHint').textContent = t('keysHint');
  $('mapTitle').textContent = t('mapTitle');
  $('laneL').textContent = t('laneFlankL');
  $('laneC').textContent = t('laneCenter');
  $('laneR').textContent = t('laneFlankR');
  $('skipReward').textContent = t('skipReward');
  $('againBtn').textContent = t('againBtn');
}
function rerender(){
  applyLang();
  if(!run){ renderTitle(); return; }
  if(run.phase==='map') renderMap();
  else if(run.phase==='battle') renderBattle();
  else if(run.phase==='reward') renderReward();
  else renderEnd();
}
function toggleLang(){ I.toggle(); S.click(); rerender(); }
$('langBtn').onclick = toggleLang;

/* ---------- title ---------- */
function renderTitle(){
  show('title'); renderTop();
  $('titleHero').innerHTML=A.hero('keeper',45);
  $('titleCards').innerHTML=['whale','phoenix','kraken','angler'].map(function(id){return cardHTML(id);}).join('');
}
$('startBtn').onclick=function(){ S.click(); run=E.newRun((Date.now()%1000000000)|0); shownGlory=0;
  selHand=-1; selAttacker=-1; renderMap(); };
$('againBtn').onclick=function(){ S.click(); run=E.newRun((Date.now()%1000000000)|0); shownGlory=0; renderMap(); };
$('muteBtn').onclick=function(){ $('muteBtn').classList.toggle('muted',S.toggle()); };

/* ---------- map ---------- */
/* hand-drawn line icons for route nodes (no emoji) */
function nodeIcon(kind){
  var paths={
    battle:'<path d="M4 20L16 8M16 8l3-4-1 5zM4 20l2.5-.5L6 17z"/><path d="M20 20L8 8M8 8L5 4l1 5zM20 20l-2.5-.5L18 17z"/>',
    elite:'<path d="M12 3c4.5 0 7 3.2 7 8 0 5.5-3 10-7 10S5 16.5 5 11c0-4.8 2.5-8 7-8z"/><path d="M7.5 9.5c1.2-1 2.8-1 4 0M12.5 9.5c1.2-1 2.8-1 4 0"/><circle cx="9.5" cy="12" r="1.1"/><circle cx="14.5" cy="12" r="1.1"/><path d="M9 17.5c2 1.2 4 1.2 6 0"/>',
    rest:'<path d="M5 12h11l-1.2 6.5a2 2 0 0 1-2 1.5H8.2a2 2 0 0 1-2-1.5z"/><path d="M16 13.5c2.6-.4 4.4 1 4.4 2.8 0 2-1.8 3.2-4.2 3"/><path d="M5 12L2.6 9.6M8.5 12a2.8 2.8 0 0 1 5 0M10 5.5c-.8-1 .8-1.6 0-2.6"/>',
    relic:'<path d="M6 21V3"/><path d="M6 4h12l-3 4 3 4H6"/><path d="M6 16h7l-2 2.6L13 21H6"/>',
    boss:'<path d="M7 4c1.8 1.4 8.2 1.4 10 0M8 8c0 6 1.6 10 4 13 2.4-3 4-7 4-13"/><path d="M10.2 9c.4 4.4 1 7.6 1.8 9.6.8-2 1.4-5.2 1.8-9.6"/>'
  };
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '
    +'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[kind]+'</svg>';
}
var NODE_INFO={
  battle:{name:'nodeBattle',desc:'nodeBattleDesc'},
  elite:{name:'nodeElite',desc:'nodeEliteDesc'},
  rest:{name:'nodeRest',desc:'nodeRestDesc'},
  relic:{name:'nodeRelic',desc:'nodeRelicDesc'},
  boss:{name:'nodeBoss',desc:'nodeBossDesc'}
};
function renderMap(){
  show('map'); renderTop();
  $('mapSub').textContent=t('mapSub',{step:run.step+1,hp:run.hp,maxhp:run.maxhp,deck:run.deck.length,relics:run.relics.length});
  var h='';
  for(var i=0;i<5;i++){
    if(i) h+='<div class="map-link"></div>';
    h+='<div class="map-dot '+(i<run.step?'done':i===run.step?'now':'')+'">'+(i<run.step?'✓':(i+1))+'</div>';
  }
  $('mapPath').innerHTML=h;
  $('mapOpts').innerHTML=run.mapOpts.map(function(t){
    var n=NODE_INFO[t];
    return '<button class="node-card" data-node="'+t+'"><span class="nicon">'+nodeIcon(t)+'</span><b>'+I.t(n.name)+'</b><span>'+I.t(n.desc)+'</span></button>';
  }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('[data-node]'),function(el){
    el.onclick=function(){ S.click(); E.pickNode(run,el.getAttribute('data-node')); afterAction(); };
  });
  var counts={}; run.deck.forEach(function(id){counts[id]=(counts[id]||0)+1;});
  $('deckInfo').innerHTML='<b>'+t('yourDeck')+'</b> '+Object.keys(counts).map(function(id){
    return I.cardName(id,D.CARDS[id].name)+(counts[id]>1?' ×'+counts[id]:''); }).join(' · ');
}

/* ---------- battle ---------- */
function minionHTML(side,lane){
  var b=run.battle, m=(side==='me'?b.boardMe:b.boardFoe)[lane];
  if(!m){
    var hint=selHand>=0&&D.CARDS[b.hand[selHand]].kind==='minion'&&side==='me';
    return '<div class="lane '+(lane===1?'center':'')+(hint?' empty-hint':'')+'" data-lane="'+side+lane+'">'
      +'<span class="lane-ghost">'+(hint?'+':'')+'</span></div>';
  }
  var c=D.CARDS[m.id], cls='minion';
  if(side==='me'&&m.canAttack) cls+=' ready';
  if(side==='me'&&!m.canAttack) cls+=' sleepy';
  if(selAttacker===lane&&side==='me') cls+=' attacker';
  if(side==='foe'&&(selAttacker>=0||(selHand>=0&&needsFoeTarget()))) cls+=' targetable';
  var kw=m.kw.map(function(k){return I.kw(k);}).join(' · ');
  return '<div class="lane '+(lane===1?'center':'')+'" data-lane="'+side+lane+'">'
    +'<div class="'+cls+'" data-minion="'+side+lane+'">'
    +'<div class="art">'+A.cardArt(c)+'</div>'
    +'<div class="mname">'+I.cardName(m.id,c.name)+'</div><div class="kw">'+kw+'</div>'
    +(m.shield?'<span class="shieldpip">'+m.shield+'</span>':'')
    +'<span class="atk">'+E.effAtk(run,side,lane)+'</span>'
    +'<span class="chp'+(m.hp<m.maxhp?' hurt':'')+'">'+m.hp+'</span>'
    +'</div></div>';
}
function needsFoeTarget(){
  if(selHand<0) return false; var c=D.CARDS[run.battle.hand[selHand]];
  return c&&(c.fx==='dmg3'||c.fx==='harpoon'||c.fx==='undertow');
}
function heroRow(side){
  var b=run.battle;
  if(side==='foe'){
    return '<div class="hero-portrait'+((selAttacker>=0||needsFoeTarget())?' targetable':'')+'" id="foePortrait">'
      +A.hero(b.foeArt,b.foeHue)+'</div>'
      +'<div class="hero-meta"><div class="hero-name">'+I.foeName(b.foeName)+'</div>'
      +'<div class="hero-quote">“'+I.foeQuote(b.foeName,b.quote)+'”</div>'
      +'<div class="hpbar"><i style="width:'+Math.max(0,b.foeHp/b.foeMax*100)+'%"></i>'
      +'<span>'+Math.max(0,b.foeHp)+' / '+b.foeMax+'</span></div></div>'
      +'<div class="turn-pill">'+t('turnDeck',{turn:b.turn,deck:b.foeDeck.length})+'</div>';
  }
  var orbs='';
  for(var i=0;i<Math.max(b.maxEnergy,b.energy);i++)
    orbs+='<span class="orb'+(i<b.energy?'':' spent')+'"></span>';
  return '<div class="hero-portrait" id="mePortrait">'+A.hero('keeper',45)+'</div>'
    +'<div class="hero-meta"><div class="hero-name">'+t('youName')+'</div>'
    +'<div class="hero-quote">'+t('youQuote')+'</div>'
    +'<div class="hpbar me"><i style="width:'+Math.max(0,run.hp/run.maxhp*100)+'%"></i>'
    +'<span>'+Math.max(0,run.hp)+' / '+run.maxhp+'</span></div></div>'
    +'<div class="controls"><div id="energyBox">'+orbs+'</div>'
    +'<button id="powerBtn" '+(b.powerUsed||b.energy<2?'disabled':'')+' title="'+t('powerTitle')+'">'+t('powerBtn')+'</button>'
    +'<button id="endTurnBtn">'+t('endTurnBtn')+'</button></div>';
}
function renderBattle(){
  show('battle'); renderTop();
  var b=run.battle;
  $('foeRow').innerHTML=heroRow('foe');
  $('meRow').innerHTML=heroRow('me');
  var board=$('board'); board.className=b.tide;
  $('boardFoe').innerHTML=[0,1,2].map(function(l){return minionHTML('foe',l);}).join('');
  $('boardMe').innerHTML=[0,1,2].map(function(l){return minionHTML('me',l);}).join('');
  var tb=$('tideBadge'); tb.className=b.tide; tb.id='tideBadge';
  tb.textContent=b.tide==='flood'?t('tideFlood'):t('tideEbb');
  $('chainBadge').textContent=b.chain>0?t('chainBadge',{chain:b.chain,mult:E.mult(run).toFixed(1).replace(/\.0$/,'')}):'';
  var n=b.hand.length;
  $('hand').innerHTML=b.hand.map(function(id,i){
    var c=D.CARDS[id], rot=(i-(n-1)/2)*3.2, lift=Math.abs(i-(n-1)/2)*7;
    return cardHTML(id,{key:i+1,disabled:c.cost>b.energy,
      cls:(selHand===i?'selected':'')+(justDealt?' dealt':''),
      attrs:'data-hand="'+i+'" style="transform:rotate('+rot+'deg) translateY('+lift+'px)"'});
  }).join('')||'<div id="hintLine">'+t('handEmpty')+'</div>';
  bindBattle();
}
var justDealt=false;
function bindBattle(){
  Array.prototype.forEach.call(document.querySelectorAll('[data-hand]'),function(el){
    el.onclick=function(){ onHandClick(+el.getAttribute('data-hand')); };
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-lane]'),function(el){
    el.onclick=function(){ onLaneClick(el.getAttribute('data-lane')); };
  });
  var fp=$('foePortrait'); if(fp) fp.onclick=onFoeHeroClick;
  var pb=$('powerBtn'); if(pb) pb.onclick=function(){ if(E.heroPower(run)){selHand=-1;afterAction();} };
  var eb=$('endTurnBtn'); if(eb) eb.onclick=endTurnUI;
}
function onHandClick(i){
  if(busy) return; var b=run.battle, c=D.CARDS[b.hand[i]]; if(!c) return;
  if(c.cost>b.energy){ toast(t('toastEnergy')); return; }
  selAttacker=-1;
  if(c.kind==='spell'&&!needsTarget(c)){
    if(E.playCard(run,i,{})){ selHand=-1; afterAction(); } return;
  }
  selHand=selHand===i?-1:i; S.click(); renderBattle();
  if(selHand>=0) toast(c.kind==='minion'?t('toastLane'):c.fx==='buff'?t('toastBuff'):t('toastTarget'));
}
function needsTarget(c){ return ['dmg3','harpoon','buff','undertow'].indexOf(c.fx)>=0; }
function onLaneClick(key){
  if(busy) return;
  var side=key.slice(0,2)==='me'?'me':'foe', lane=+key.slice(-1), b=run.battle;
  if(selHand>=0){
    var c=D.CARDS[b.hand[selHand]], target=null;
    if(c.kind==='minion'&&side==='me') target={lane:lane};
    else if(c.fx==='buff'&&side==='me') target={side:'me',lane:lane};
    else if(needsFoeTarget()&&side==='foe') target={side:'foe',lane:lane};
    if(target){
      if(E.playCard(run,selHand,target)){ selHand=-1; afterAction(); }
      else toast(t('toastInvalid'));
      return;
    }
  }
  if(side==='me'&&b.boardMe[lane]&&b.boardMe[lane].canAttack){
    selAttacker=selAttacker===lane?-1:lane; selHand=-1; S.click(); renderBattle();
    if(selAttacker>=0) toast(t('toastAttackWho'));
    return;
  }
  if(side==='foe'&&selAttacker>=0){
    if(E.attack(run,selAttacker,{lane:lane})){ selAttacker=-1; afterAction(); }
    else toast(t('toastGuard'));
  }
}
function onFoeHeroClick(){
  if(busy) return;
  if(selHand>=0&&needsFoeTarget()){
    if(E.playCard(run,selHand,{hero:'foe'})){ selHand=-1; afterAction(); }
    else toast(t('toastInvalid'));
    return;
  }
  if(selAttacker>=0){
    if(E.attack(run,selAttacker,{hero:true})){ selAttacker=-1; afterAction(); }
    else toast(t('toastGuard'));
  }
}
function endTurnUI(){
  if(busy||run.phase!=='battle') return;
  busy=true; selHand=-1; selAttacker=-1;
  E.endTurn(run); justDealt=true;
  afterAction(function(){ busy=false; justDealt=false; if(run.phase==='battle') renderBattle(); });
}

/* ---------- fx from engine events ---------- */
function centerOf(sel){
  var el=document.querySelector(sel); if(!el) return null;
  var r=el.getBoundingClientRect(); return {x:r.left+r.width/2,y:r.top+r.height/2,el:el};
}
function floater(pos,text,color,size,cls){
  if(!pos) return; var d=document.createElement('div');
  d.className='floater'+(cls?' '+cls:''); d.textContent=text;
  d.style.left=pos.x+'px'; d.style.top=pos.y+'px';
  d.style.color=color; d.style.fontSize=(size||30)+'px';
  $('fxLayer').appendChild(d); setTimeout(function(){d.remove();},cls==='chainburst'?1050:1200);
}
function burst(pos,color,n){
  if(!pos) return;
  for(var i=0;i<(n||14);i++){ var p=document.createElement('div'); p.className='particle';
    var a=Math.random()*Math.PI*2, dist=40+Math.random()*80, sz=4+Math.random()*7;
    p.style.cssText='left:'+pos.x+'px;top:'+pos.y+'px;width:'+sz+'px;height:'+sz+'px;background:'+color;
    p.style.setProperty('--dx',Math.cos(a)*dist+'px');
    p.style.setProperty('--dy',(Math.sin(a)*dist-30)+'px');
    $('fxLayer').appendChild(p); setTimeout(function(el){return function(){el.remove();};}(p),850);
  }
}


/* --- v9 stage-combat fx: sleeve/blade arcs, shock rings, curtain banners --- */
function slash(pos,flip,big){
  if(!pos) return; var d=document.createElement('div');
  d.className='slash'+(big?' slash-big':'');
  d.style.left=pos.x+'px'; d.style.top=pos.y+'px';
  d.style.setProperty('--rot',(flip?148:-32)+(Math.random()*16-8)+'deg');
  d.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true">'
    +'<path class="arc-sleeve" d="M8 84 Q46 4 94 22"/>'
    +'<path class="arc-blade" d="M14 90 Q52 14 96 30"/>'
    +(big?'<path class="arc-blade arc2" d="M20 96 Q60 26 98 44"/>':'')+'</svg>';
  $('fxLayer').appendChild(d); setTimeout(function(){d.remove();},420);
}
function ring(pos,color){
  if(!pos) return; var d=document.createElement('div');
  d.className='ring'; d.style.left=pos.x+'px'; d.style.top=pos.y+'px';
  if(color) d.style.borderColor=color;
  $('fxLayer').appendChild(d); setTimeout(function(){d.remove();},560);
}
function banner(text,cls){
  var d=document.createElement('div');
  d.className='turnbanner'+(cls?' '+cls:''); d.textContent=text;
  $('fxLayer').appendChild(d); setTimeout(function(){d.remove();},1150);
}
function shakeScreen(big){
  var app=$('app'), cls=big?'hitshake-big':'hitshake';
  app.classList.remove('hitshake','hitshake-big'); void app.offsetWidth;
  app.classList.add(cls);
  setTimeout(function(){app.classList.remove(cls);},360);
}
function flashEl(el){
  if(!el) return;
  el.classList.remove('hitflash'); void el.offsetWidth; el.classList.add('hitflash');
  setTimeout(function(){el.classList.remove('hitflash');},380);
}
/* played card flies from the hand to centre stage, hero surges with it */
function flyCard(id){
  var c=D.CARDS[id]; if(!c) return;
  var from={x:innerWidth/2,y:innerHeight-96}, to=centerOf('#boardMid')||{x:innerWidth/2,y:innerHeight/2};
  var d=document.createElement('div'); d.className='flycard';
  d.innerHTML='<div class="art">'+A.cardArt(c)+'</div><div class="fname">'+I.cardName(id,c.name)+'</div>';
  d.style.left=from.x+'px'; d.style.top=from.y+'px';
  d.style.setProperty('--dx',(to.x-from.x)+'px');
  d.style.setProperty('--dy',(to.y-from.y)+'px');
  $('fxLayer').appendChild(d); setTimeout(function(){d.remove();},520);
  var me=$('mePortrait');
  if(me){ me.classList.remove('strike-me'); void me.offsetWidth; me.classList.add('strike-me');
    setTimeout(function(){me.classList.remove('strike-me');},480); }
}

/* pose swaps: painted attack/hurt portraits for every hero; when a pose
   file is missing the portrait falls back to a lunge/shake animation */
var POSE_MISSING={};
function poseHero(side,kind){
  var b=run&&run.battle; if(!b) return;
  var art=side==='foe'?b.foeArt:'keeper';
  var port=$(side==='foe'?'foePortrait':'mePortrait');
  var img=port?port.querySelector('.hero-img'):null;
  /* motion fallback / accompaniment: attacker surges, victim recoils */
  if(port){ var cls=kind==='atk'?(side==='foe'?'strike-foe':'strike-me'):'recoil';
    port.classList.remove('strike-me','strike-foe','recoil'); void port.offsetWidth;
    port.classList.add(cls);
    setTimeout(function(){port.classList.remove(cls);},500); }
  if(!img||POSE_MISSING[art+'-'+kind]) return;
  var base='assets/hero-'+art+'.webp';
  img.onerror=function(){ POSE_MISSING[art+'-'+kind]=true; img.onerror=null; img.src=base; };
  img.src='assets/hero-'+art+'-'+kind+'.webp';
  clearTimeout(img._poseT);
  img._poseT=setTimeout(function(){ img.onerror=null; img.src=base; },680);
}
function lanePos(side,lane){ return centerOf('[data-lane="'+side+lane+'"]'); }
var fxSkip=false;
document.addEventListener('pointerdown',function(){ fxSkip=true; },{passive:true});
function processEvents(done){
  var evs=run.events.splice(0), i=0; fxSkip=false;
  function next(){
    if(i>=evs.length){ fxSkip=false; if(done) done(); return; }
    var e=evs[i++], delay=90;
    switch(e.t){
      case 'battleStart': S.battleStart(); banner(I.foeName(e.name),'banner-foe'); delay=560; break;
      case 'foeTurn': S.foeTurn(); banner(t('foeTurn'),'banner-small'); delay=340; break;
      case 'play': S.play(e.chain); flyCard(e.id);
        if(D.CARDS[e.id]&&D.CARDS[e.id].kind==='spell') poseHero('me','atk');
        if(e.chain>=2){ S.chain(e.chain);
          floater(centerOf('#boardMid'),t('chainFloater',{chain:e.chain})
            +(e.mult?' · ×'+e.mult.toFixed(1).replace(/\.0$/,''):''),'#ffd98a',36,'chainburst'); }
        delay=210; break;
      case 'summon': S.summon(); ring(lanePos(e.side,e.lane));
        burst(lanePos(e.side,e.lane),'#ffd98a',10); delay=150; break;
      case 'attack': {
        S.slash();
        var el=document.querySelector('[data-minion="'+e.side+e.lane+'"]');
        var tgt=e.target&&e.target.hero
          ? centerOf(e.side==='me'?'#foePortrait':'#mePortrait')
          : lanePos(e.side==='me'?'foe':'me',e.target?e.target.lane:1);
        if(el&&tgt){ var r=el.getBoundingClientRect();
          el.style.setProperty('--dx',((tgt.x-(r.left+r.width/2))*0.72)+'px');
          el.style.setProperty('--dy',((tgt.y-(r.top+r.height/2))*0.72)+'px');
          el.style.setProperty('--rot',(e.side==='me'?-4:4)+'deg');
          el.classList.remove('lunge-dir'); void el.offsetWidth; el.classList.add('lunge-dir');
          setTimeout(function(x){return function(){x.classList.remove('lunge-dir');};}(el),460);
        }
        if(e.side==='foe') poseHero('foe','atk');
        if(tgt) setTimeout(function(p,f){return function(){slash(p,f,false);};}(tgt,e.side==='foe'),170);
        delay=290; break; }
      case 'minionHit': { var big=e.n>=6, pos=lanePos(e.side,e.lane);
        S.hit(big); slash(pos,e.side==='me',big); ring(pos,big?'#ffd98a':'#e8a0b4');
        flashEl(document.querySelector('[data-minion="'+e.side+e.lane+'"]')
          ||document.querySelector('[data-lane="'+e.side+e.lane+'"]'));
        floater(pos,'-'+e.n+(big?' '+t('crit'):''),e.side==='foe'?'#ffd166':'#ff9d8a',
          big?46:34,big?'crit':'');
        burst(pos,'#ffb35c',big?20:12);
        if(big) shakeScreen(false);
        delay=190; break; }
      case 'heroHit': { var hbig=e.n>=6; S.hit(hbig); poseHero(e.side,'hurt');
        var hpos=centerOf(e.side==='foe'?'#foePortrait':'#mePortrait');
        slash(hpos,e.side==='me',hbig); ring(hpos,hbig?'#ffd98a':'#e8a0b4');
        floater(hpos,'-'+e.n+(hbig?' '+t('crit'):''),e.side==='foe'?'#ffd166':'#ff9d8a',
          hbig?52:38,hbig?'crit':'');
        burst(hpos,'#ff7a66',hbig?24:16); shakeScreen(hbig);
        if(hpos&&hpos.el){ hpos.el.classList.remove('shake','ouch'); void hpos.el.offsetWidth;
          hpos.el.classList.add('shake','ouch');
          setTimeout(function(el){return function(){el.classList.remove('shake','ouch');};}(hpos.el),560); }
        delay=240; break; }
      case 'death': S.death(); ring(lanePos(e.side,e.lane),'#c9d6ee');
        burst(lanePos(e.side,e.lane),'#e8dcc0',22); delay=200; break;
      case 'heal': S.heal(); ring(centerOf(e.who==='me'?'#mePortrait':'#foePortrait'),'#7be495');
        floater(centerOf(e.who==='me'?'#mePortrait':'#foePortrait'),'+'+e.n,'#7be495',34); break;
      case 'buff': floater(lanePos('me',e.lane),'+2/+2','#7be495',32);
        ring(lanePos('me',e.lane),'#e8a0b4'); burst(lanePos('me',e.lane),'#e8a0b4',12); break;
      case 'power': S.slash(); poseHero('me','atk');
        slash(centerOf('#foePortrait'),false,true);
        floater(centerOf('#foePortrait'),t('powerBtn').split(' · ')[0],'#ffd98a',28); delay=200; break;
      case 'newTurn': S.tide();
        banner(t('turnBanner',{turn:e.turn})+' · '+t(e.tide==='flood'?'beatFast':'beatSlow'));
        delay=420; break;
      case 'battleWin': S.win(); burst(centerOf('#boardMid'),'#ffd98a',42);
        ring(centerOf('#boardMid')); delay=650; break;
      case 'lose': S.lose(); delay=650; break;
    }
    setTimeout(next,fxSkip?Math.min(delay,40):delay);
  }
  next();
}
function afterAction(done){
  // render destination screen first, then play fx over it (battle fx need battle DOM)
  if(run.phase==='battle') renderBattle();
  processEvents(function(){
    if(run.phase==='map') renderMap();
    else if(run.phase==='reward') renderReward();
    else if(run.phase==='win'||run.phase==='lose') renderEnd();
    else if(run.phase==='battle') renderBattle();
    renderTop();
    if(done) done();
  });
}

/* ---------- reward / end ---------- */
function renderReward(){
  show('reward'); renderTop();
  var r=run.reward;
  $('rewardTitle').textContent=r.kind==='relic'?t('relicCache'):t('spoils');
  $('rewardSub').textContent=r.kind==='relic'?t('relicChoose'):t('cardChoose');
  $('skipReward').style.display=r.kind==='card'?'':'none';
  $('rewardOpts').innerHTML=r.options.map(function(o,i){
    if(r.kind==='card') return cardHTML(o,{attrs:'data-reward="'+i+'"'});
    var rel=D.RELICS[o];
    return '<button class="relic-card" data-reward="'+i+'"><div class="ricon">'+A.relicIcon(rel.icon)+'</div>'
      +'<b>'+I.relicName(o,rel.name)+'</b><span>'+I.relicText(o,rel.text)+'</span></button>';
  }).join('');
  Array.prototype.forEach.call(document.querySelectorAll('[data-reward]'),function(el){
    el.onclick=function(){ S.chain(3); E.pickReward(run,+el.getAttribute('data-reward')); afterAction(); };
  });
}
$('skipReward').onclick=function(){ E.pickReward(run,-1); afterAction(); };
function renderEnd(){
  show('end'); renderTop();
  var win=run.phase==='win';
  $('endArt').innerHTML=A.hero(win?'keeper':'king',win?45:170);
  $('endTitle').textContent=win?t('endWinTitle'):t('endLoseTitle');
  $('endText').textContent=win?t('endWinText'):t('endLoseText',{step:run.step+1});
  $('endStats').innerHTML=
    '<div class="stat-box"><b>'+run.glory.toLocaleString()+'</b><span>'+t('statGlory')+'</span></div>'
    +'<div class="stat-box"><b>'+E.rating(run)+'</b><span>'+t('statRating')+'</span></div>'
    +'<div class="stat-box"><b>'+run.wins+'</b><span>'+t('statWins')+'</span></div>'
    +'<div class="stat-box"><b>'+run.deck.length+'</b><span>'+t('statDeck')+'</span></div>'
    +'<div class="stat-box"><b>'+run.relics.length+'</b><span>'+t('statRelics')+'</span></div>';
  if(win){ for(var i=0;i<5;i++) setTimeout(function(){
    burst({x:innerWidth*(0.2+Math.random()*0.6),y:innerHeight*(0.15+Math.random()*0.3)},
      ['#ffd98a','#c93a2e','#e8a0b4','#f2e6cf'][i%4],36); },i*220); }
}

/* ---------- keyboard ---------- */
document.addEventListener('keydown',function(e){
  if(!run) { if(e.key==='Enter') $('startBtn').click(); return; }
  if(run.phase==='battle'&&!busy){
    if(e.key>='1'&&e.key<='8'){ var i=+e.key-1;
      if(i<run.battle.hand.length) onHandClick(i); }
    else if(e.key==='Enter'||e.key===' '){ e.preventDefault(); endTurnUI(); }
    else if(e.key==='t'||e.key==='T'){
      var ready=[0,1,2].filter(function(l){return run.battle.boardMe[l]&&run.battle.boardMe[l].canAttack;});
      if(ready.length){ var idx=ready.indexOf(selAttacker);
        selAttacker=ready[(idx+1)%ready.length]; selHand=-1; renderBattle(); }
    }
    else if(e.key==='Escape'){ selHand=-1; selAttacker=-1; renderBattle(); }
  }
  else if((run.phase==='win'||run.phase==='lose')&&e.key==='Enter') $('againBtn').click();
});

applyLang();
renderTitle();
})();
