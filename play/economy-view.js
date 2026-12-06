import { POOLS, RANKS } from './catalog.js';
import { combatProfile } from './combat.js';
import {unitArt} from './unit-art.js';
import {poolCoverUrl} from './pool-art.js';
import {composeMarkup,composePreview,composePicker} from './word-workshop.js';
import {normalizeUnitText} from './lexicon.js';
import { SHOP_PRODUCTS, CURRENCY_LABELS, DUST_BY_RANK } from './economy.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icons = { glory: '荣', prosperity: '繁', dust: '墨', tickets: '笺' };
const rankClass = rank => `eco-rank-${Math.max(0, RANKS.indexOf(rank))}`;
const costText = cost => Object.entries(cost).filter(([, value]) => value > 0).map(([key, value]) => `<span class="eco-price-part"><i>${icons[key] || '·'}</i>${value}<small>${CURRENCY_LABELS[key] || key}</small></span>`).join('') || '<span>免费</span>';
const glyphCard = (card, extra = '') => `<span class="eco-glyph ${rankClass(card.rank)} ${Array.from(card.glyph).length>1?'is-word':''}" aria-hidden="true">${unitArt(card.glyph)}</span><span class="eco-card-name">${esc(card.name || card.glyph)}</span><span class="eco-card-rank">${esc(card.rank)}品 · ${Array.from(card.glyph).length>1?'整词':'单字'}${extra}</span>`;
const combatTags = card => {const p=combatProfile(card,'ally');return `<div class="eco-combat-tags"><span>${p.rangeLabel} · ${p.label}</span><span>${p.targets}目标</span><span>${p.speedLabel}</span></div>`;};
const poolAliases = {'word-west':'西游 西游记','word-youkai':'妖怪 鬼怪 百鬼夜行','word-kitchen':'日常品 厨房 器物 用品','word-colors':'颜色 色彩','word-immortal':'修仙 仙侠','word-detective':'悬疑 探案 案件','word-city':'市井 都市','word-court':'宫廷 皇宫','word-food':'食物 美食','word-seasons':'季节 春夏秋冬','word-celestial':'星空 宇宙','word-forest':'动物 森林','word-school':'学校 校园','word-wuxia':'武侠','word-festival':'节日'};
const tabLabels = { shop: ['山河书肆', '补给行囊，添一份从容。'], summon: ['字海寻灵', '一笔落下，与山河万字相逢。'], compose: ['组字成词', '把已有的字，凝成一个新的同行者。'], collection: ['同行字谱', '字词有来处，行有同伴。'] };

export function renderEconomy(container, initialTab, api, options = {}) {
  const local = { tab: tabLabels[initialTab] ? initialTab : 'shop', shopCategory: 'supplies', poolCategory: 'glory', poolId: 'landscapes', collectionRank: 'all', collectionType: 'all', search: '', poolBrowse: true, poolMode: 'new', poolSearch: '', poolPage: 1, composeText: '山水', composeSearch: '', showRules: false, showHistory: false, reveal: null, skip: false, message: '', tone: '', disposed: false };
  const previousFocus = document.activeElement;
  const notify = (result, successText) => {
    local.message = result?.ok === false ? result.error : successText || '';
    local.tone = result?.ok === false ? 'error' : 'success';
    if (result?.ok) { try { options.onChange?.(api.state, result); } catch (_) {} }
  };
  function balances() {
    return `<div class="eco-balances" aria-label="持有资源">${['glory', 'prosperity', 'dust', 'tickets'].map(key => `<span title="${CURRENCY_LABELS[key]}"><i>${icons[key]}</i><b data-eco-balance="${key}">${api.state[key]}</b><small>${CURRENCY_LABELS[key]}</small></span>`).join('')}</div>`;
  }
  function shop() {
    const products = SHOP_PRODUCTS.filter(product => product.category === local.shopCategory);
    return `<div class="eco-shop-intro"><div><span class="eco-eyebrow">THE TRAVELLER'S SHOP</span><h3>山河很远，备好再出发。</h3><p>战斗赢得荣耀，故事带来繁荣。重复的字，会化作新的墨。</p></div><div class="eco-shop-seal" aria-hidden="true">肆<span>山河有物</span></div></div><div class="eco-section-toolbar"><div class="eco-segments" aria-label="商品分类">${[['supplies', '随身补给'], ['guards', '字兵招募'], ['upgrades', '笔墨修习']].map(([key, label]) => `<button data-shop-category="${key}" aria-pressed="${key === local.shopCategory}">${label}</button>`).join('')}</div><span class="eco-muted">荣耀与繁荣均可在旅途中获得</span></div><div class="eco-product-grid">${products.map(product => {
      const quote = api.quotePurchase(product.id), quantity = product.type === 'item' ? api.state.inventory[product.item] : product.type === 'upgrade' ? api.state.upgrades[product.upgrade] : null;
      return `<article class="eco-product ${product.type === 'guard' ? rankClass(product.rank) : ''}"><div class="eco-product-art ${product.type}" aria-hidden="true"><span class="eco-art-orbit"></span><b>${product.glyph}</b><i>${product.type === 'guard' ? product.rank : product.type === 'upgrade' ? '修' : '藏'}</i></div><div class="eco-product-body"><span class="eco-eyebrow">${esc(product.subtitle)}</span><h4>${esc(product.name)}</h4><p>${esc(product.description)}</p>${quantity !== null ? `<div class="eco-product-owned">${product.type === 'upgrade' ? `已修习 ${quantity} / ${product.max} 级` : `行囊中已有 ${quantity} 份`}</div>` : product.type === 'guard' ? '<div class="eco-product-owned">收入字谱后，可编入六人护卫队</div>' : product.type === 'ticket' ? `<div class="eco-product-owned">已持有 ${api.state.tickets} 张 · 每张抵扣一次荣耀池招募</div>` : ''}<div class="eco-product-footer"><div class="eco-price">${costText(quote.cost)}</div><button class="eco-button small" data-buy="${product.id}" ${!quote.affordable ? 'disabled' : ''}>${quote.unavailable || (quote.missing?.length ? '资源不足' : product.type === 'upgrade' ? '修习' : product.type === 'guard' ? '招募' : '收入行囊')}</button></div>${quote.missing?.length && !quote.unavailable ? `<p class="eco-shortage">${esc(quote.missing.join(' · '))}</p>` : ''}</div></article>`;
    }).join('')}</div><div class="eco-bag"><span><b>随身行囊</b><small>暂停旅途时也可以整理补给</small></span>${[['medicine', '回春散', '生命 +50'], ['energy', '清泉灵露', '灵力 +40']].map(([key, label, effect]) => `<button data-use-item="${key}" ${api.state.inventory[key] === 0 ? 'disabled' : ''}><span>${label} <b>×${api.state.inventory[key]}</b></span><small>${effect} <i>使用 →</i></small></button>`).join('')}</div>`;
  }
  function rules(pool) {
    if (pool.groups) return `<div class="eco-rules"><h4>组合招募规则</h4><p>${pool.groups.length} 个故事组合等概率出现，每组概率为 1 / ${pool.groups.length}。每次获得该组合的所有独立字兵，品质固定。组合池不累计或消耗单字池保底。</p><div class="eco-group-list">${pool.groups.map(group => `<span><b>${esc(group.name)}</b><small>${group.glyphs.map((glyph, index) => `${glyph}·${group.ranks[index]}`).join('　')}</small></span>`).join('')}</div><p>同字重复保留更高品质，重复部分转为墨尘。所有结果先保存再揭晓。</p></div>`;
    const pity = api.state.pity[pool.category];
    return `<div class="eco-rules"><h4>基础概率与保底</h4>${pool.source==='mixed'?`<p>每次获得一个整体单位：${Math.round(pool.wordChance*100)}%为词，${Math.round((1-pool.wordChance)*100)}%为单字；再从对应列表中等概率选取。字与词共用下列品质概率和保底。</p>`:''}<div class="eco-rate-grid">${pool.rates.map((rate, index) => `<span class="${rankClass(RANKS[index])}"><b>${RANKS[index]}</b><strong>${rate}%</strong><small>重复 +${DUST_BY_RANK[RANKS[index]]} 墨尘</small></span>`).join('')}</div><p>最多 10 次常规招募必得「精」或以上，最多 40 次必得「域主」。同一货币下所有常规字词池共享保底，十连按单抽顺序逐次计算。</p><p>获得精或以上重置精品保底；获得域主同时重置两种保底。当前累计：精品 ${pity.elite} / 10，域主 ${pity.lord} / 40。</p><p>同一个字或词仅保留一份，更高品质会自动升级已拥有的字兵；重复仍获得对应墨尘。招募先扣除资源并保存结果，再播放揭晓动画。</p></div>`;
  }
  function history() {
    const rows = api.state.history;
    return `<div class="eco-history"><div class="eco-section-heading"><div><span class="eco-eyebrow">INK REMEMBERS</span><h3>落笔有迹</h3></div><button class="eco-link" data-history="false">返回卡池 →</button></div><p class="eco-muted">保留最近 60 次招募操作；十连记录会展示全部字兵。</p>${rows.length ? rows.map(row => `<article><div><b>${esc(POOLS[row.poolId]?.name)}</b><time>${new Date(row.at).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })} · ${row.count === 10 ? '十连' : '单次'}</time></div><div class="eco-history-glyphs">${row.results.map(card => `<span class="${rankClass(card.rank)}" title="${esc(`${card.name} · ${card.rank}${card.duplicate ? ' · 重复转墨尘 +' + card.dustGained : ' · 新字兵'}`)}">${esc(card.glyph)}${card.isNew ? '<i>新</i>' : ''}</span>`).join('')}</div></article>`).join('') : '<div class="eco-empty"><b>你的第一笔，尚未落下。</b><p>去字海寻灵，邀一位同伴出发。</p></div>'}</div>`;
  }
  const singleGlyphs = pool => Array.isArray(pool.glyphs)?pool.glyphs:pool.glyphs?Array.from(pool.glyphs):[];
  const poolPreview = pool => pool.source==='mixed'?[...(pool.words||[]).slice(0,3),...singleGlyphs(pool).slice(0,3)]:pool.groups?pool.groups[0].glyphs:singleGlyphs(pool).slice(0,6).length?singleGlyphs(pool).slice(0,6):['山','水','风','月','龙','凰'];
  function matchingPools() {
    const query=local.poolSearch.trim();
    return Object.entries(POOLS).filter(([id,p])=>(local.poolMode==='all'||local.poolMode==='new'&&p.isNew||local.poolMode===p.category)&&(!query||[p.name,p.kicker,p.description,poolAliases[id],p.words?.join(''),singleGlyphs(p).join('')].join(' ').includes(query)));
  }
  function poolGallery() {
    const entries=matchingPools(),pages=Math.max(1,Math.ceil(entries.length/12));local.poolPage=Math.min(pages,Math.max(1,local.poolPage));
    const visible=entries.slice((local.poolPage-1)*12,local.poolPage*12);
    return `<div class="eco-pool-result-line"><span>挑一卷喜欢的风景，看看会遇见谁。</span><b>${entries.length} / ${Object.keys(POOLS).length} 卷</b></div><div class="eco-pool-gallery">${visible.map(([id,p])=>`<button class="eco-pool-tile" data-pool="${id}" aria-label="打开${esc(p.name)}卡池"><div class="eco-pool-tile-art"><img src="${poolCoverUrl({...p,id})}" alt="${esc(p.name)}主题封面" loading="lazy" decoding="async">${p.isNew?'<span class="eco-new-pool">字词新卷</span>':''}</div><div class="eco-pool-tile-copy"><span>${esc(p.kicker)}</span><h4>${esc(p.name.replace('荣耀·',''))}</h4><p>${esc(p.description)}</p><div><small>${p.source==='mixed'?singleGlyphs(p).length+'字 · '+p.words.length+'词':p.groups?p.groups.length+'个故事组合':'原有主题字卷'}</small><b>${p.category==='glory'?'荣':'繁'} ${p.cost[p.category]} <i>↗</i></b></div></div></button>`).join('')||'<div class="eco-empty"><b>这一页还未找到字卷。</b><p>换一个主题或关键词再看看。</p></div>'}</div>${entries.length?`<div class="eco-pool-pager"><button class="eco-link" data-pool-page="${local.poolPage-1}" ${local.poolPage===1?'disabled':''}>← 前一页</button><span>${String(local.poolPage).padStart(2,'0')} / ${String(pages).padStart(2,'0')}</span><button class="eco-link" data-pool-page="${local.poolPage+1}" ${local.poolPage===pages?'disabled':''}>再看一页 →</button></div>`:''}`;
  }
  function poolCatalog() {
    const fresh=Object.values(POOLS).filter(p=>p.isNew).length;
    return `<div class="eco-pool-intro"><div><span class="eco-eyebrow">一卷一世界 · 一词一相逢</span><h3>万象成卷，字词有灵。</h3><p>${fresh} 卷新题材，字与词都能成为完整的同行者。</p></div><button class="eco-link" data-history="true">招募记录 ↗</button></div><div class="eco-pool-browse-tools"><div class="eco-segments" aria-label="卡池分类">${[['new','字词新卷'],['all','全部字卷'],['glory','荣耀'],['prosperity','繁荣']].map(([key,label])=>`<button data-pool-mode="${key}" aria-pressed="${local.poolMode===key}">${label}</button>`).join('')}</div><input data-pool-search type="search" aria-label="搜索主题卡池" placeholder="找西游、三国、颜色、器物…" value="${esc(local.poolSearch)}"></div><div id="eco-pool-results">${poolGallery()}</div><p class="eco-footnote">两种货币的常规池分别共享保底。每次招募前可在字卷内查看完整概率与所需资源。</p>`;
  }
  function summon() {
    if(local.showHistory)return history();
    if(local.poolBrowse)return poolCatalog();
    const pool=POOLS[local.poolId],pity=api.state.pity[pool.category];
    return `<div class="eco-pool-detail-top"><button class="eco-link" data-pool-back>← 返回字卷册</button><button class="eco-link" data-history="true">招募记录 ↗</button></div><div class="eco-pool-hero"><div class="eco-pool-hero-copy"><span class="eco-eyebrow">${esc(pool.kicker)}</span><h3>${esc(pool.name)}</h3><p>${esc(pool.description)}</p><div class="eco-token-examples" aria-label="卡池字词示例">${poolPreview(pool).map(glyph=>`<span class="${Array.from(glyph).length>1?'word':''}">${esc(glyph)}</span>`).join('')}</div><span class="eco-pool-type-note">${pool.source==='mixed'?'可得单字，也可得一个完整的词':pool.groups?'整组获得多位独立字兵':'单字主题招募'}</span></div><div class="eco-pool-hero-art"><img src="${poolCoverUrl({...pool,id:local.poolId})}" alt="${esc(pool.name)}主题封面"></div></div><div class="eco-pool-caption"><span>${pool.groups?`每抽获得一组完整故事字兵 · ${pool.groups.length} 个组合`:'十次精品保底 · 四十次域主保底'}</span><button class="eco-link" data-rules>${local.showRules?'收起规则 ↑':'概率与保底 ↗'}</button></div>${local.showRules?rules(pool):''}${!pool.groups?`<div class="eco-pity"><span><b>精品保底</b><small>最迟 ${10-pity.elite} 抽</small><i><em style="width:${pity.elite*10}%"></em></i></span><span><b>域主保底</b><small>最迟 ${40-pity.lord} 抽</small><i><em style="width:${pity.lord*2.5}%"></em></i></span></div>`:''}<div class="eco-draw-actions">${[1,10].map(count=>{const quote=api.quoteDraw(local.poolId,count);return `<button class="eco-draw ${count===10?'ten':''}" data-draw="${count}" ${!quote.affordable?'disabled':''}><span>${count===1?'寻灵一次':'落笔十连'}<b>${count===1?'一笔一相逢':'十笔入山河'}</b></span><strong>${costText(quote.cost)}</strong></button>`;}).join('')}</div><p class="eco-draw-note">${pool.category==='glory'?'优先使用招募券，券不足时使用荣耀。':'繁荣可从旅途宝箱、故事与章节奖励获得。'}重复字词化为墨尘，可在书肆兑换或组词。</p>`;
  }

  function collection() {
    const cards = [...api.state.collection].sort((a, b) => Number(api.state.guards.includes(b.glyph)) - Number(api.state.guards.includes(a.glyph)) || RANKS.indexOf(b.rank) - RANKS.indexOf(a.rank));
    return `<div class="eco-formation"><div class="eco-section-heading"><div><span class="eco-eyebrow">YOUR COMPANIONS</span><h3>六席同行</h3></div><span class="eco-muted">已出战 ${api.state.guards.length} / 6 · 配置会同步到旅途</span></div><div class="eco-guard-slots">${Array.from({ length: 6 }, (_, index) => { const glyph = api.state.guards[index], card = api.state.collection.find(item => item.glyph === glyph); return card ? `<button class="eco-guard-slot filled ${rankClass(card.rank)}" data-unequip="${esc(glyph)}" aria-label="让护卫${esc(glyph)}休息"><span class="eco-slot-number">0${index + 1}</span>${unitArt(glyph)}<small>${esc(card.rank)}品 · 休息 −</small></button>` : `<div class="eco-guard-slot empty"><span class="eco-slot-number">0${index + 1}</span><b>＋</b><small>虚席以待</small></div>`; }).join('')}</div></div><div class="eco-section-toolbar eco-collection-tools"><div class="eco-search"><span aria-hidden="true">⌕</span><input data-search type="search" placeholder="寻找一个字、一段词，或同伴…" value="${esc(local.search)}" aria-label="搜索字兵"/></div><div class="eco-segments compact"><button data-rank="all" aria-pressed="${local.collectionRank === 'all'}">全部</button>${RANKS.map(rank => `<button data-rank="${rank}" aria-pressed="${local.collectionRank === rank}">${rank}</button>`).join('')}</div><div class="eco-segments compact">${[['all','字与词'],['single','单字'],['word','整词']].map(([key,label])=>`<button data-unit-type="${key}" aria-pressed="${local.collectionType===key}">${label}</button>`).join('')}</div><button class="eco-link" data-tab="compose">去组一个词 ↗</button><span class="eco-muted" data-result-count>${cards.length} 项已收录</span></div><div class="eco-collection-grid">${cards.map(card => `<article class="eco-character-card ${rankClass(card.rank)} ${api.state.guards.includes(card.glyph) ? 'equipped' : ''}" data-character="${esc(card.glyph)}" data-card-rank="${card.rank}" data-unit-kind="${Array.from(card.glyph).length>1?'word':'single'}" data-search-text="${esc((card.glyph + ' ' + card.name + ' ' + card.theme).toLowerCase())}">${api.state.guards.includes(card.glyph) ? '<span class="eco-equipped-label">同行中</span>' : ''}${glyphCard(card)}<div class="eco-card-stats"><span>生命<b>${card.hp}</b></span><span>攻击<b>${card.atk}</b></span></div>${combatTags(card)}<button class="eco-button small ${api.state.guards.includes(card.glyph) ? 'secondary' : ''}" data-${api.state.guards.includes(card.glyph) ? 'unequip' : 'equip'}="${esc(card.glyph)}">${api.state.guards.includes(card.glyph) ? '暂且休息' : '邀入护卫队'}</button></article>`).join('')}</div><div class="eco-empty" data-empty-filter hidden><b>这页字谱还没有答案。</b><p>换一个字，或切换品质看看。</p></div><p class="eco-footnote">同一个字或词仅保留一份，更高品质自动升级；重复字词化为墨尘。护卫最多配置六名。远程字兵会飞墨追敌，横扫字兵可同时命中多个目标；快慢差异保持轻微。</p>`;
  }
  function reveal() {
    if (!local.reveal) return '';
    const { results, poolId, count } = local.reveal;
    const dust = results.reduce((sum, card) => sum + (card.dustGained || 0), 0), fresh = results.filter(card => card.isNew).length;
    return `<div class="eco-reveal ${local.skip ? 'no-animation' : ''}" role="dialog" aria-modal="true" aria-label="招募结果"><div class="eco-reveal-head"><span class="eco-eyebrow">INK BECOMES A COMPANION</span><h3>字词成身，山河相逢</h3><p>${esc(POOLS[poolId].name)} · ${count === 10 ? '十连招募' : '单次招募'} · ${fresh} 个新同行者${dust ? ` · 墨尘 +${dust}` : ''}</p></div><div class="eco-reveal-grid ${results.length === 1 ? 'single' : ''}">${results.map((card, index) => `<article class="eco-reward ${rankClass(card.rank)}" style="--reveal-delay:${Math.min(index, 9) * 55}ms"><div class="eco-reward-tag">${card.upgraded ? '品质提升' : card.isNew ? '初次相逢' : '墨尘 +' + card.dustGained}</div>${glyphCard(card)}${combatTags(card)}${card.groupName ? `<small class="eco-group-name">${esc(card.groupName)}</small>` : ''}<div class="eco-card-stats"><span>生命<b>${card.hp}</b></span><span>攻击<b>${card.atk}</b></span></div></article>`).join('')}</div><div class="eco-reveal-footer"><p>字兵已收入字谱。前往同行字谱，可编入护卫队。</p><div><button class="eco-button secondary" data-reveal-collection>去配置护卫</button><button class="eco-button" data-reveal-close>收下这份相逢</button></div><button class="eco-link" data-skip>跳过动画</button></div></div>`;
  }
  function filterCollection() {
    if (local.tab !== 'collection') return;
    const query = local.search.trim().toLowerCase(); let visible = 0;
    container.querySelectorAll('[data-character]').forEach(card => { card.hidden = (local.collectionRank !== 'all' && card.dataset.cardRank !== local.collectionRank) || (local.collectionType !== 'all' && card.dataset.unitKind !== local.collectionType) || !card.dataset.searchText.includes(query); if (!card.hidden) visible++; });
    const count = container.querySelector('[data-result-count]'); if (count) count.textContent = `${visible} / ${api.state.collection.length} 项`;
    const empty = container.querySelector('[data-empty-filter]'); if (empty) empty.hidden = visible > 0;
  }
  function render() {
    if (local.disposed) return;
    const [title, subtitle] = tabLabels[local.tab];
    container.innerHTML = `<section class="eco-shell" role="dialog" aria-modal="true" aria-label="${title}" tabindex="-1"><header class="eco-header"><div class="eco-heading"><span class="eco-heading-seal">${local.tab === 'shop' ? '肆' : local.tab === 'summon' ? '寻' : local.tab === 'compose' ? '合' : '谱'}</span><div><h2>${title}</h2><p>${subtitle}</p></div></div><button class="eco-close" data-close aria-label="关闭${title}">×</button></header><div class="eco-topline"><nav class="eco-tabs" aria-label="营地功能">${Object.entries(tabLabels).map(([key, value]) => `<button data-tab="${key}" aria-current="${local.tab === key ? 'page' : 'false'}">${value[0]}</button>`).join('')}</nav>${balances()}</div><div class="eco-scroll">${local.tab === 'shop' ? shop() : local.tab === 'summon' ? summon() : local.tab === 'compose' ? composeMarkup(api,{text:local.composeText,search:local.composeSearch}) : collection()}</div><div class="eco-message ${local.tone}" role="status" aria-live="polite">${esc(local.message || (api.loadError ? '本地存档读取异常，当前显示初始行囊；请先检查存档。' : '旅途与行囊保存在当前浏览器。'))}</div>${reveal()}</section>`;
    filterCollection();
  }
  async function click(event) {
    const button = event.target.closest('button'); if (!button || button.disabled || !container.contains(button)) return;
    const data = button.dataset;
    if ('close' in data) { options.onClose?.(); return; }
    if (data.tab) { local.tab = data.tab; local.message = ''; local.showHistory = false; }
    else if (data.shopCategory) local.shopCategory = data.shopCategory;
    else if (data.poolCategory) { local.poolCategory = data.poolCategory; local.poolId = data.poolCategory === 'glory' ? 'landscapes' : 'shanhai'; local.showRules = false; }
    else if (data.pool) { local.poolId = data.pool; local.poolCategory=POOLS[data.pool].category; local.poolBrowse=false; local.showRules = false; }
    else if ('poolBack' in data) local.poolBrowse=true;
    else if (data.poolMode) {local.poolMode=data.poolMode;local.poolPage=1;}
    else if (data.poolPage) local.poolPage=Number(data.poolPage);
    else if (data.unitType) local.collectionType=data.unitType;
    else if (data.composeAdd) {local.composeText=normalizeUnitText(local.composeText);if(Array.from(local.composeText).length<6)local.composeText+=data.composeAdd;else {local.message='一词最多六字，可以先移去一个字。';local.tone='error';}}
    else if ('composeClear' in data) local.composeText='';
    else if ('composeRemove' in data) {const chars=Array.from(normalizeUnitText(local.composeText));chars.splice(Number(data.composeRemove),1);local.composeText=chars.join('');}
    else if (data.composeIdea) local.composeText=data.composeIdea;
    else if ('composeConfirm' in data) {const result=api.compose(local.composeText);if(result.ok&&result.card)local.composeText=result.card.glyph;notify(result,'「'+local.composeText+'」已成词，原字仍留在字谱中。');}
    else if(data.walkUnit) {const result=options.onChooseHero?.(data.walkUnit);if(result?.ok===false)notify(result);else return;}
    else if ('rules' in data) local.showRules = !local.showRules;
    else if ('history' in data) local.showHistory = data.history === 'true';
    else if (data.rank) local.collectionRank = data.rank;
    else if (data.buy) { const result = api.purchase(data.buy); notify(result, `${result.product?.name || '物品'}已收入行囊。`); }
    else if (data.draw) { const result = api.draw(local.poolId, Number(data.draw)); notify(result, '招募结果已保存。'); if (result.ok) { local.reveal = result; local.skip = false; } }
    else if (data.equip) { notify(api.equip(data.equip), `「${data.equip}」加入了同行护卫。`); }
    else if (data.unequip) { notify(api.unequip(data.unequip), `「${data.unequip}」暂且休息，仍保留在字谱中。`); }
    else if (data.useItem) {
      if (!options.onUseItem) notify({ ok: false, error: '请返回旅途，使用底部行囊中的补给。' });
      else { try { const result = await options.onUseItem(data.useItem); notify(result || { ok: true }, result?.ok === false ? '' : '补给已使用。'); } catch (_) { notify({ ok: false, error: '这份补给暂时无法使用，请返回旅途再试。' }); } }
    }
    else if ('revealClose' in data) local.reveal = null;
    else if ('revealCollection' in data) { local.reveal = null; local.tab = 'collection'; }
    else if ('skip' in data) local.skip = true;
    else return;
    render();
  }
  function input(event) {
    if(event.target.matches('[data-search]')){local.search=event.target.value;filterCollection();}
    if(event.target.matches('[data-pool-search]')){local.poolSearch=event.target.value;local.poolPage=1;container.querySelector('#eco-pool-results').innerHTML=poolGallery();}
    if(event.target.matches('[data-compose-text]')){local.composeText=normalizeUnitText(event.target.value);container.querySelector('#compose-preview').innerHTML=composePreview(api,local.composeText);}
    if(event.target.matches('[data-compose-search]')){local.composeSearch=event.target.value;container.querySelector('#compose-picker').innerHTML=composePicker(api,local.composeSearch);}
  }
  function keydown(event) {
    if (event.key === 'Escape') { event.preventDefault(); if (local.reveal) { local.reveal = null; render(); } else options.onClose?.(); }
    if (event.key === 'Tab') {
      const boundary = container.querySelector('.eco-reveal') || container;
      const focusable = [...boundary.querySelectorAll('button:not([disabled]), input:not([disabled]), [tabindex="0"]')].filter(element => !element.closest('[hidden]') && element.getClientRects().length);
      const first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && (document.activeElement === first || !boundary.contains(document.activeElement))) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !boundary.contains(document.activeElement))) { event.preventDefault(); first?.focus(); }
    }
  }
  container.addEventListener('click', click); container.addEventListener('input', input); container.addEventListener('keydown', keydown);
  render(); container.querySelector('.eco-shell')?.focus({ preventScroll: true });
  return () => { local.disposed = true; container.removeEventListener('click', click); container.removeEventListener('input', input); container.removeEventListener('keydown', keydown); if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true }); };
}
