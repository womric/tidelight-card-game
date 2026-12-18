// TIDELIGHT engine — pure game logic, no DOM. UI consumes state + events.
(function (root) {
'use strict';
var D = root.TLData || (typeof require !== 'undefined' ? require('./data.js') : null);
function rand(s){ s.seed=(s.seed*1664525+1013904223)>>>0; return s.seed/4294967296; }
function shuffle(s,a){ for(var i=a.length-1;i>0;i--){var j=Math.floor(rand(s)*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
function ev(s,e){ s.events.push(e); }
function has(s,r){ return s.relics.indexOf(r)>=0; }
function newRun(seed){
  var s={seed:seed||1234567, phase:'map', step:0, hp:32, maxhp:32, glory:0,
    deck:D.STARTER.slice(), relics:[], events:[], battle:null, reward:null, mapOpts:[], wins:0};
  genMap(s); return s;
}
function genMap(s){
  var steps=[['battle'],['battle','elite'],['rest','relic'],['battle','elite'],['boss']];
  s.mapOpts = s.step<steps.length ? steps[s.step].slice() : [];
}
function pickNode(s,type){
  if(s.phase!=='map'||s.mapOpts.indexOf(type)<0) return false;
  if(type==='rest'){ s.hp=Math.min(s.maxhp,s.hp+12); ev(s,{t:'heal',who:'me',n:12}); s.step++; genMap(s); return true; }
  if(type==='relic'){
    var pool=Object.keys(D.RELICS).filter(function(r){return s.relics.indexOf(r)<0;});
    shuffle(s,pool); s.reward={kind:'relic',options:pool.slice(0,3)}; s.phase='reward'; return true;
  }
  startBattle(s,type); return true;
}
function foeFor(s,type){
  if(type==='elite') return D.ELITE;
  if(type==='boss') return D.FOES[2];
  return D.FOES[Math.min(s.step,1)];
}
function startBattle(s,type){
  var foe=foeFor(s,type);
  var b={type:type, foeName:foe.name, foeArt:foe.art, foeHue:foe.hue, quote:foe.quote,
    foeHp:foe.hp, foeMax:foe.hp, foePower:foe.power,
    foeDeck:shuffle(s,foe.deck.slice()), foeHand:[],
    boardMe:[null,null,null], boardFoe:[null,null,null],
    hand:[], draw:shuffle(s,s.deck.slice()), discard:[],
    energy:3, maxEnergy:3, turn:1, tide:'flood', chain:0, powerUsed:false, over:false};
  if(has(s,'brasskey')) b.energy+=1;
  s.battle=b; s.phase='battle';
  drawCards(s, has(s,'net')?6:5);
  ev(s,{t:'battleStart',name:foe.name});
}
function drawCards(s,n){
  var b=s.battle;
  for(var i=0;i<n;i++){
    if(!b.draw.length){ b.draw=shuffle(s,b.discard); b.discard=[]; }
    if(b.draw.length && b.hand.length<8) b.hand.push(b.draw.pop());
  }
}
function mult(s){ var step=has(s,'ember')?1:0.5; return 1+step*s.battle.chain; }
function effAtk(s,side,lane){
  var b=s.battle, m=(side==='me'?b.boardMe:b.boardFoe)[lane]; if(!m) return 0;
  var a=m.atk;
  if(side==='me' && b.tide==='flood' && lane===1) a+= has(s,'tidebell')?2:1;
  return a;
}
function addGlory(s,base){ var g=Math.round(base*mult(s)); s.glory+=g; return g; }
function summon(s,side,lane,cardId){
  var c=D.CARDS[cardId];
  var m={id:cardId,atk:c.atk,hp:c.hp,maxhp:c.hp,kw:c.kw.slice(),shield:0,
    canAttack:c.kw.indexOf('rush')>=0};
  if(side==='me'&&has(s,'anchor')&&m.kw.indexOf('guard')>=0){m.hp+=2;m.maxhp+=2;}
  (side==='me'?s.battle.boardMe:s.battle.boardFoe)[lane]=m;
  ev(s,{t:'summon',side:side,lane:lane,id:cardId});
  return m;
}
function damageHero(s,side,n,src){
  var b=s.battle;
  if(side==='me'&&src==='minion'&&has(s,'oilskin')) n=Math.max(0,n-1);
  if(side==='me'){ s.hp-=n; } else { b.foeHp-=n; addGlory(s,n*2); }
  ev(s,{t:'heroHit',side:side,n:n});
}
function damageMinion(s,side,lane,n){
  var board=side==='me'?s.battle.boardMe:s.battle.boardFoe, m=board[lane];
  if(!m) return;
  var blocked=Math.min(m.shield,n); m.shield-=blocked; n-=blocked; m.hp-=n;
  ev(s,{t:'minionHit',side:side,lane:lane,n:n+blocked});
  if(m.hp<=0){ board[lane]=null; ev(s,{t:'death',side:side,lane:lane,id:m.id});
    if(side==='foe') addGlory(s,10); }
}
function spellBonus(s){ return (has(s,'lens')?1:0)+(s.battle.tide==='flood'?1:0); }
function canPlay(s,handIdx,target){
  var b=s.battle; if(!b||b.over) return false;
  var c=D.CARDS[b.hand[handIdx]]; if(!c||c.cost>b.energy) return false;
  if(c.kind==='minion') return target&&target.lane>=0&&target.lane<3&&!b.boardMe[target.lane];
  switch(c.fx){
    case 'dmg3': case 'harpoon': return !!target&&(target.hero==='foe'||(target.side==='foe'&&b.boardFoe[target.lane]));
    case 'buff': return !!target&&target.side==='me'&&!!b.boardMe[target.lane];
    case 'undertow': return !!target&&target.side==='foe'&&!!b.boardFoe[target.lane]&&b.boardFoe[target.lane].hp<b.boardFoe[target.lane].maxhp;
    default: return true;
  }
}
function playCard(s,handIdx,target){
  if(!canPlay(s,handIdx,target)) return false;
  var b=s.battle, id=b.hand[handIdx], c=D.CARDS[id];
  b.hand.splice(handIdx,1); b.discard.push(id); b.energy-=c.cost; b.chain++;
  ev(s,{t:'play',id:id,chain:b.chain,mult:mult(s)});
  if(c.kind==='minion'){
    summon(s,'me',target.lane,id);
    if(c.onPlay==='zap1'){ var lanes=[0,1,2].filter(function(l){return b.boardFoe[l];});
      if(lanes.length) damageMinion(s,'foe',lanes[Math.floor(rand(s)*lanes.length)],1);
      else damageHero(s,'foe',1,'spell'); }
    if(c.onPlay==='draw1') drawCards(s,1);
    if(c.onPlay==='heal4'){ s.hp=Math.min(s.maxhp,s.hp+4); ev(s,{t:'heal',who:'me',n:4}); }
    if(c.onPlay==='wave2') for(var l=0;l<3;l++) if(b.boardFoe[l]) damageMinion(s,'foe',l,2);
  } else {
    var bonus=spellBonus(s);
    function hitTarget(n){ if(target.hero==='foe') damageHero(s,'foe',n,'spell');
      else damageMinion(s,'foe',target.lane,n); }
    switch(c.fx){
      case 'dmg3': hitTarget(3+bonus); break;
      case 'harpoon': hitTarget(5+bonus); drawCards(s,1); break;
      case 'mend': s.hp=Math.min(s.maxhp,s.hp+6); ev(s,{t:'heal',who:'me',n:6}); drawCards(s,1); break;
      case 'surge': for(var i=0;i<3;i++) if(b.boardFoe[i]) damageMinion(s,'foe',i,2+bonus); break;
      case 'storm': for(var j=0;j<3;j++) if(b.boardFoe[j]) damageMinion(s,'foe',j,4+bonus); break;
      case 'buff': var m=b.boardMe[target.lane]; m.atk+=2; m.hp+=2; m.maxhp+=2; ev(s,{t:'buff',lane:target.lane}); break;
      case 'energy': b.energy+=2; break;
      case 'beacon': b.boardMe.forEach(function(mm){if(mm)mm.atk+=2;}); drawCards(s,2); break;
      case 'undertow': damageMinion(s,'foe',target.lane,99); break;
      case 'draw2': drawCards(s,2); break;
    }
  }
  checkEnd(s); return true;
}
function heroPower(s){
  var b=s.battle; if(!b||b.over||b.powerUsed||b.energy<2) return false;
  b.energy-=2; b.powerUsed=true; b.chain++;
  ev(s,{t:'power'}); damageHero(s,'foe',2+spellBonus(s),'spell');
  checkEnd(s); return true;
}
function guardLanes(board){ return [0,1,2].filter(function(l){return board[l]&&board[l].kw.indexOf('guard')>=0;}); }
function attack(s,lane,target){
  var b=s.battle; if(!b||b.over) return false;
  var m=b.boardMe[lane]; if(!m||!m.canAttack) return false;
  var guards=guardLanes(b.boardFoe);
  if(guards.length && (target.hero||guards.indexOf(target.lane)<0)) return false;
  if(!target.hero && !b.boardFoe[target.lane]) return false;
  m.canAttack=false;
  ev(s,{t:'attack',side:'me',lane:lane,target:target});
  var atk=effAtk(s,'me',lane);
  if(target.hero){ damageHero(s,'foe',atk,'minion'); }
  else{
    var foe=b.boardFoe[target.lane], foeAtk=foe.atk, thorns=foe.kw.indexOf('thorns')>=0;
    damageMinion(s,'foe',target.lane,atk);
    if(b.boardMe[lane]) damageMinion(s,'me',lane,foeAtk);
    if(thorns&&b.boardMe[lane]) damageMinion(s,'me',lane,2);
  }
  if(m.kw.indexOf('lifesteal')>=0){ s.hp=Math.min(s.maxhp,s.hp+atk); ev(s,{t:'heal',who:'me',n:atk}); }
  checkEnd(s); return true;
}
function foeAttack(s,lane){
  var b=s.battle, m=b.boardFoe[lane]; if(!m) return;
  var guards=guardLanes(b.boardMe), targetLane=-1;
  if(guards.length) targetLane=guards[Math.floor(rand(s)*guards.length)];
  else {
    var mine=[0,1,2].filter(function(l){return b.boardMe[l];});
    var killable=mine.filter(function(l){return b.boardMe[l].hp+b.boardMe[l].shield<=m.atk;});
    if(killable.length&&rand(s)<0.8) targetLane=killable[0];
    else if(mine.length&&rand(s)<0.35) targetLane=mine[Math.floor(rand(s)*mine.length)];
  }
  ev(s,{t:'attack',side:'foe',lane:lane,target:targetLane<0?{hero:true}:{lane:targetLane}});
  if(targetLane<0) damageHero(s,'me',m.atk,'minion');
  else{
    var mine2=b.boardMe[targetLane], back=mine2?effAtk(s,'me',targetLane):0;
    var thorns=mine2&&mine2.kw.indexOf('thorns')>=0;
    damageMinion(s,'me',targetLane,m.atk);
    if(b.boardFoe[lane]) damageMinion(s,'foe',lane,back);
    if(thorns&&b.boardFoe[lane]) damageMinion(s,'foe',lane,2);
  }
}
function endTurn(s){
  var b=s.battle; if(!b||b.over) return false;
  ev(s,{t:'foeTurn'});
  var budget=2+Math.min(3,b.turn);
  if(!b.foeDeck.length) b.foeDeck=shuffle(s,foeFor(s,b.type).deck.slice());
  var guard=0;
  while(budget>0&&guard++<8){
    var empty=[0,1,2].filter(function(l){return !b.boardFoe[l];});
    if(!empty.length||!b.foeDeck.length) break;
    var id=b.foeDeck[b.foeDeck.length-1], c=D.CARDS[id];
    if(c.cost>budget){ b.foeDeck.pop(); b.foeDeck.unshift(id); break; }
    b.foeDeck.pop(); budget-=c.cost;
    summon(s,'foe',empty[Math.floor(rand(s)*empty.length)],id);
    if(checkEnd(s)) return true;
  }
  for(var l=0;l<3;l++){ if(b.boardFoe[l]&&b.boardFoe[l].canAttack) foeAttack(s,l); if(checkEnd(s)) return true; }
  if(b.foePower) damageHero(s,'me',b.foePower,'power');
  if(checkEnd(s)) return true;
  b.turn++; b.tide=b.tide==='flood'?'ebb':'flood'; b.chain=0; b.powerUsed=false;
  b.maxEnergy=Math.min(5,3+Math.floor((b.turn-1)/3)); b.energy=b.maxEnergy;
  b.boardMe.forEach(function(m,lane){ if(m){ m.canAttack=true;
    if(b.tide==='ebb'&&lane!==1) m.shield+=2; }});
  b.boardFoe.forEach(function(m){ if(m) m.canAttack=true; });
  drawCards(s,2);
  ev(s,{t:'newTurn',turn:b.turn,tide:b.tide});
  return true;
}
function checkEnd(s){
  var b=s.battle; if(!b||b.over) return !!(b&&b.over);
  if(b.foeHp<=0){
    b.over=true; s.wins++; addGlory(s,50);
    if(has(s,'compass')) s.hp=Math.min(s.maxhp,s.hp+3);
    ev(s,{t:'battleWin'});
    if(b.type==='boss'){ s.phase='win'; s.glory+=s.hp*5; }
    else{
      var pool=shuffle(s,D.REWARD_POOL.slice());
      s.reward={kind:'card',options:pool.slice(0,3)}; s.phase='reward';
    }
    return true;
  }
  if(s.hp<=0){ b.over=true; s.hp=0; s.phase='lose'; ev(s,{t:'lose'}); return true; }
  return false;
}
function pickReward(s,idx){
  if(s.phase!=='reward'||!s.reward) return false;
  if(idx>=0){
    var opt=s.reward.options[idx]; if(!opt) return false;
    if(s.reward.kind==='card') s.deck.push(opt); else s.relics.push(opt);
    ev(s,{t:'reward',kind:s.reward.kind,id:opt});
  } else if(s.reward.kind==='card'){ s.hp=Math.min(s.maxhp,s.hp+4); }
  s.reward=null; s.step++; s.phase='map'; genMap(s); return true;
}
function rating(s){
  if(s.phase!=='win') return '—';
  return s.glory>=1950?'S':s.glory>=1500?'A':s.glory>=1100?'B':'C';
}
var E={newRun:newRun,pickNode:pickNode,playCard:playCard,canPlay:canPlay,attack:attack,
  endTurn:endTurn,heroPower:heroPower,pickReward:pickReward,effAtk:effAtk,mult:mult,rating:rating};
root.TLEngine=E;
if(typeof module!=='undefined'&&module.exports) module.exports=E;
})(typeof window!=='undefined'?window:globalThis);
