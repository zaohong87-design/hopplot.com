import {wordLayout,isUnitText} from './word-shape.js';

/** The same grouped silhouette used by the world, rendered as inline vector type. */
export function unitArt(text,{live=false}={}) {
  const glyph=isUnitText(text)?text:'字',shape=wordLayout(glyph,56);
  const width=Math.max(66,shape.width+20),height=shape.height+30;
  const letters=shape.cells.map(c=>`<text x="${c.x}" y="${c.y}">${c.glyph}</text>`).join('');
  return `<span class="unit-art${live?' is-live':''}" data-unit-length="${shape.count}" aria-hidden="true"><svg viewBox="${-width/2} ${-height+12} ${width} ${height}" xmlns="http://www.w3.org/2000/svg"><ellipse class="unit-art-shadow" cx="1" cy="5" rx="${Math.min(shape.width*.48+6,55)}" ry="4" fill="#365344" opacity=".15"/><g class="unit-art-body" font-family="Shanhe Serif,serif" font-size="${shape.fontSize}" text-anchor="middle" font-weight="700"><g fill="#899b7b" transform="translate(3 4)">${letters}</g><g fill="#bdc6a4" transform="translate(1.6 2)">${letters}</g><g fill="currentColor" stroke="#f7f1de" stroke-width=".7" paint-order="stroke fill">${letters}</g></g></svg></span>`;
}
