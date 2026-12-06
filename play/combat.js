/** One small vocabulary for every glyph's movement and attack. */
const clamp = (value, low, high) => Math.min(high, Math.max(low, Number(value) || low));
const RANGED = new Set([...'弓箭弩弹炮铳火雷风水冰雪云雨电星月日光咒法术灵仙妖鬼魂魔']);
const SWEEP = new Set([...'剑戟斧刀山龙虎潮浪震']);
const MANY = new Set([...'雷风海江河火雪霜雨星潮浪震']);
const LIGHT = new Set([...'兔风燕狐羽鹿鹤雀鹰蝶']);
const HEAVY = new Set([...'龟山石城鼎塔牛象']);

export function combatProfile(character = {}, kind = 'hero') {
  const rawRange = clamp(character.sourceRange ?? character.range, 1, 10);
  const rawSpeed = clamp(character.sourceSpeed ?? character.speed, 1, 10);
  const glyph = character.glyph || '人', letters = Array.from(glyph);
  const has = set => letters.some(letter => set.has(letter));
  const ranged = rawRange >= 3 || has(RANGED);
  const targets = Math.min(3, rawRange >= 8 ? 3 : has(MANY) || rawRange >= 6 || has(SWEEP) ? 2 : 1);
  const style = ranged ? 'ranged' : targets > 1 ? 'sweep' : 'melee';
  const range = ranged ? Math.round(156 + rawRange * 13) : style === 'sweep' ? 88 : 63 + rawRange * 5;
  let pace = (rawSpeed - 1) / 9;
  if (letters.length === 1 && has(LIGHT)) pace = Math.max(pace, 0.85);
  if (letters.length === 1 && has(HEAVY)) pace = Math.min(pace, 0.15);
  const base = kind === 'ally' ? 118 : kind === 'enemy' || kind === 'boss' ? 74 : 104;
  const speed = Math.round(base * (0.90 + 0.20 * pace));
  return Object.freeze({
    range, targets, speed, style,
    label: style === 'ranged' ? '远击' : style === 'sweep' ? '横扫' : '近击',
    rangeLabel: range >= 220 ? '远程' : ranged ? '中距' : '近身',
    speedLabel: pace >= 0.67 ? '轻快' : pace <= 0.25 ? '徐行' : '稳步',
    projectile: /[弓箭弩弹炮铳]/.test(glyph) ? 'arrow' : /[火日]/.test(glyph) ? 'ember' : /[雷电星]/.test(glyph) ? 'spark' : 'ink',
    sourceRange: rawRange, sourceSpeed: rawSpeed,
  });
}

/** A selected opponent always comes first; extra strikes share one cooldown. */
export function selectAttackTargets(attacker, primary, candidates, canHit) {
  if (!primary || primary.hp <= 0 || !canHit(primary)) return [];
  const count = primary.kind === 'door' ? 1 : attacker.combat?.targets || 1;
  const remaining = candidates.filter(target => target !== primary && target.hp > 0 && canHit(target));
  remaining.sort((a, b) => Math.hypot(a.x - attacker.x, a.y - attacker.y) - Math.hypot(b.x - attacker.x, b.y - attacker.y));
  return [primary, ...remaining.slice(0, count - 1)];
}
