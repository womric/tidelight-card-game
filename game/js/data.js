// PEKING CLASH — card / prop / enemy data. All names and art are original.
// v9: Peking-opera reskin of TIDELIGHT. Ids, costs, stats and effects are
// unchanged from the balance-verified v8; only names and flavour moved.
(function (root) {
'use strict';
var CARDS = {
  crab:    {name:'Caidan Jester',    kind:'minion',cost:1,atk:2,hp:2,kw:[],        art:'crab',   hue:18, rar:'common', text:'A comic turn in every scene.'},
  gull:    {name:'Wudan Acrobat',    kind:'minion',cost:1,atk:3,hp:1,kw:['rush'],  art:'gull',   hue:200,rar:'common', text:'Rush. Already mid-somersault.'},
  turtle:  {name:'Bronze-Hammer Jing',kind:'minion',cost:2,atk:1,hp:6,kw:['guard'],art:'turtle',hue:150,rar:'common', text:'Guard. The stage rests on him.'},
  eel:     {name:'Fan Xiaosheng',    kind:'minion',cost:2,atk:3,hp:3,kw:[],        art:'eel',    hue:265,rar:'common', text:'On play: deal 1 to a random foe.', onPlay:'zap1'},
  squid:   {name:'Qingyi Singer',    kind:'minion',cost:2,atk:2,hp:4,kw:[],        art:'squid',  hue:290,rar:'common', text:'On play: draw a card.', onPlay:'draw1'},
  hermit:  {name:'Old Dan Matron',   kind:'minion',cost:2,atk:2,hp:3,kw:['thorns'],art:'hermit',hue:35, rar:'common', text:'Back Flags 2 — attackers take 2.', },
  angler:  {name:'Guimen Dan',       kind:'minion',cost:3,atk:4,hp:4,kw:['lifesteal'],art:'angler',hue:190,rar:'rare', text:'Encore: heal for the damage dealt.'},
  orca:    {name:'Wusheng Spearman', kind:'minion',cost:3,atk:5,hp:3,kw:['rush'],  art:'orca',   hue:220,rar:'rare',   text:'Rush. Spear first, bow later.'},
  golem:   {name:'Jiazi Jing',       kind:'minion',cost:3,atk:3,hp:7,kw:['guard'], art:'golem',  hue:330,rar:'rare',   text:'Guard. Painted face, planted feet.'},
  siren:   {name:'Huashan Diva',     kind:'minion',cost:3,atk:3,hp:5,kw:[],      art:'siren',  hue:175,rar:'rare',   text:'On play: heal your hero 4.', onPlay:'heal4'},
  kraken:  {name:'Flag-Back Marshal',kind:'minion',cost:4,atk:6,hp:6,kw:[],        art:'kraken', hue:255,rar:'epic',   text:'On play: deal 2 to all enemy minions.', onPlay:'wave2'},
  whale:   {name:'Grand Jing Guardian',kind:'minion',cost:5,atk:7,hp:9,kw:['guard'],art:'whale', hue:210,rar:'epic',   text:'Guard. Four flags, one wall.'},
  phoenix: {name:'Daomadan Heroine', kind:'minion',cost:4,atk:5,hp:5,kw:['rush','lifesteal'],art:'phoenix',hue:12,rar:'epic',text:'Rush. Encore. Sword and sleeve together.'},
  flare:   {name:'Opening Pose',     kind:'spell',cost:1,art:'flare', hue:45, rar:'common', text:'Deal 3 damage.', fx:'dmg3'},
  mend:    {name:'Tune the Voice',   kind:'spell',cost:1,art:'mend',  hue:140,rar:'common', text:'Heal 6. Draw a card.', fx:'mend'},
  surge:   {name:'Gongs and Drums',  kind:'spell',cost:2,art:'surge', hue:195,rar:'common', text:'Deal 2 to all enemy minions.', fx:'surge'},
  bless:   {name:'Water-Sleeve Blessing',kind:'spell',cost:1,art:'bless',hue:50,rar:'common',text:'Give a friendly minion +2/+2.', fx:'buff'},
  oil:     {name:'Drumbeat Cue',     kind:'spell',cost:0,art:'oil',   hue:40, rar:'rare',   text:'Gain 2 Breath this turn.', fx:'energy'},
  harpoon: {name:'Returning Spear',  kind:'spell',cost:2,art:'harpoon',hue:0,rar:'rare',   text:'Deal 5 damage. Draw a card.', fx:'harpoon'},
  storm:   {name:'Ji Ji Feng',       kind:'spell',cost:3,art:'storm', hue:230,rar:'rare',   text:'Deal 4 to all enemy minions.', fx:'storm'},
  beacon:  {name:'Full-House Applause',kind:'spell',cost:2,art:'beacon',hue:55,rar:'epic',   text:'Your minions get +2 ATK. Draw 2.', fx:'beacon'},
  undertow:{name:'Leg Sweep',        kind:'spell',cost:2,art:'undertow',hue:180,rar:'rare',text:'Destroy a damaged enemy minion.', fx:'undertow'},
  secondwind:{name:'Encore Verse',   kind:'spell',cost:1,art:'wind',  hue:160,rar:'common', text:'Draw 2 cards.', fx:'draw2'}
};
var STARTER = ['crab','crab','gull','turtle','eel','squid','hermit','flare','flare','mend','surge','bless'];
var REWARD_POOL = ['gull','turtle','eel','squid','hermit','angler','orca','golem','siren','kraken','whale','phoenix','flare','mend','surge','bless','oil','harpoon','storm','beacon','undertow','secondwind'];
var RELICS = {
  brasskey:{name:'Command Flag', icon:'key', text:'Start each battle with +1 Breath on turn 1.'},
  tidebell:{name:'Great Gong', icon:'bell', text:'Fast Beat: your center minion gets +2 ATK (instead of +1).'},
  oilskin:{name:'Padded Armor Robe', icon:'coat', text:'Your hero takes 1 less damage from minions.'},
  lens:{name:'Suona Horn', icon:'lens', text:'Your spells deal +1 damage.'},
  net:{name:'Long Water Sleeves', icon:'net', text:'Draw an extra card at the start of each battle.'},
  anchor:{name:'Platform Boots', icon:'anchor', text:'Your Guard minions get +2 HP.'},
  ember:{name:'Small Cymbals', icon:'jar', text:'Combo multiplier grows twice as fast.'},
  compass:{name:'Throat Tea', icon:'compass', text:'Heal 3 after every battle.'}
};
var FOES = [
  {name:'A-Chou, the Comic Clown', hp:24, art:'smuggler', hue:200, deck:['crab','gull','eel','squid','orca','hermit','angler'], power:1, quote:'Slip on a peel, land in character.'},
  {name:'General Jing, Painted Face', hp:30, art:'admiral', hue:15, deck:['hermit','eel','orca','golem','angler','kraken','orca'], power:2, quote:'Four flags up. Nobody crosses.'},
  {name:'Master Xu, the Old Sheng', hp:40, art:'king', hue:170, deck:['squid','angler','golem','kraken','orca','whale','phoenix'], power:2, quote:'Fifty years on this stage. One more act.'}
];
var ELITE = {name:'The Great Jing Demon King', hp:33, art:'horror', hue:280, deck:['golem','kraken','angler','hermit','whale','orca'], power:2, quote:'The gongs stop when he enters.'};
var data = {CARDS:CARDS, STARTER:STARTER, REWARD_POOL:REWARD_POOL, RELICS:RELICS, FOES:FOES, ELITE:ELITE};
root.TLData = data;
if (typeof module !== 'undefined' && module.exports) module.exports = data;
})(typeof window !== 'undefined' ? window : globalThis);
