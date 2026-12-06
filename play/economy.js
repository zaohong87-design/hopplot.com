import { ROSTER, POOLS, RANKS, THEMED_STAT_PROFILES, wordCharacter, getUnit } from './catalog.js';
import { normalizeUnitText, validUnitText, WORD_RECIPE_VERSION, WORD_STAT_RULE } from './lexicon.js';

export const ECONOMY_KEY = 'zihai-shanhe-economy-v1';
export const MAX_COLLECTION_SIZE = 4000;
export const DUST_BY_RANK = Object.freeze({ '凡': 3, '精': 8, '头领': 20, '域主': 50 });
export const CURRENCY_LABELS = Object.freeze({ glory: '荣耀', prosperity: '繁荣', dust: '墨尘', tickets: '招募券' });
export const SHOP_PRODUCTS = Object.freeze([
  { id: 'medicine', category: 'supplies', glyph: '药', name: '回春散', subtitle: '草木回春 · 随身补给', description: '使用后恢复 50 点生命。生命已满时不会消耗。', cost: { glory: 2 }, type: 'item', item: 'medicine', max: 30 },
  { id: 'energy', category: 'supplies', glyph: '泉', name: '清泉灵露', subtitle: '一滴清泉 · 重振精神', description: '使用后恢复 40 点灵力。灵力已满时不会消耗。', cost: { glory: 2 }, type: 'item', item: 'energy', max: 30 },
  { id: 'ticket', category: 'supplies', glyph: '笺', name: '山河招募笺', subtitle: '墨尘兑换 · 荣耀诸卷通用', description: '兑换 1 张招募券，可抵扣任一荣耀池的一次招募。', cost: { dust: 12 }, type: 'ticket' },
  { id: 'guard-bee', category: 'guards', glyph: '蜂', name: '守巢蜂', subtitle: '凡品护卫 · 轻巧灵动', description: '一位身形轻巧的林间同伴，适合初入山河的旅人。', cost: { glory: 2 }, type: 'guard', rank: '凡', theme: 'insects' },
  { id: 'guard-halberd', category: 'guards', glyph: '戟', name: '断锋戟兵', subtitle: '头领护卫 · 百炼兵锋', description: '可靠的前排护卫，兼顾耐久、攻击与护阵能力。', cost: { glory: 9 }, type: 'guard', rank: '头领', theme: 'weapons' },
  { id: 'guard-cao', category: 'guards', glyph: '操', name: '曹操', subtitle: '头领护卫 · 乱世同行', description: '自三国图卷而来的枭雄，为队伍添一位前锋。', cost: { prosperity: 5 }, type: 'guard', rank: '头领', theme: 'threeKingdoms' },
  { id: 'guard-wukong', category: 'guards', glyph: '空', name: '孙悟空', subtitle: '域主护卫 · 西行大圣', description: '神通化作一笔，陪你踏过山河与险关。', cost: { prosperity: 9 }, type: 'guard', rank: '域主', theme: 'journeyWest' },
  { id: 'guard-dragon', category: 'guards', glyph: '龙', name: '沧海龙君', subtitle: '域主护卫 · 墨尘兑换', description: '将旧字散落的墨尘凝成龙形，收入你的字兵图鉴。', cost: { dust: 120 }, type: 'guard', rank: '域主', theme: 'shanhai' },
  { id: 'vitality', category: 'upgrades', glyph: '生', name: '长生墨印', subtitle: '永久修习 · 生命上限', description: '每级增加主角 10 点生命上限，最多 5 级。修习后立即生效。', cost: { glory: 5 }, type: 'upgrade', upgrade: 'vitality', max: 5 },
  { id: 'attack', category: 'upgrades', glyph: '锋', name: '藏锋笔意', subtitle: '永久修习 · 攻击增益', description: '每级增加主角 2 点攻击，最多 3 级。修习后立即生效。', cost: { dust: 24 }, type: 'upgrade', upgrade: 'attack', max: 3 }
]);

const clone = value => JSON.parse(JSON.stringify(value));
function freeze(value) { if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.freeze(value); Object.values(value).forEach(freeze); } return value; }
const integer = (value, max = 1000000000) => Number.isSafeInteger(value) && value >= 0 && value <= max;
const rankIndex = rank => RANKS.indexOf(rank);
const error = (code, message) => ({ ok: false, code, error: message });
const rosterIndex = new Map(ROSTER.map(card => [card.glyph, card]));

export function themedCharacter(glyph, rank, theme = '', index = 0) {
  if(Array.from(glyph||'').length>1){const word=wordCharacter(glyph,rank);if(!word)throw new Error('没有找到这组字的基础属性。');return {...word,theme};}
  const profiles = THEMED_STAT_PROFILES[rank] || THEMED_STAT_PROFILES['凡'];
  const stats = profiles[((glyph.codePointAt(0) || 0) + index) % profiles.length];
  return { glyph, name: glyph, rank, ...stats, theme };
}

function initialState() {
  const collection = ['人', '山', '水'].map(glyph => cleanCard({ ...rosterIndex.get(glyph), acquiredAt: 0, poolId: 'starter' }));
  return { version: 1, revision: 0, glory: 24, prosperity: 12, dust: 0, tickets: 10, inventory: { medicine: 3, energy: 2 }, upgrades: { vitality: 0, attack: 0 }, collection, guards: ['山'], pity: { glory: { elite: 0, lord: 0 }, prosperity: { elite: 0, lord: 0 } }, history: [], purchased: [], receipts: [], totalDraws: 0, updatedAt: 0 };
}

function validCard(card) {
  if(!card||typeof card!=='object'||!validUnitText(card.glyph)||!RANKS.includes(card.rank))return false;
  if(Array.from(card.glyph).length===1)return ['hp','atk','range','speed'].every(key=>Number.isInteger(card[key])&&card[key]>=1&&card[key]<=(key==='hp'?70:10));
  const canonical=wordCharacter(card.glyph,card.rank);
  return !!canonical&&card.kind==='word'&&card.recipeVersion===WORD_RECIPE_VERSION&&Array.isArray(card.components)&&card.components.join('')===card.glyph&&card.components.every(c=>Array.from(c).length===1)&&['hp','atk','range','speed'].every(key=>card[key]===canonical[key]);
}
function cleanCard(card) {
  const word=Array.from(card.glyph||'').length>1?wordCharacter(card.glyph,card.rank):null;
  const source=word||card;
  return { glyph: source.glyph, name: String(word?source.glyph:card.name || card.glyph).slice(0, 60), rank: source.rank, hp: source.hp, atk: source.atk, range: source.range, speed: source.speed, ...(word?{kind:'word',components:[...word.components],recipeVersion:WORD_RECIPE_VERSION}:{}), theme: String(card.theme || '').slice(0, 40), poolId: String(card.poolId || '').slice(0, 40), groupName: String(card.groupName || '').slice(0, 40), acquiredAt: integer(card.acquiredAt, 8640000000000000) ? card.acquiredAt : 0 };
}
function parseState(input) {
  if (!input || input.version !== 1) throw new Error('这不是山河新篇的有效存档。');
  const base = initialState();
  for (const key of ['glory', 'prosperity', 'dust', 'tickets', 'totalDraws', 'revision']) {
    if (!integer(input[key])) throw new Error('存档中的资源数值异常。');
    base[key] = input[key];
  }
  for (const key of ['medicine', 'energy']) {
    if (!integer(input.inventory?.[key], 30)) throw new Error('存档中的补给数值异常。');
    base.inventory[key] = input.inventory[key];
  }
  for (const [key, max] of [['vitality', 5], ['attack', 3]]) {
    if (!integer(input.upgrades?.[key], max)) throw new Error('存档中的修习等级异常。');
    base.upgrades[key] = input.upgrades[key];
  }
  if (!Array.isArray(input.collection) || input.collection.length > MAX_COLLECTION_SIZE || !input.collection.every(validCard)) throw new Error('存档中的字兵图鉴异常。');
  const glyphs = new Set(input.collection.map(card => card.glyph));
  if (glyphs.size !== input.collection.length) throw new Error('存档中有重复的字兵记录。');
  base.collection = input.collection.map(cleanCard);
  if (!Array.isArray(input.guards) || input.guards.length > 6 || new Set(input.guards).size !== input.guards.length || !input.guards.every(glyph => glyphs.has(glyph))) throw new Error('存档中的护卫配置异常。');
  base.guards = [...input.guards];
  for (const category of ['glory', 'prosperity']) for (const [key, max] of [['elite', 9], ['lord', 39]]) {
    if (!integer(input.pity?.[category]?.[key], max)) throw new Error('存档中的保底进度异常。');
    base.pity[category][key] = input.pity[category][key];
  }
  if (input.receipts !== undefined && (!Array.isArray(input.receipts) || input.receipts.length > 5000 || input.receipts.some(id => typeof id !== 'string' || id.length < 1 || id.length > 200) || new Set(input.receipts).size !== input.receipts.length)) throw new Error('存档中的奖励收据异常。');
  base.receipts = input.receipts ? [...input.receipts] : [];
  base.purchased = Array.isArray(input.purchased) ? [...new Set(input.purchased.filter(id => SHOP_PRODUCTS.some(product => product.id === id)))].slice(0, 100) : [];
  base.history = Array.isArray(input.history) ? input.history.slice(0, 60).filter(item => item && POOLS[item.poolId] && integer(item.at, 8640000000000000) && [1, 10].includes(item.count) && Array.isArray(item.results) && item.results.length <= 30 && item.results.every(validCard)).map(item => ({ id: String(item.id || '').slice(0, 80), at: item.at, poolId: item.poolId, count: item.count, results: item.results.map(card => ({ ...cleanCard(card), isNew: card.isNew === true, duplicate: card.duplicate === true, upgraded: card.upgraded === true, dustGained: integer(card.dustGained, 50) ? card.dustGained : 0 })) })) : [];
  base.updatedAt = integer(input.updatedAt, 8640000000000000) ? input.updatedAt : 0;
  return base;
}

export function createEconomy(options = {}) {
  let storage = options.storage;
  if (!('storage' in options)) { try { storage = globalThis.localStorage; } catch (_) { storage = null; } }
  const rng = options.rng || Math.random;
  const now = options.now || Date.now;
  let loadError = null, current = initialState();
  try { const raw = storage?.getItem(ECONOMY_KEY); if (raw) current = parseState(JSON.parse(raw)); } catch (cause) { loadError = cause.message || '存档暂时无法读取。'; }
  current = freeze(current);
  const random = length => Math.min(length - 1, Math.max(0, Math.floor(Math.min(0.999999999999, Math.max(0, Number(rng()) || 0)) * length)));
  function transaction(kind, mutate) {
    if (loadError && kind !== 'import') return error('unreadable_save', '现有存档无法读取，已保留原存档。请先从设置中导入有效存档再继续。');
    const next = clone(current);
    let result;
    try { result = mutate(next); } catch (cause) { return error('invalid_action', cause.message || '这一步暂时无法完成。'); }
    if (result?.ok === false) return result;
    if (['glory', 'prosperity', 'dust', 'tickets', 'totalDraws'].some(key => !integer(next[key]))) return error('balance_limit', '资源已达到可保存的上限。');
    next.revision += 1; next.updatedAt = now();
    try {
      if (!storage || typeof storage.setItem !== 'function') throw new Error('无法访问浏览器存储');
      const written = storage.setItem(ECONOMY_KEY, JSON.stringify(next));
      if (written === false) throw new Error('写入被拒绝');
    } catch (_) { return error('save_failed', '存档未能保存，这次操作已撤销，资源没有扣除。请检查浏览器存储空间后重试。'); }
    current = freeze(next); loadError = null;
    try { options.onChange?.(current, { kind, ...(result || {}) }); } catch (_) { /* A display callback must never invalidate a committed transaction. */ }
    return { ok: true, ...(result || {}) };
  }
  function checkReceipt(receiptId) {
    if (receiptId === undefined) return null;
    if (typeof receiptId !== 'string' || !receiptId.length || receiptId.length > 200) return error('invalid_receipt', '奖励收据格式异常。');
    if (current.receipts.includes(receiptId)) return { ok: true, alreadyClaimed: true, receiptId };
    return null;
  }
  function recordReceipt(next, receiptId) { if (receiptId !== undefined) { next.receipts.push(receiptId); if (next.receipts.length > 5000) next.receipts.splice(0, next.receipts.length - 5000); } }
  function addCard(next, source, poolId, groupName = '') {
    const card = cleanCard({ ...source, poolId, groupName, acquiredAt: now() });
    const existingIndex = next.collection.findIndex(item => item.glyph === card.glyph);
    if (existingIndex < 0) { if(next.collection.length>=MAX_COLLECTION_SIZE)throw new Error('字词谱已满，请先导出行囊保留收藏。');next.collection.push(cleanCard(card)); return { ...card, isNew: true, duplicate: false, upgraded: false, dustGained: 0 }; }
    const owned = next.collection[existingIndex];
    const power = c => c.hp + 2 * c.atk + c.range + c.speed;
    const upgraded = rankIndex(card.rank) > rankIndex(owned.rank) || (card.rank === owned.rank && power(card) > power(owned));
    if (upgraded) next.collection[existingIndex] = { ...cleanCard(card), acquiredAt: owned.acquiredAt };
    const dustGained = DUST_BY_RANK[card.rank]; next.dust += dustGained;
    return { ...card, isNew: false, duplicate: true, upgraded, dustGained };
  }
  function quoteDraw(poolId, count = 1, settings = {}) {
    const pool = POOLS[poolId];
    if (!pool || ![1, 10].includes(count)) return error('invalid_draw', '请选择一个卡池，招募一次或十次。');
    const tickets = pool.category === 'glory' && settings.useTickets !== false ? Math.min(current.tickets, count) : 0;
    const paid = count - tickets, cost = { tickets };
    for (const [currency, amount] of Object.entries(pool.cost)) cost[currency] = amount * paid;
    const missing = Object.entries(cost).filter(([key, amount]) => current[key] < amount).map(([key, amount]) => `${CURRENCY_LABELS[key]}还差 ${amount - current[key]}`);
    return { ok: true, cost, affordable: !missing.length, missing };
  }
  function quotePurchase(productId) {
    const product = SHOP_PRODUCTS.find(item => item.id === productId);
    if (!product) return error('invalid_product', '没有找到这件物品。');
    const multiplier = product.type === 'upgrade' ? current.upgrades[product.upgrade] + 1 : 1;
    const cost = Object.fromEntries(Object.entries(product.cost).map(([key, value]) => [key, value * multiplier]));
    let unavailable = '';
    if (product.type === 'item' && current.inventory[product.item] >= product.max) unavailable = '行囊已满';
    if (product.type === 'guard') {
      const owned = current.collection.find(card => card.glyph === product.glyph);
      if (owned && rankIndex(owned.rank) >= rankIndex(product.rank)) unavailable = '已拥有';
    }
    if (product.type === 'upgrade' && current.upgrades[product.upgrade] >= product.max) unavailable = '已修习圆满';
    const missing = Object.entries(cost).filter(([key, amount]) => current[key] < amount).map(([key, amount]) => `${CURRENCY_LABELS[key]}还差 ${amount - current[key]}`);
    return { ok: true, product, cost, unavailable, affordable: !unavailable && !missing.length, missing };
  }
  const resourceKeys=['glory','prosperity','dust','tickets','medicine','energy'];
  const amountOf=(state,key)=>['medicine','energy'].includes(key)?state.inventory[key]:state[key];
  const resourceName=key=>CURRENCY_LABELS[key]||({medicine:'回春散',energy:'清泉灵露'})[key]||key;
  function validResources(resources){return !!resources&&typeof resources==='object'&&!Array.isArray(resources)&&Object.entries(resources).every(([key,amount])=>resourceKeys.includes(key)&&integer(amount,100000));}
  function missingResources(cost){return Object.entries(cost).filter(([key,amount])=>amountOf(current,key)<amount).map(([key,amount])=>`${resourceName(key)}还差 ${amount-amountOf(current,key)}`);}
  function debit(next,cost){for(const [key,amount]of Object.entries(cost)){if(['medicine','energy'].includes(key))next.inventory[key]-=amount;else next[key]-=amount;}}
  function credit(next,rewards){for(const [key,amount]of Object.entries(rewards)){if(['medicine','energy'].includes(key))next.inventory[key]=Math.min(30,next.inventory[key]+amount);else next[key]+=amount;}}
  function quoteCompose(text){
    const glyph=normalizeUnitText(text),letters=Array.from(glyph);
    if(!validUnitText(glyph,2,6))return error('invalid_word','请用 2～6 个汉字组词。');
    const word=wordCharacter(glyph);if(!word)return error('unknown_component','其中有尚未收录的字，请从已有单字中选择。');
    const components=letters.map(g=>({glyph:g,card:rosterIndex.get(g),owned:current.collection.some(c=>c.glyph===g)}));
    const missingGlyphs=[...new Set(components.filter(c=>!c.owned).map(c=>c.glyph))];
    const alreadyOwned=current.collection.some(c=>c.glyph===glyph);
    const cost=alreadyOwned?{glory:0,dust:0}:{glory:letters.length*2,dust:Math.max(0,(letters.length-2)*2)};
    const missing=missingResources(cost),full=current.collection.length>=MAX_COLLECTION_SIZE;
    return{ok:true,word:alreadyOwned?getUnit(glyph,current.collection):word,components,missingGlyphs,cost,alreadyOwned,affordable:!alreadyOwned&&!missingGlyphs.length&&!missing.length&&!full,missing,unavailable:alreadyOwned?'已拥有此词':full?'字词谱已满':'',formula:WORD_STAT_RULE};
  }
  const api = {
    get state() { return current; },
    get loadError() { return loadError; },
    quoteDraw,
    quotePurchase,
    quoteCompose,
    compose(text){
      const quote=quoteCompose(text);if(!quote.ok)return quote;
      if(quote.alreadyOwned)return{ok:true,unchanged:true,alreadyOwned:true,card:clone(quote.word),cost:{glory:0,dust:0}};
      if(quote.missingGlyphs.length)return error('missing_components','还未获得「'+quote.missingGlyphs.join('、')+'」。先把这些单字收入字谱吧。');
      if(!quote.affordable)return error(quote.unavailable?'collection_full':'insufficient_funds',quote.unavailable||quote.missing.join('，'));
      return transaction('compose',next=>{debit(next,quote.cost);const card=addCard(next,quote.word,'compose');return{card,cost:quote.cost,components:quote.word.components};});
    },
    exchange({cost={},rewards={},reason='途中交换',receiptId}={}){
      const existing=checkReceipt(receiptId);if(existing)return existing;
      if(!validResources(cost)||!validResources(rewards))return error('invalid_exchange','交换的资源数量异常。');
      const missing=missingResources(cost);if(missing.length)return error('insufficient_funds',missing.join('，'));
      const overflow=['medicine','energy'].filter(key=>current.inventory[key]-(cost[key]||0)+(rewards[key]||0)>30);
      if(overflow.length)return error('inventory_full','行囊放不下这次交换的'+overflow.map(resourceName).join('、')+'，请先使用一些补给。');
      return transaction('exchange',next=>{debit(next,cost);credit(next,rewards);recordReceipt(next,receiptId);return{cost:clone(cost),rewards:clone(rewards),reason,...(receiptId===undefined?{}:{receiptId})};});
    },
    grant(rewards = {}, reason = '旅途所得', receiptId) {
      const existing = checkReceipt(receiptId); if (existing) return existing;
      const accepted = ['glory', 'prosperity', 'dust', 'tickets', 'medicine', 'energy'];
      if (!rewards || typeof rewards !== 'object' || Object.entries(rewards).some(([key, value]) => !accepted.includes(key) || !integer(value, 100000))) return error('invalid_reward', '奖励数据异常。');
      return transaction('grant', next => {
        for (const [key, amount] of Object.entries(rewards)) {
          if (['medicine', 'energy'].includes(key)) next.inventory[key] = Math.min(30, next.inventory[key] + amount);
          else { if (next[key] + amount > 1000000000) return error('balance_limit', '资源已达到上限。'); next[key] += amount; }
        }
        recordReceipt(next, receiptId);
        return { rewards: clone(rewards), reason, ...(receiptId === undefined ? {} : { receiptId }) };
      });
    },
    draw(poolId, count = 1, settings = {}) {
      const quote = quoteDraw(poolId, count, settings);
      if (!quote.ok) return quote;
      if (!quote.affordable) return error('insufficient_funds', quote.missing.join('，') + '。可通过探索、战斗与完成故事获取。');
      const pool = POOLS[poolId];
      return transaction('draw', next => {
        for (const [currency, amount] of Object.entries(quote.cost)) next[currency] -= amount;
        const results = [];
        for (let i = 0; i < count; i++) {
          if (pool.groups?.length) {
            const group = pool.groups[random(pool.groups.length)];
            group.glyphs.forEach((glyph, index) => results.push(addCard(next, themedCharacter(glyph, group.ranks[index], poolId, index), poolId, group.name)));
          } else {
            let roll = random(100), tier = 0;
            for (let rank = 0; rank < pool.rates.length; rank++) { if (roll < pool.rates[rank]) { tier = rank; break; } roll -= pool.rates[rank]; }
            const pity = next.pity[pool.category];
            if (pity.lord >= 39) tier = 3;
            else if (pity.elite >= 9 && tier < 1) tier = 1;
            const rank = RANKS[tier];
            pity.elite = tier >= 1 ? 0 : pity.elite + 1;
            pity.lord = tier === 3 ? 0 : pity.lord + 1;
            let card;
            if (pool.source === 'mixed') {const isWord=random(10000)<Math.round(pool.wordChance*10000);const entries=isWord?pool.words:pool.glyphs;const glyph=entries[random(entries.length)];card=isWord?{...wordCharacter(glyph,rank),theme:poolId}:themedCharacter(glyph,rank,poolId);}
            else if (pool.source === 'roster') { const candidates = ROSTER.filter(item => item.rank === rank); card = candidates[random(candidates.length)]; }
            else { const glyphs = [...new Set(pool.glyphs)]; card = themedCharacter(glyphs[random(glyphs.length)], rank, poolId); }
            results.push(addCard(next, card, poolId));
          }
        }
        next.totalDraws += count;
        const receipt = { id: `${now()}-${next.revision + 1}`, at: now(), poolId, count, results };
        next.history.unshift(receipt); next.history = next.history.slice(0, 60);
        return { results: clone(results), cost: quote.cost, poolId, count, receiptId: receipt.id };
      });
    },
    purchase(productId) {
      const quote = quotePurchase(productId);
      if (!quote.ok) return quote;
      if (!quote.affordable) return error(quote.unavailable ? 'unavailable' : 'insufficient_funds', quote.unavailable || quote.missing.join('，'));
      return transaction('purchase', next => {
        const product = quote.product;
        for (const [currency, amount] of Object.entries(quote.cost)) next[currency] -= amount;
        let card;
        if (product.type === 'item') next.inventory[product.item] += 1;
        if (product.type === 'ticket') next.tickets += 1;
        if (product.type === 'upgrade') next.upgrades[product.upgrade] += 1;
        if (product.type === 'guard') {
          card = addCard(next, { ...themedCharacter(product.glyph, product.rank, product.theme), name: product.name }, 'shop');
          if (!next.purchased.includes(product.id)) next.purchased.push(product.id);
        }
        return { productId, product: clone(product), cost: quote.cost, card };
      });
    },
    equip(glyph) {
      if (!current.collection.some(card => card.glyph === glyph)) return error('not_owned', '请先获得这位字兵。');
      if (current.guards.includes(glyph)) return { ok: true, unchanged: true };
      if (current.guards.length >= 6) return error('party_full', '护卫队已满。先让一位护卫休息，再邀请新同伴。');
      return transaction('equip', next => { next.guards.push(glyph); return { glyph }; });
    },
    unequip(glyph) {
      if (!current.guards.includes(glyph)) return { ok: true, unchanged: true };
      return transaction('unequip', next => { next.guards = next.guards.filter(item => item !== glyph); return { glyph }; });
    },
    consume(item) {
      if (!['medicine', 'energy'].includes(item)) return error('invalid_item', '这件物品无法直接使用。');
      if (current.inventory[item] < 1) return error('empty_inventory', '这件补给已经用完，可以去山河书肆补充。');
      return transaction('consume', next => { next.inventory[item] -= 1; return { item, amount: item === 'medicine' ? 50 : 40 }; });
    },
    recruit(glyph, reason = '旅途相逢', receiptId, settings={}) {
      const existing = checkReceipt(receiptId); if (existing) return existing;
      const source = getUnit(glyph);
      if (!source) return error('invalid_character', '没有找到这位字兵。');
      const cost=settings?.cost||{};if(!validResources(cost))return error('invalid_exchange','招募的资源数量异常。');
      const missing=missingResources(cost);if(missing.length)return error('insufficient_funds',missing.join('，'));
      return transaction('recruit', next => {debit(next,cost); const card = addCard(next, source, 'journey'); recordReceipt(next, receiptId); return { card, reason,cost:clone(cost), ...(receiptId === undefined ? {} : { receiptId }) }; });
    },
    exportSave() { return JSON.stringify(current, null, 2); },
    importSave(json) {
      let imported;
      try { if (typeof json === 'string' && json.length > 4000000) throw new Error('存档文件过大。'); imported = parseState(typeof json === 'string' ? JSON.parse(json) : json); } catch (cause) { return error('invalid_save', cause.message || '无法读取这个存档。'); }
      return transaction('import', next => { Object.keys(next).forEach(key => delete next[key]); Object.assign(next, imported); return { imported: true }; });
    }
  };
  return api;
}
