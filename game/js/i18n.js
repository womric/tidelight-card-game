// PEKING CLASH i18n — Chinese / English. Default English, Chinese switchable.
// No network, system fonts only. (Storage key kept from TIDELIGHT so a saved
// language preference survives the reskin.)
(function (root) {
'use strict';
var STR = {
  zh: {
    pageTitle: '梨园对决 PEKING CLASH — 京剧卡牌对打',
    brand: '梨园对决',
    glory: '喝彩',
    gloryTitle: '喝彩分数——连打卡牌叠倍率',
    chain: '连打',
    soundTitle: '声音开/关',
    langBtn: 'English',
    gameTitle: '梨园对决',
    tagline: '五幕之后是徐老生。你的牌值多少，锣鼓说了算。',
    startBtn: '开锣',
    howto: '<div><b>鼓点</b><span><em>紧打</em>与<em>慢板</em>每回合交替。紧打时中路角儿攻击 +1、唱段伤害 +1；慢板时两翼角儿获得 2 点护盾。</span></div>'
      + '<div><b>连打</b><span>本回合每打出一张牌，喝彩倍率 +0.5。把便宜牌攒到一个大回合一起打，比一张张漏出去划算。</span></div>'
      + '<div><b>五幕</b><span>一共五幕，每幕自己选：对打一场拿新牌、幕间歇场回复 12 点、或者开道具箱拿一件道具。老生在最后压轴。</span></div>',
    keysHint: '鼠标或数字键 1–8 出牌 · 回车结束回合 · T 切换攻击者 · Esc 取消选择',
    mapTitle: '排一出戏',
    mapSub: '第 {step} 幕 / 共 5 幕 · 生命 {hp}/{maxhp} · 戏箱 {deck} 张 · 道具 {relics} 件',
    yourDeck: '你的戏箱：',
    laneFlankL: '上场门', laneCenter: '台中', laneFlankR: '下场门',
    rewardTitle: '谢幕赏',
    rewardChoose: '选一项',
    skipReward: '跳过 · 幕后润喉，回复 4 点',
    againBtn: '再唱一出',
    turnDeck: '第 {turn} 回合<br>余牌 {deck}',
    youName: '你 · 花旦',
    youQuote: '水袖一甩，锣鼓跟上。',
    powerBtn: '水袖一击 · 2',
    powerTitle: '花旦绝活：对敌方英雄造成伤害',
    endTurnBtn: '结束回合',
    tideFlood: '紧打 · 中路 +1 攻击，唱段 +1',
    tideEbb: '慢板 · 两翼 +2 护盾',
    chainBadge: '连打 {chain} · 喝彩 ×{mult}',
    handEmpty: '手牌已空——结束回合，轮到对方上场。',
    toastEnergy: '气口不足',
    toastLane: '选一个站位让角儿上场',
    toastBuff: '选择一名友方角儿',
    toastTarget: '选择一个目标',
    toastInvalid: '目标无效',
    toastAttackWho: '选择攻击对象',
    toastGuard: '有挡驾的角儿挡住了去路！',
    toastFlood: '紧打——中路攻击 +1',
    toastEbb: '慢板——两翼 +2 护盾',
    chainFloater: '连打 ×{chain}',
    crit: '重击！',
    foeTurn: '对方上场',
    turnBanner: '第 {turn} 回合',
    beatFast: '紧打',
    beatSlow: '慢板',
    nodeBattle: '对戏', nodeBattleDesc: '与下一位角儿对打一场，赢一张新牌。',
    nodeElite: '大净妖王', nodeEliteDesc: '大净妖王，血厚攻高。打赢了奖励照样三选一，只是更难全身下台。',
    nodeRest: '幕间歇场', nodeRestDesc: '幕后歇一歇，润润喉，回复 12 点生命。',
    nodeRelic: '道具箱', nodeRelicDesc: '选一件道具——整出戏都生效的被动力量。',
    nodeBoss: '老生压轴', nodeBossDesc: '徐老生亲自压轴。五十年的台上功夫，全冲你来。',
    relicCache: '道具箱',
    spoils: '谢幕赏',
    relicChoose: '选一件，剩下的戏都生效',
    cardChoose: '赢了！把一张牌收进戏箱',
    endWinTitle: '满堂彩，谢幕',
    endLoseTitle: '锣鼓停了',
    endWinText: '徐老生在侧幕向你拱手。台下还在叫好。',
    endLoseText: '锣鼓在第 {step} 幕停了。抖抖水袖，再上台来。',
    statGlory: '喝彩', statRating: '评级', statWins: '胜场', statDeck: '戏箱', statRelics: '道具'
  },
  en: {
    pageTitle: 'PEKING CLASH — a Peking-opera card duel',
    brand: 'PEKING CLASH',
    glory: 'APPLAUSE',
    gloryTitle: 'Applause score — chain cards to multiply it',
    chain: 'COMBO',
    soundTitle: 'Sound on/off',
    langBtn: '中文',
    gameTitle: 'PEKING CLASH',
    tagline: 'Five acts to the Old Sheng. The drums decide what your cards are worth.',
    startBtn: 'Strike the Gong',
    howto: '<div><b>The Beat</b><span><em>Fast Beat</em> and <em>Slow Beat</em> swap every turn. On Fast Beat your center performer hits for +1 and spells deal +1; on Slow Beat your flank performers gain 2 shield.</span></div>'
      + '<div><b>Combo</b><span>Each card played in a turn adds ×0.5 to your Applause multiplier. Holding cheap cards for one big turn pays more than trickling them out.</span></div>'
      + '<div><b>Five Acts</b><span>Five acts, your pick at each: duel for a new card, rest in the wings to heal 12, or open the prop chest. The Old Sheng closes the show.</span></div>',
    keysHint: 'Mouse or keys 1–8 to play cards · Enter ends turn · T cycles attacker · Esc cancels',
    mapTitle: 'Set the Programme',
    mapSub: 'Act {step} of 5 · HP {hp}/{maxhp} · Deck {deck} cards · Props {relics}',
    yourDeck: 'In your prop box:',
    laneFlankL: 'LEFT WING', laneCenter: 'CENTER', laneFlankR: 'RIGHT WING',
    rewardTitle: 'Curtain Call',
    rewardChoose: 'Choose one',
    skipReward: 'Skip · heal 4',
    againBtn: 'One More Act',
    turnDeck: 'Turn {turn}<br>Deck {deck}',
    youName: 'You, the Huadan',
    youQuote: 'Sleeves out. Drums, keep up.',
    powerBtn: 'Sleeve Strike · 2',
    powerTitle: 'Hero power: deal damage to the enemy hero',
    endTurnBtn: 'End Turn',
    tideFlood: 'FAST BEAT · center +1 ATK, spells +1',
    tideEbb: 'SLOW BEAT · flanks +2 shield',
    chainBadge: 'COMBO {chain} · APPLAUSE ×{mult}',
    handEmpty: 'Hand empty — end your turn.',
    toastEnergy: 'Not enough Breath',
    toastLane: 'Choose a spot on stage',
    toastBuff: 'Choose a friendly performer',
    toastTarget: 'Choose a target',
    toastInvalid: 'Invalid target',
    toastAttackWho: 'Choose who to strike',
    toastGuard: 'A Guard blocks the way!',
    toastFlood: 'Fast Beat — center +1 ATK',
    toastEbb: 'Slow Beat — flanks +2 shield',
    chainFloater: 'COMBO ×{chain}',
    crit: 'CRIT!',
    foeTurn: 'Their Entrance',
    turnBanner: 'Turn {turn}',
    beatFast: 'Fast Beat',
    beatSlow: 'Slow Beat',
    nodeBattle: 'Duel', nodeBattleDesc: 'Face the next performer. Win a new card.',
    nodeElite: 'Elite', nodeEliteDesc: 'The Great Jing Demon King: more HP, harder hits. Same three-card reward if you walk off stage.',
    nodeRest: 'Intermission', nodeRestDesc: 'Rest in the wings. Heal 12 HP.',
    nodeRelic: 'Prop Chest', nodeRelicDesc: 'Choose a prop — a permanent passive power.',
    nodeBoss: 'The Old Sheng', nodeBossDesc: 'Master Xu closes the show. Fifty years of stagecraft, all of it aimed at you.',
    relicCache: 'Prop Chest',
    spoils: 'Curtain Call',
    relicChoose: 'Pick one; it works for the rest of the show',
    cardChoose: 'Victory! Add a card to your deck',
    endWinTitle: 'A Full House — Take a Bow',
    endLoseTitle: 'The Drums Fall Silent',
    endWinText: 'The Old Sheng bows to you from the wings. The house is still applauding.',
    endLoseText: 'The gongs stop at act {step}. Shake out your sleeves and take the stage again.',
    statGlory: 'APPLAUSE', statRating: 'RATING', statWins: 'WINS', statDeck: 'DECK', statRelics: 'PROPS'
  }
};
// Card name / rules text in Chinese, keyed by card id (English lives in data.js).
var CARDS_ZH = {
  crab:    ['彩旦', '哪一幕都少不了她的俏皮话。'],
  gull:    ['武旦', '抢板。话音未落，人已翻上台。'],
  turtle:  ['铜锤净', '挡驾。整座戏台靠他镇着。'],
  eel:     ['折扇小生', '登场：对随机一名敌人造成 1 点伤害。'],
  squid:   ['青衣', '登场：抽一张牌。'],
  hermit:  ['老旦', '靠旗 2——攻击她的人受 2 点伤害。'],
  angler:  ['闺门旦', '回腔：按造成的伤害回复生命。'],
  orca:    ['武生', '抢板。枪先到，礼后到。'],
  golem:   ['架子花脸', '挡驾。脸谱一画，脚下生根。'],
  siren:   ['花衫', '登场：为你的英雄回复 4 点生命。'],
  kraken:  ['靠旗元帅', '登场：对所有敌方随从造成 2 点伤害。'],
  whale:   ['大花脸镇台', '挡驾。四面靠旗，一堵墙。'],
  phoenix: ['刀马旦', '抢板。回腔。刀与水袖一起上。'],
  flare:   ['亮相', '造成 3 点伤害。'],
  mend:    ['润腔', '回复 6 点生命。抽一张牌。'],
  surge:   ['锣鼓齐鸣', '对所有敌方随从造成 2 点伤害。'],
  bless:   ['水袖加持', '使一名友方随从获得 +2/+2。'],
  oil:     ['催场鼓点', '本回合获得 2 点气口。'],
  harpoon: ['回马枪', '造成 5 点伤害。抽一张牌。'],
  storm:   ['急急风', '对所有敌方随从造成 4 点伤害。'],
  beacon:  ['满堂彩', '你的随从获得 +2 攻击。抽 2 张牌。'],
  undertow:['扫堂腿', '消灭一名已受伤的敌方随从。'],
  secondwind:['返场加唱', '抽 2 张牌。']
};
var RELICS_ZH = {
  brasskey: ['令旗', '每场战斗的第 1 回合额外获得 1 点气口。'],
  tidebell: ['大锣', '紧打时，你的中路随从获得 +2 攻击（而非 +1）。'],
  oilskin:  ['靠甲', '你的英雄受到的随从伤害减少 1 点。'],
  lens:     ['唢呐', '你的唱段额外造成 1 点伤害。'],
  net:      ['长水袖', '每场战斗开始时额外抽一张牌。'],
  anchor:   ['厚底靴', '你的挡驾随从获得 +2 生命。'],
  ember:    ['小钹', '连打倍率的增长速度翻倍。'],
  compass:  ['润喉茶', '每场战斗结束后回复 3 点生命。']
};
// Enemy name / quote in Chinese, keyed by the English name stored in battle state.
var FOES_ZH = {
  'A-Chou, the Comic Clown': ['阿丑 · 丑角', '摔个跟头，也得摔在点上。'],
  'General Jing, Painted Face': ['净面将军 · 净角武将', '四面靠旗一竖，谁也别想过。'],
  'Master Xu, the Old Sheng': ['徐老生 · 须生宗师', '唱了五十年，再陪你走一幕。'],
  'The Great Jing Demon King': ['大净妖王', '他一上场，锣鼓都得停。']
};
var KW_ZH = { rush: '抢板', guard: '挡驾', thorns: '靠旗', lifesteal: '回腔' };
var KW_EN = { rush: 'RUSH', guard: 'GUARD', thorns: 'BACK FLAGS', lifesteal: 'ENCORE' };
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
  kw: function (k) { return lang === 'zh' ? (KW_ZH[k] || k) : (KW_EN[k] || k.toUpperCase()); },
  rar: function (r) { return lang === 'zh' ? (RAR_ZH[r] || r) : r.toUpperCase(); }
};
root.TLI18n = I;
if (typeof module !== 'undefined' && module.exports) module.exports = I;
})(typeof window !== 'undefined' ? window : globalThis);
