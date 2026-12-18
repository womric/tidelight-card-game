// TIDELIGHT — card / relic / enemy data. All names and art are original.
(function (root) {
'use strict';
var CARDS = {
  crab:    {name:'Lantern Crab',   kind:'minion',cost:1,atk:2,hp:2,kw:[],        art:'crab',   hue:18, rar:'common', text:'A claw for every candle.'},
  gull:    {name:'Storm Gull',     kind:'minion',cost:1,atk:3,hp:1,kw:['rush'],  art:'gull',   hue:200,rar:'common', text:'Rush. It was already leaving.'},
  turtle:  {name:'Breakwater Turtle',kind:'minion',cost:2,atk:1,hp:6,kw:['guard'],art:'turtle',hue:150,rar:'common', text:'Guard. The harbor rests on her.'},
  eel:     {name:'Volt Eel',       kind:'minion',cost:2,atk:3,hp:3,kw:[],        art:'eel',    hue:265,rar:'common', text:'On play: deal 1 to a random foe.', onPlay:'zap1'},
  squid:   {name:'Ink Squid',      kind:'minion',cost:2,atk:2,hp:4,kw:[],        art:'squid',  hue:290,rar:'common', text:'On play: draw a card.', onPlay:'draw1'},
  hermit:  {name:'Hermit Keeper',  kind:'minion',cost:2,atk:2,hp:3,kw:['thorns'],art:'hermit',hue:35, rar:'common', text:'Thorns 2. Knock politely.'},
  angler:  {name:'Angler Wraith',  kind:'minion',cost:3,atk:4,hp:4,kw:['lifesteal'],art:'angler',hue:190,rar:'rare', text:'Lifesteal. Follow the light down.'},
  orca:    {name:'Dusk Orca',      kind:'minion',cost:3,atk:5,hp:3,kw:['rush'],  art:'orca',   hue:220,rar:'rare',   text:'Rush. The tide has teeth.'},
  golem:   {name:'Coral Golem',    kind:'minion',cost:3,atk:3,hp:7,kw:['guard'], art:'golem',  hue:330,rar:'rare',   text:'Guard. Grown, not built.'},
  siren:   {name:'Siren of Shallows',kind:'minion',cost:3,atk:3,hp:5,kw:[],      art:'siren',  hue:175,rar:'rare',   text:'On play: heal your hero 4.', onPlay:'heal4'},
  kraken:  {name:'Young Kraken',   kind:'minion',cost:4,atk:6,hp:6,kw:[],        art:'kraken', hue:255,rar:'epic',   text:'On play: deal 2 to all enemy minions.', onPlay:'wave2'},
  whale:   {name:'Lantern Whale',  kind:'minion',cost:5,atk:7,hp:9,kw:['guard'], art:'whale',  hue:210,rar:'epic',   text:'Guard. A lighthouse that swims.'},
  phoenix: {name:'Ember Albatross',kind:'minion',cost:4,atk:5,hp:5,kw:['rush','lifesteal'],art:'phoenix',hue:12,rar:'epic',text:'Rush. Lifesteal. Burns twice.'},
  flare:   {name:'Signal Flare',   kind:'spell',cost:1,art:'flare', hue:45, rar:'common', text:'Deal 3 damage.', fx:'dmg3'},
  mend:    {name:'Mend the Nets',  kind:'spell',cost:1,art:'mend',  hue:140,rar:'common', text:'Heal 6. Draw a card.', fx:'mend'},
  surge:   {name:'Tidal Surge',    kind:'spell',cost:2,art:'surge', hue:195,rar:'common', text:'Deal 2 to all enemy minions.', fx:'surge'},
  bless:   {name:'Keeper\u2019s Blessing',kind:'spell',cost:1,art:'bless',hue:50,rar:'common',text:'Give a friendly minion +2/+2.', fx:'buff'},
  oil:     {name:'Whale Oil',      kind:'spell',cost:0,art:'oil',   hue:40, rar:'rare',   text:'Gain 2 energy this turn.', fx:'energy'},
  harpoon: {name:'Harpoon',        kind:'spell',cost:2,art:'harpoon',hue:0,rar:'rare',   text:'Deal 5 damage. Draw a card.', fx:'harpoon'},
  storm:   {name:'Harbor Storm',   kind:'spell',cost:3,art:'storm', hue:230,rar:'rare',   text:'Deal 4 to all enemy minions.', fx:'storm'},
  beacon:  {name:'Grand Beacon',   kind:'spell',cost:2,art:'beacon',hue:55, rar:'epic',   text:'Your minions get +2 ATK. Draw 2.', fx:'beacon'},
  undertow:{name:'Undertow',       kind:'spell',cost:2,art:'undertow',hue:180,rar:'rare',text:'Destroy a damaged enemy minion.', fx:'undertow'},
  secondwind:{name:'Second Wind',  kind:'spell',cost:1,art:'wind',  hue:160,rar:'common', text:'Draw 2 cards.', fx:'draw2'}
};
var STARTER = ['crab','crab','gull','turtle','eel','squid','hermit','flare','flare','mend','surge','bless'];
var REWARD_POOL = ['gull','turtle','eel','squid','hermit','angler','orca','golem','siren','kraken','whale','phoenix','flare','mend','surge','bless','oil','harpoon','storm','beacon','undertow','secondwind'];
var RELICS = {
  brasskey:{name:'Brass Key', icon:'key', text:'Start each battle with +1 energy on turn 1.'},
  tidebell:{name:'Tide Bell', icon:'bell', text:'Flood turns: your center-lane minion gets +2 ATK (instead of +1).'},
  oilskin:{name:'Oilskin Coat', icon:'coat', text:'Your hero takes 1 less damage from minions.'},
  lens:{name:'Fresnel Lens', icon:'lens', text:'Your spells deal +1 damage.'},
  net:{name:'Silver Net', icon:'net', text:'Draw an extra card at the start of each battle.'},
  anchor:{name:'Pocket Anchor', icon:'anchor', text:'Your Guard minions get +2 HP.'},
  ember:{name:'Ember Jar', icon:'jar', text:'Chain multiplier grows twice as fast.'},
  compass:{name:'Broken Compass', icon:'compass', text:'Heal 3 after every battle.'}
};
var FOES = [
  {name:'Mistral, Fog Smuggler', hp:24, art:'smuggler', hue:200, deck:['crab','gull','eel','squid','orca','hermit','angler'], power:1, quote:'Fog is just sea that learned to fly.'},
  {name:'Cinder, Ash Admiral', hp:30, art:'admiral', hue:15, deck:['hermit','eel','orca','golem','angler','kraken','orca'], power:2, quote:'I burned my own fleet for light.'},
  {name:'The Drowned King', hp:40, art:'king', hue:170, deck:['squid','angler','golem','kraken','orca','whale','phoenix'], power:2, quote:'Every lantern here drowned with me.'}
];
var ELITE = {name:'Reef Horror', hp:33, art:'horror', hue:280, deck:['golem','kraken','angler','hermit','whale','orca'], power:2, quote:'It nests in the breakwater.'};
var data = {CARDS:CARDS, STARTER:STARTER, REWARD_POOL:REWARD_POOL, RELICS:RELICS, FOES:FOES, ELITE:ELITE};
root.TLData = data;
if (typeof module !== 'undefined' && module.exports) module.exports = data;
})(typeof window !== 'undefined' ? window : globalThis);
