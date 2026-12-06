/** A word has one footpoint, one body and one shared gait. */
export const isUnitText = text => typeof text === 'string' && /^[\p{Script=Han}]{1,6}$/u.test(text);
export function wordLayout(text, baseSize=60) {
  const chars=Array.from(isUnitText(text)?text:'字'), count=chars.length;
  const fontSize=count===1?baseSize:Math.round(baseSize*(count===2?.78:count===3?.65:.59));
  const rows=count<=3?[chars]:[chars.slice(0,Math.ceil(count/2)),chars.slice(Math.ceil(count/2))];
  const advance=fontSize*.98, rowStep=fontSize*.94;
  const cells=rows.flatMap((row,index)=>row.map((glyph,column)=>({glyph,x:(column-(row.length-1)/2)*advance,y:-8-(rows.length-1-index)*rowStep})));
  const width=Math.max(...rows.map(row=>row.length))*advance,height=fontSize+(rows.length-1)*rowStep;
  return {count,fontSize,width,height,cells,rows:rows.length,halfWidth:Math.max(26,width/2+9),top:-height-10,bottom:17};
}
export function unitHitTest(unit, point) {
  const base=unit.kind==='hero'?60:unit.kind==='boss'?64:unit.kind==='ally'?42:47,shape=wordLayout(unit.glyph,base);
  return Math.abs(unit.x-point.x)<shape.halfWidth&&point.y>unit.y+shape.top&&point.y<unit.y+shape.bottom;
}
