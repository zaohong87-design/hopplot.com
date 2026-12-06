import {WORDS} from './catalog.js';
import {combatProfile} from './combat.js';
import {unitArt} from './unit-art.js';
import {normalizeUnitText} from './lexicon.js';

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function composePicker(api,query='') {
  const cards=api.state.collection.filter(c=>Array.from(c.glyph).length===1&&(c.glyph+' '+c.name).includes(query.trim()));
  return `<div class="compose-glyph-grid">${cards.slice(0,80).map(c=>`<button data-compose-add="${esc(c.glyph)}" title="加入${esc(c.glyph)}" aria-label="加入${esc(c.glyph)}"><b>${esc(c.glyph)}</b><small>${esc(c.rank)}</small></button>`).join('')||'<p class="eco-muted">还没有找到这个字。</p>'}</div><p class="compose-picker-note">${cards.length} 个已收藏单字${cards.length>80?' · 显示前80个，可继续搜索':''} · 点一下便添入词中</p>`;
}
export function composePreview(api,text) {
  text=normalizeUnitText(text);
  const quote=api.quoteCompose(text),word=quote.word,profile=word?combatProfile(word,'hero'):null;
  const missing=quote.missingGlyphs||[],parts=Array.from(text);
  return `<div class="compose-word-stage"><span class="eco-eyebrow">一词成身 · 一起行路</span>${unitArt(word?.glyph||text||'词',{live:true})}<h4>${esc(word?.glyph||text||'等你落笔')}</h4><p>${word?parts.length+' 字成词 · '+esc(word.rank)+'品':'选择 2～6 个已收藏的汉字'}</p></div>${word?`<div class="compose-stats"><span>生命基值<b>${word.hp}</b></span><span>攻击基值<b>${word.atk}</b></span><span>战法<b>${profile.label}</b></span></div><div class="eco-combat-tags"><span>${profile.rangeLabel}</span><span>${profile.targets}目标</span><span>${profile.speedLabel}</span></div>`:''}<div class="compose-recipe">${parts.map((glyph,index)=>`<button class="${missing.includes(glyph)?'missing':''}" data-compose-remove="${index}" aria-label="移除第${index+1}个字${esc(glyph)}"><b>${esc(glyph)}</b><span>×</span></button>`).join('')}</div><div class="compose-cost"><span>这一笔所需</span><b>${quote.alreadyOwned?'已拥有 · 无需花费':quote.cost?Object.entries(quote.cost).filter(([,n])=>n>0).map(([k,n])=>`${n} ${k==='glory'?'荣耀':'墨尘'}`).join(' · '):'待成词'}</b></div><p class="compose-status ${!quote.ok||quote.unavailable||missing.length?'has-error':''}" role="status">${esc(quote.alreadyOwned?'此词已在你的字谱中，可以直接与你同行。':quote.unavailable?quote.unavailable:missing.length?'尚未收藏：'+missing.join('、')+'。可从寻灵或途中相逢获得。':!quote.ok?quote.error:quote.missing?.length?quote.missing.join('，'):'组成字会保留，属性由各字综合并获得少量凝聚加成。')}</p><div class="compose-actions"><button class="eco-button" data-compose-confirm ${!quote.ok||!quote.affordable||quote.alreadyOwned?'disabled':''}>${quote.alreadyOwned?'已在字谱':'组字成词'}</button>${quote.alreadyOwned?`<button class="eco-button secondary" data-walk-unit="${esc(word?.glyph||text)}">以此词行走 →</button>`:''}</div>`;
}
export function composeMarkup(api,{text='山水',search=''}={}) {
  const owned=new Set(api.state.collection.filter(c=>Array.from(c.glyph).length===1).map(c=>c.glyph));
  const ideas=WORDS.filter(w=>Array.from(w.glyph).every(g=>owned.has(g))).slice(0,8);
  return `<div class="compose-intro"><span class="eco-eyebrow">字与字之间，也能生出一段山河</span><h3>把字，写成一个同行者。</h3><p>选取已收藏的单字，排成 2～6 字词。一次组词，获得一个完整的行走与战斗单位。</p></div><div class="compose-layout"><section class="compose-desk"><label class="compose-input-label" for="compose-text">写下你的词<span>2～6 字</span></label><div class="compose-input-row"><input id="compose-text" data-compose-text value="${esc(text)}" maxlength="12" placeholder="例如：山水、孙悟空、春风化雨" aria-label="要组成的词" autocomplete="off"><button class="eco-link" data-compose-clear>清空</button></div><p class="compose-tip">可以直接输入，也可以点选下方的字；点击词中的字可移除。</p>${ideas.length?`<div class="compose-ideas"><span>随手一词</span>${ideas.map(w=>`<button data-compose-idea="${esc(w.glyph)}">${esc(w.glyph)}</button>`).join('')}</div>`:''}<div class="compose-picker-head"><h4>从已有的字里挑选</h4><input data-compose-search value="${esc(search)}" placeholder="找一个字…" aria-label="搜索组词用字" type="search"></div><div id="compose-picker">${composePicker(api,search)}</div><p class="compose-footnote">同一个字可以在词中再次出现。组好的词会收入同行字谱，可作为行者或护卫。</p></section><aside id="compose-preview" class="compose-preview">${composePreview(api,text)}</aside></div>`;
}
