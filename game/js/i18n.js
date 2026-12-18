// TIDELIGHT i18n — Chinese / English. Default English, Chinese switchable. No network, system fonts only.
(function (root) {
'use strict';
var STR = {
  zh: {
    pageTitle: '灯潮棋局 TIDELIGHT — 灯火港湾卡牌对决',
    brand: '灯潮棋局',
    glory: '荣耀',
    gloryTitle: '荣耀分数——连打卡牌叠倍率',
    chain: '连锁',
    soundTitle: '声音开/关',
    langBtn: 'English',
    gameTitle: '灯潮棋局',
    tagline: '五站之后是沉没之王。你的牌值多少，潮汐说了算。',
    startBtn: '扬帆出航',
    howto: '<div><b>潮汐</b><span><em>涨潮</em>与<em>落潮</em>每回合交替。涨潮时中路随从攻击 +1、法术伤害 +1；落潮时两翼随从获得 2 点护盾。</span></div>'
      + '<div><b>连锁</b><span>本回合每打出一张牌，荣耀倍率 +0.5。把便宜牌攒到一个大回合一起打，比一张张漏出去划算。</span></div>'
      + '<div><b>航线</b><span>一共五站，每站自己选：打一场拿新牌、休整回复 12 点、或者拿一件遗物。沉没之王在最后。</span></div>',
    keysHint: '鼠标或数字键 1–8 出牌 · 回车结束回合 · T 切换攻击者 · Esc 取消选择',
    mapTitle: '规划你的航线',
    mapSub: '第 {step} 站 / 共 5 站 · 生命 {hp}/{maxhp} · 牌组 {deck} 张 · 遗物 {relics} 件',
    yourDeck: '你的牌组：',
    laneFlankL: '边路', laneCenter: '中路', laneFlankR: '边路',
    rewardTitle: '潮汐的战利品',
    rewardChoose: '选择一项',
    skipReward: '跳过 · 回复 4 点生命',
    againBtn: '再次出航',
    turnDeck: '回合 {turn}<br>牌组 {deck} 张',
    youName: '你，守灯人',
    youQuote: '三更天。灯点着，咖啡凉了。',
    powerBtn: '信号闪光 · 2',
    powerTitle: '英雄技能：对敌方英雄造成伤害',
    endTurnBtn: '结束回合',
    tideFlood: '涨潮 · 中路 +1 攻击，法术 +1',
    tideEbb: '落潮 · 两翼 +2 护盾',
    chainBadge: '连锁 {chain} · 荣耀 ×{mult}',
    handEmpty: '手牌已空——结束你的回合吧。',
    toastEnergy: '能量不足',
    toastLane: '选择一条车道召唤随从',
    toastBuff: '选择一名友方随从',
    toastTarget: '选择一个目标',
    toastInvalid: '目标无效',
    toastAttackWho: '选择攻击对象',
    toastGuard: '有守护随从挡住了去路！',
    toastFlood: '涨潮——中路随从攻击 +1',
    toastEbb: '落潮——两翼随从 +2 护盾',
    chainFloater: '连锁 ×{chain}',
    nodeBattle: '战斗', nodeBattleDesc: '迎战一位港湾船长，赢得一张新牌。',
    nodeElite: '精英', nodeEliteDesc: '礁石巨兽，血厚攻高。打赢了奖励照样三选一，只是更难活着出来。',
    nodeRest: '休整', nodeRestDesc: '修补船体，回复 12 点生命。',
    nodeRelic: '遗物宝箱', nodeRelicDesc: '选择一件遗物——永久生效的被动力量。',
    nodeBoss: '沉没之王', nodeBossDesc: '沉没之王本人在等。他会召唤怨灵，还会蓄力一记重击。',
    relicCache: '遗物宝箱',
    spoils: '潮汐的战利品',
    relicChoose: '选一件，剩下的航程都生效',
    cardChoose: '胜利！把一张牌加入你的牌组',
    endWinTitle: '港湾的灯还亮着',
    endLoseTitle: '灯灭了',
    endWinText: '记进守灯人的日志：沉没之王一位，今夜退休。港里的船照常进出。',
    endLoseText: '潮水在第 {step} 步带走了最后一盏灯。整好风帆，乘潮再来。',
    statGlory: '荣耀', statRating: '评级', statWins: '获胜场次', statDeck: '牌组张数', statRelics: '遗物'
  },
  en: {
    pageTitle: 'TIDELIGHT — a lantern-lit card duel',
    brand: 'TIDELIGHT',
    glory: 'GLORY',
    gloryTitle: 'Glory score — chain cards to multiply it',
    chain: 'CHAIN',
    soundTitle: 'Sound on/off',
    langBtn: '中文',
    gameTitle: 'TIDELIGHT',
    tagline: 'Five stops to the Drowned King. What your cards are worth depends on the tide.',
    startBtn: 'Set Sail',
    howto: '<div><b>The Tide</b><span><em>Flood</em> and <em>Ebb</em> swap every turn. On Flood your center minion hits for +1 and spells deal +1; on Ebb your flank minions gain 2 shield.</span></div>'
      + '<div><b>Chaining</b><span>Each card played in a turn adds ×0.5 to your Glory multiplier. Holding cheap cards for one big turn pays more than trickling them out.</span></div>'
      + '<div><b>The Route</b><span>Five stops, your pick at each: fight for a new card, rest to heal 12, or take a relic. The Drowned King is last.</span></div>',
    keysHint: 'Mouse or keys 1–8 to play cards · Enter ends turn · T cycles attacker · Esc cancels',
    mapTitle: 'Chart Your Course',
    mapSub: 'Stop {step} of 5 · HP {hp}/{maxhp} · Deck {deck} cards · Relics {relics}',
    yourDeck: 'Your deck:',
    laneFlankL: 'FLANK', laneCenter: 'CENTER', laneFlankR: 'FLANK',
    rewardTitle: 'Spoils of the Tide',
    rewardChoose: 'Choose one',
    skipReward: 'Skip · heal 4',
    againBtn: 'Sail Again',
    turnDeck: 'Turn {turn}<br>Deck {deck}',
    youName: 'You, the Lantern Keeper',
    youQuote: 'Third watch. Lamp lit, coffee cold.',
    powerBtn: 'Flare · 2',
    powerTitle: 'Hero power: deal damage to the enemy hero',
    endTurnBtn: 'End Turn',
    tideFlood: 'FLOOD · center +1 ATK, spells +1',
    tideEbb: 'EBB · flanks +2 shield',
    chainBadge: 'CHAIN {chain} · GLORY ×{mult}',
    handEmpty: 'Hand empty — end your turn.',
    toastEnergy: 'Not enough energy ◆',
    toastLane: 'Choose a lane to summon',
    toastBuff: 'Choose a friendly minion',
    toastTarget: 'Choose a target',
    toastInvalid: 'Invalid target',
    toastAttackWho: 'Choose who to attack',
    toastGuard: 'A Guard minion blocks the way!',
    toastFlood: 'Flood tide — center minion +1 ATK',
    toastEbb: 'Ebb tide — flank minions +2 shield',
    chainFloater: 'CHAIN ×{chain}',
    nodeBattle: 'Battle', nodeBattleDesc: 'Face a harbor captain. Win a new card.',
    nodeElite: 'Elite', nodeEliteDesc: 'The Reef Horror: more HP, harder hits. Same three-card reward if you walk away.',
    nodeRest: 'Rest', nodeRestDesc: 'Mend your hull. Heal 12 HP.',
    nodeRelic: 'Relic Cache', nodeRelicDesc: 'Choose a relic — a permanent passive power.',
    nodeBoss: 'The Drowned King', nodeBossDesc: 'The King himself. He summons wraiths and winds up one very large hit.',
    relicCache: 'Relic Cache',
    spoils: 'Spoils of the Tide',
    relicChoose: 'Pick one; it works for the rest of the run',
    cardChoose: 'Victory! Add a card to your deck',
    endWinTitle: 'The Harbor Lamps Stay Lit',
    endLoseTitle: 'The Lamp Went Out',
    endWinText: "Log it in the keeper's book: one Drowned King, retired. The harbor traffic never even slowed.",
    endLoseText: 'The tide takes the last lantern at step {step}. Trim your sails and ride it again.',
    statGlory: 'GLORY', statRating: 'RATING', statWins: 'BATTLES WON', statDeck: 'DECK SIZE', statRelics: 'RELICS'
  }
};
// Card name / rules text in Chinese, keyed by card id (English lives in data.js).
var CARDS_ZH = {
  crab:    ['灯笼蟹', '一支蜡烛，一把钳子。'],
  gull:    ['风暴海鸥', '突袭。它本来就打算走。'],
  turtle:  ['防波堤龟', '守护。整座港都靠她撑着。'],
  eel:     ['电鳗', '登场：对随机一名敌人造成 1 点伤害。'],
  squid:   ['墨汁乌贼', '登场：抽一张牌。'],
  hermit:  ['寄居守灯人', '荆棘 2。敲门请轻一点。'],
  angler:  ['鮟鱇亡魂', '吸血。跟着光，一路向下。'],
  orca:    ['暮色虎鲸', '突袭。潮水长了牙。'],
  golem:   ['珊瑚魔像', '守护。不是造的，是长出来的。'],
  siren:   ['浅滩海妖', '登场：为你的英雄回复 4 点生命。'],
  kraken:  ['北海巨妖幼体', '登场：对所有敌方随从造成 2 点伤害。'],
  whale:   ['灯塔鲸', '守护。一座会游泳的灯塔。'],
  phoenix: ['余烬信天翁', '突袭。吸血。烧两次。'],
  flare:   ['信号弹', '造成 3 点伤害。'],
  mend:    ['补网', '回复 6 点生命。抽一张牌。'],
  surge:   ['潮涌', '对所有敌方随从造成 2 点伤害。'],
  bless:   ['守灯人的祝福', '使一名友方随从获得 +2/+2。'],
  oil:     ['鲸油', '本回合获得 2 点能量。'],
  harpoon: ['鱼叉', '造成 5 点伤害。抽一张牌。'],
  storm:   ['港湾风暴', '对所有敌方随从造成 4 点伤害。'],
  beacon:  ['万丈灯塔', '你的随从获得 +2 攻击。抽 2 张牌。'],
  undertow:['暗流', '消灭一名已受伤的敌方随从。'],
  secondwind:['顺风再起', '抽 2 张牌。']
};
var RELICS_ZH = {
  brasskey: ['黄铜钥匙', '每场战斗的第 1 回合额外获得 1 点能量。'],
  tidebell: ['潮汐钟', '涨潮时，你的中路随从获得 +2 攻击（而非 +1）。'],
  oilskin:  ['油布大衣', '你的英雄受到的随从伤害减少 1 点。'],
  lens:     ['菲涅尔透镜', '你的法术额外造成 1 点伤害。'],
  net:      ['银网', '每场战斗开始时额外抽一张牌。'],
  anchor:   ['袖珍船锚', '你的守护随从获得 +2 生命。'],
  ember:    ['余烬罐', '连锁倍率的增长速度翻倍。'],
  compass:  ['坏掉的罗盘', '每场战斗结束后回复 3 点生命。']
};
// Enemy name / quote in Chinese, keyed by the English name stored in battle state.
var FOES_ZH = {
  'Mistral, Fog Smuggler': ['密史脱拉 · 雾中走私客', '雾，不过是学会飞的海。'],
  'Cinder, Ash Admiral':   ['辛德 · 灰烬上将', '我烧了自己的舰队，只为一点光。'],
  'The Drowned King':      ['沉没之王', '这里的每一盏灯，都曾与我一同沉没。'],
  'Reef Horror':           ['礁石巨兽', '它在防波堤里筑巢。']
};
var KW_ZH = { rush: '突袭', guard: '守护', thorns: '荆棘', lifesteal: '吸血' };
var RAR_ZH = { common: '普通', rare: '稀有', epic: '史诗' };

var lang = 'en';
try {
  var saved = root.localStorage && root.localStorage.getItem('tidelight-lang');
  if (saved === 'zh' || saved === 'en') lang = saved;
} catch (e) { /* file:// or private mode — default en */ }

function t(key, vars) {
  var s = (STR[lang] && STR[lang][key]) || STR.en[key] || key;
  if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}
function setLang(l) {
  lang = (l === 'en') ? 'en' : 'zh';
  try { if (root.localStorage) root.localStorage.setItem('tidelight-lang', lang); } catch (e) {}
  return lang;
}
var I = {
  t: t,
  setLang: setLang,
  toggle: function () { return setLang(lang === 'zh' ? 'en' : 'zh'); },
  get lang() { return lang; },
  cardName: function (id, en) { return lang === 'zh' && CARDS_ZH[id] ? CARDS_ZH[id][0] : en; },
  cardText: function (id, en) { return lang === 'zh' && CARDS_ZH[id] ? CARDS_ZH[id][1] : en; },
  relicName: function (id, en) { return lang === 'zh' && RELICS_ZH[id] ? RELICS_ZH[id][0] : en; },
  relicText: function (id, en) { return lang === 'zh' && RELICS_ZH[id] ? RELICS_ZH[id][1] : en; },
  foeName: function (en) { return lang === 'zh' && FOES_ZH[en] ? FOES_ZH[en][0] : en; },
  foeQuote: function (enName, enQuote) { return lang === 'zh' && FOES_ZH[enName] ? FOES_ZH[enName][1] : enQuote; },
  kw: function (k) { return lang === 'zh' ? (KW_ZH[k] || k) : k.toUpperCase(); },
  rar: function (r) { return lang === 'zh' ? (RAR_ZH[r] || r) : r.toUpperCase(); }
};
root.TLI18n = I;
if (typeof module !== 'undefined' && module.exports) module.exports = I;
})(typeof window !== 'undefined' ? window : globalThis);
