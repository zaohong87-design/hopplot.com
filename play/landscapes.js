/**
 * 字海逃亡 · 山河行 — authored vector landscapes.
 * Visual vocabulary: layered blue-green mountains, mist, curved eaves and
 * ground-anchored scenery, inspired by the owner's Yijing maps / SVG library.
 * New artwork; no remote assets, generated bitmaps or private runtime data.
 */
import {EXTRA_SCENES} from './world-catalog.js';
import {makeExpandedScene,expandedThumbnail} from './scene-expansion.js';
const CLASSIC_SCENES = [
  {id:'qinglan',name:'青岚渡',subtitle:'一水入青山 · 半日有清闲',tag:'烟柳水乡',color:'#548c7b',description:'沿柳岸与画桥缓缓行走，在渡口茶亭收集第一枚山河印。'},
  {id:'bamboo',name:'竹隐深处',subtitle:'竹深留客处 · 泉响无人时',tag:'翠竹幽谷',color:'#57806a',description:'穿过高低竹影与苔石，循着瀑声寻找藏在林间的旧字。'},
  {id:'redcliff',name:'赤霞古关',subtitle:'长风吹古道 · 枫火照层城',tag:'丹崖边关',color:'#ae7755',description:'赭红山岩围出宽阔古道，枫林和烽楼守着远行者的故事。'},
  {id:'snow',name:'寒山雪霁',subtitle:'雪霁千峰静 · 梅开一径香',tag:'松雪山寺',color:'#7c9ca7',description:'雪松、冰河与白石古寺之间，留有可循的暖色山路。'},
  {id:'star',name:'星河云庭',subtitle:'踏云寻旧梦 · 摘字入星河',tag:'天上仙境',color:'#809bad',description:'行走在星光托起的云庭，越过玉桥，走近悬岛与观星台。'},
  {id:'lotus',name:'莲灯忘川',subtitle:'一灯随水远 · 万字待归人',tag:'幽潭莲境',color:'#8b80a3',description:'紫青水岸亮起一盏盏莲灯，残碑与老树保存着温柔的旧名。'}
];
export const SCENES = Object.freeze([...CLASSIC_SCENES.map(s=>({...s,category:'classic'})),...EXTRA_SCENES]);
const PALETTES = {
  qinglan:{paper:'#edf0de',land:'#e2e7d1',wash:'#bacdb0',path:'#f2ead5',edge:'#c9cbb1',water:'#82b8ad',deep:'#508e88',shore:'#c2d7bc',leaf:'#396d58',light:'#769d76',ink:'#345c50',wood:'#786b4f',roof:'#3c6c60',wall:'#eee5cf',gold:'#b99c65',flower:'#e8c4a5',sky:'#e1ecdd'},
  bamboo:{paper:'#e4eadb',land:'#d4dfc7',wash:'#a1b69b',path:'#ece6cd',edge:'#b9c4a8',water:'#7ba99b',deep:'#46776e',shore:'#b6ccb2',leaf:'#315d45',light:'#6b8f5c',ink:'#335548',wood:'#746950',roof:'#486759',wall:'#e7dfc6',gold:'#a99865',flower:'#d7dfac',sky:'#d4e3d3'},
  redcliff:{paper:'#eee2cb',land:'#e5d6b8',wash:'#cfb593',path:'#f2e3c7',edge:'#ccb293',water:'#91b9ad',deep:'#5e8b84',shore:'#c6c8a4',leaf:'#995e42',light:'#cc8f57',ink:'#7b5a42',wood:'#836344',roof:'#675f4c',wall:'#e2cdb0',gold:'#b88b4d',flower:'#dca35e',sky:'#efdfc7'},
  snow:{paper:'#e9eff0',land:'#dce6e6',wash:'#b9ccd2',path:'#eee9db',edge:'#c5d0d0',water:'#9dbfc9',deep:'#7195a5',shore:'#e5eeee',leaf:'#54777d',light:'#83a0a2',ink:'#57737c',wood:'#8b7b69',roof:'#65858c',wall:'#f7f3e8',gold:'#b29d7a',flower:'#c98e92',sky:'#edf3ef'},
  star:{paper:'#dce5e4',land:'#cbd9d4',wash:'#a5c0be',path:'#f0ead7',edge:'#adbfbb',water:'#7d9fae',deep:'#536e86',shore:'#c6dad5',leaf:'#507b79',light:'#84aaa0',ink:'#42677b',wood:'#7e8d8c',roof:'#526f86',wall:'#e7ece3',gold:'#c6b988',flower:'#d6d3b5',sky:'#dbe6e7'},
  lotus:{paper:'#e6e2e9',land:'#d6d7de',wash:'#b7becb',path:'#eee6d7',edge:'#bfc1cb',water:'#8d9bae',deep:'#5c6b87',shore:'#c4cccd',leaf:'#556f76',light:'#8b9b9a',ink:'#5c627a',wood:'#827682',roof:'#666b84',wall:'#e7e2db',gold:'#c8b18a',flower:'#d9a6c0',sky:'#e6e0e8'}
};
const W = 2400, H = 1600;
const fmt = n => Math.round(n * 100) / 100;
const pathFrom = pts => pts.map((p,i)=>(i?'L':'M')+fmt(p[0])+' '+fmt(p[1])).join(' ')+' Z';
const svg = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const ellipse = (x,y,rx,ry,fill,opacity=1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" opacity="${opacity}"/>`;
const line = (x1,y1,x2,y2,stroke,width=2,opacity=1) => `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round"/>`;
const rnd = seed => {let a=seed;return()=>{a=(a*1664525+1013904223)>>>0;return a/4294967296;};};
function inPoly(x,y,poly) {let v=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])v=!v;}return v;}
function riverX(y) {return 1280+105*Math.sin((y-110)/290)+32*Math.cos(y/130);}
function riverHalf(y) {return 98+24*Math.sin(y/255);}
function riverPolygon(extra=0) {const left=[],right=[];for(let y=-30;y<=H+30;y+=20){left.push([riverX(y)-riverHalf(y)-extra,y]);right.push([riverX(y)+riverHalf(y)+extra,y]);}return left.concat(right.reverse());}
const bridgeRows = [400,850,1320];

function rock(p,variant=0) {
  const b=variant===1?'#ab8265':variant===2?'#a1b5bd':p.ink;
  return svg(130,100,ellipse(65,86,60,10,p.ink,.11)+`<path d="M10 79 L22 39 L49 20 L87 24 L117 58 L122 83 L82 92 L30 89Z" fill="${b}" opacity=".76"/><path d="M22 39 L49 20 L87 24 L70 44 L48 53Z" fill="${p.wall}" opacity=".4"/><path d="M70 44 L87 24 L117 58 L108 80 L78 84Z" fill="${p.ink}" opacity=".18"/><path d="M33 72 L48 53 L70 44 M48 53 L57 79 M78 84 L99 73" fill="none" stroke="${p.wall}" stroke-width="1.2" opacity=".36"/>`+(variant===2?`<path d="M22 39 L49 20 L87 24 L100 39 L78 36 L61 43 L49 35 L34 48Z" fill="#f5f6ed"/>`:''));
}
function pine(p,snow=false) {
  const snowcap=snow?`<path d="M38 87 Q68 87 93 52 Q112 85 139 87 Q113 97 95 88 Q69 102 38 87Z M21 132 Q61 128 94 95 Q120 125 161 132 Q135 144 113 134 Q66 151 21 132Z M8 185 Q54 177 94 143 Q127 178 181 184 Q160 199 132 185 Q74 207 8 185Z" fill="#f1f4ea"/>`:'';
  return svg(190,255,ellipse(96,241,64,12,p.ink,.1)+`<path d="M87 239 L91 96 L101 73 L101 239Z" fill="${p.wood}"/><path d="M93 208 L52 179 M96 171 L140 138 M93 139 L61 116" stroke="${p.wood}" stroke-width="6" fill="none"/><path d="M6 185 Q53 170 78 138 Q29 149 23 134 Q59 118 82 92 Q45 105 38 87 Q77 66 96 14 Q113 65 147 85 Q142 99 110 94 Q136 118 164 132 Q160 145 120 141 Q146 170 183 185 Q164 210 110 195 L98 204 L83 197 Q42 213 6 185Z" fill="${p.leaf}"/><path d="M96 18 Q85 69 59 85 L101 79 Q102 40 96 18 M28 134 Q64 121 95 91 L95 124 Q69 140 28 134 M11 184 Q63 172 95 139 L95 178 Q50 193 11 184Z" fill="${p.light}" opacity=".76"/>${snowcap}<path d="M38 183 Q68 177 82 166 M57 130 L80 118" fill="none" stroke="${p.wall}" stroke-width="2" opacity=".28"/>`);
}
function broadleaf(p,flower=false) {
  const foliage=flower?p.flower:p.leaf,hi=flower?'#f2d7c5':p.light;
  return svg(220,245,ellipse(110,232,76,13,p.ink,.1)+`<path d="M100 231 Q107 167 96 127 L76 86 L87 84 L112 134 L136 91 L145 94 L121 153 L117 233Z" fill="${p.wood}"/><path d="M110 174 L56 128 M116 166 L168 122" fill="none" stroke="${p.wood}" stroke-width="7"/><path d="M19 118 C-2 88 24 58 53 64 C39 30 86 15 110 40 C136 6 178 33 172 61 C211 50 230 93 202 114 C212 137 178 153 152 138 C128 164 84 155 76 136 C51 153 23 143 19 118Z" fill="${foliage}"/><path d="M23 93 C21 68 46 58 61 75 C47 42 88 29 107 51 C134 28 156 33 164 57 C138 43 132 77 109 75 C84 64 61 105 23 93Z" fill="${hi}" opacity=".62"/><path d="M59 116 Q80 104 94 111 M140 126 Q162 114 187 119" stroke="${hi}" stroke-width="3" opacity=".5" fill="none"/>`+(flower?Array.from({length:20},(_,i)=>{const x=36+(i*47)%153,y=52+(i*31)%75;return ellipse(x,y,3+(i%3),2,'#fae8d6',.7);}).join(''):''));
}
function willow(p) {
  let branches='';for(let i=0;i<13;i++){const x=22+i*15,y=64+Math.abs(6-i)*4;branches+=`<path d="M112 66 Q${x} ${y-13} ${x-5} ${164+(i%4)*9}" stroke="${i%2?p.light:p.leaf}" stroke-width="${4-(i%2)}" fill="none" opacity=".85"/>`;for(let j=0;j<5;j++)branches+=`<path d="M${x-5+j%2*4} ${100+j*13} l${i%2?-10:10} 9" stroke="${p.light}" stroke-width="3" stroke-linecap="round"/>`;}
  return svg(230,260,ellipse(116,247,72,12,p.ink,.1)+`<path d="M107 247 Q126 172 104 100 Q91 79 66 69 L72 61 Q106 73 116 96 Q134 69 171 61 L174 68 Q129 88 128 129 L121 248Z" fill="${p.wood}"/><path d="M16 81 Q39 35 89 41 Q112 19 147 45 Q191 38 215 83 Q168 69 130 80 Q76 66 16 81Z" fill="${p.leaf}"/><path d="M27 75 Q60 45 97 48 Q124 31 145 51 Q184 46 203 75 Q150 59 111 73Z" fill="${p.light}" opacity=".8"/>${branches}`);
}
function bamboo(p) {
  let art=ellipse(92,235,73,11,p.ink,.09);
  const stems=[[50,25,5],[82,8,7],[116,33,6],[145,64,4],[28,79,4]];
  for(const [x,t,w]of stems){art+=`<path d="M${x} 235 Q${x-4} 119 ${x-12} ${t}" stroke="${p.leaf}" stroke-width="${w}" fill="none"/>`;for(let y=t+28;y<221;y+=33)art+=line(x-10,y,x-2,y,p.light,2);for(let j=0;j<4;j++){const y=t+24+j*35;const side=j%2?1:-1;art+=`<g transform="translate(${x-6},${y}) scale(${side},1)"><path d="M0 0 Q22 -21 56 -27 M0 0 Q28 8 64 1" stroke="${p.leaf}" stroke-width="1.4" fill="none"/><path d="M16 -14 Q18 -36 35 -39 Q34 -20 16 -14 M30 -21 Q40 -44 57 -43 Q53 -26 30 -21 M32 3 Q41 -13 61 -13 Q54 3 32 3 M45 3 Q59 9 71 23 Q49 23 45 3Z" fill="${j%2?p.light:p.leaf}"/></g>`;}}
  return svg(190,250,art);
}
function maple(p) {return broadleaf({...p,leaf:'#aa6147',light:'#d3955b'},false);}
function blossom(p) {return broadleaf({...p,flower:p.flower,wood:p.ink},true);}
function lantern(p,lotus=false) {
  if(lotus)return svg(100,125,ellipse(50,116,35,6,p.ink,.12)+`<path d="M37 104 L39 72 L61 72 L63 104Z" fill="${p.ink}"/><ellipse cx="50" cy="68" rx="36" ry="9" fill="${p.gold}"/><path d="M50 67 Q15 66 15 34 Q36 32 50 57 Q64 32 85 34 Q84 66 50 67Z" fill="${p.flower}"/><path d="M50 65 Q27 38 50 12 Q73 39 50 65Z" fill="#eee1c5"/><ellipse cx="50" cy="47" rx="8" ry="16" fill="#fff3bc"/><path d="M30 109 H70 L76 116 H24Z" fill="${p.ink}"/>`);
  return svg(100,160,ellipse(50,153,28,5,p.ink,.1)+`<path d="M46 153 L46 25 L77 25" stroke="${p.wood}" stroke-width="6" fill="none"/><path d="M29 9 Q52 19 82 15" stroke="${p.ink}" stroke-width="5" fill="none"/><path d="M64 25 V40" stroke="${p.gold}" stroke-width="2"/><path d="M49 43 Q64 35 79 43 L82 72 Q64 86 46 72Z" fill="${p.flower}"/><path d="M52 45 L52 72 M64 41 V77 M76 45 V72" stroke="#fff0ce" opacity=".65" fill="none"/><path d="M46 43 H81 M46 75 H80" stroke="${p.gold}" stroke-width="4"/><path d="M64 79 V98" stroke="${p.gold}" stroke-width="2"/>`);
}
function pavilion(p,large=false) {
  const w=large?300:240,h=large?270:215,s=large?1.25:1;
  const b=ellipse(120,202,110,12,p.ink,.13)+`<path d="M26 184 L117 168 L214 183 L216 197 L121 212 L24 199Z" fill="${p.ink}" opacity=".6"/><path d="M26 184 L119 170 L214 183 L120 199Z" fill="${p.wall}"/><path d="M48 174 V86 M192 173 V86 M94 184 V99 M146 184 V99" stroke="${p.wood}" stroke-width="7"/><path d="M44 159 L92 169 M147 169 L195 158 M93 172 H146" fill="none" stroke="${p.wood}" stroke-width="5"/><path d="M56 163 V177 M72 166 V180 M162 165 V181 M178 162 V178 M110 172 V186 M130 172 V187" stroke="${p.wood}" stroke-width="3"/><path d="M12 91 Q74 81 119 25 Q167 81 229 91 L203 107 Q122 89 38 109Z" fill="${p.roof}"/><path d="M12 91 Q72 80 119 25 Q167 80 229 91" fill="none" stroke="${p.wall}" stroke-width="3" opacity=".6"/><path d="M40 96 Q83 79 119 25 L119 89Z" fill="${p.light}" opacity=".4"/><path d="M38 110 Q124 90 204 107" stroke="${p.ink}" stroke-width="4" fill="none"/><path d="M120 14 V27" stroke="${p.gold}" stroke-width="5"/><circle cx="120" cy="12" r="5" fill="${p.gold}"/><path d="M120 97 V119" stroke="${p.gold}" stroke-width="2"/><path d="M111 118 Q120 112 129 118 L129 137 Q120 143 111 137Z" fill="${p.flower}"/><path d="M109 119 H131 M110 138 H130" stroke="${p.gold}" stroke-width="3"/><path d="M97 192 L146 190 L152 199 L96 202Z" fill="${p.wall}"/>`;
  return svg(w,h,`<g transform="scale(${s})">${b}</g>`);
}
function teahouse(p) {
  return svg(280,255,ellipse(138,241,126,13,p.ink,.12)+`<path d="M31 137 L168 115 L239 143 L238 222 L169 246 L32 223Z" fill="${p.wall}"/><path d="M168 115 L239 143 L238 222 L169 246Z" fill="${p.edge}"/><path d="M38 141 L38 224 M163 121 L163 241 M235 145 L235 221" stroke="${p.wood}" stroke-width="6"/><path d="M70 158 L115 151 L115 229 L70 231Z" fill="${p.ink}"/><path d="M78 163 L107 158 L107 221 L78 225Z" fill="${p.roof}" opacity=".55"/><path d="M130 158 L154 154 V187 L130 190Z" fill="${p.roof}"/><path d="M137 155 V190 M146 153 V188 M130 166 L154 163 M130 177 L154 174" stroke="${p.wall}" stroke-width="2"/><path d="M184 156 L219 169 V197 L184 184Z" fill="${p.roof}"/><path d="M195 161 V188 M207 165 V193 M184 169 L219 182" stroke="${p.wall}" stroke-width="2"/><path d="M13 133 L86 66 Q146 72 179 44 Q219 89 264 129 L237 145 L164 123 L32 147Z" fill="${p.roof}"/><path d="M13 133 L86 66 Q147 72 179 44 L164 123 L32 147Z" fill="${p.light}" opacity=".35"/><path d="M13 133 L86 66 Q146 72 179 44 Q219 89 264 129" stroke="${p.wall}" stroke-width="3" opacity=".5" fill="none"/><path d="M32 148 L164 125 L238 146" stroke="${p.ink}" stroke-width="5" fill="none"/><path d="M51 132 L98 77 M80 128 L122 74 M111 122 L146 65 M189 65 L207 130 M203 81 L226 136" stroke="${p.wall}" opacity=".15" stroke-width="2" fill="none"/><path d="M33 215 L163 234 L237 216 L237 226 L169 250 L31 232Z" fill="${p.wood}" opacity=".6"/><path d="M14 171 V215 L44 220 V174Z" fill="${p.gold}"/><text x="28" y="204" text-anchor="middle" font-size="23" font-family="serif" fill="${p.wall}">茶</text><path d="M29 149 V173" stroke="${p.wood}" stroke-width="3"/>`);
}
function gate(p,ruin=false) {
  return svg(290,245,ellipse(146,228,128,13,p.ink,.12)+`<path d="M37 219 V74 L65 68 V220Z M223 218 V73 L251 80 V222Z" fill="${p.wall}"/><path d="M56 72 H66 V221 H56 M241 78 H252 V223 H241" fill="${p.edge}"/><path d="M23 223 H80 V236 H23 M207 222 H266 V237 H207" fill="${p.ink}" opacity=".7"/><path d="M53 86 H237 V111 H53Z" fill="${p.wood}"/><path d="M113 95 H177 V132 H113Z" fill="${p.roof}"/><path d="M120 102 H169 V125 H120Z" fill="none" stroke="${p.gold}" stroke-width="1.5"/><path d="M13 77 Q86 69 145 21 Q205 69 277 77 L256 93 Q145 79 34 93Z" fill="${p.roof}"/><path d="M13 77 Q86 68 145 21 Q205 68 277 77" stroke="${p.wall}" fill="none" stroke-width="3" opacity=".55"/><path d="M43 80 Q99 57 145 21 L146 78Z" fill="${p.light}" opacity=".35"/><path d="M144 11 V23" stroke="${p.gold}" stroke-width="4"/><circle cx="144" cy="9" r="4" fill="${p.gold}"/>`+(ruin?`<path d="M45 138 L58 156 L48 173 M238 114 L225 139 L242 160" stroke="${p.ink}" stroke-width="2" fill="none" opacity=".4"/>`:''));
}
function tower(p,star=false) {
  let b=ellipse(110,313,94,12,p.ink,.12)+`<path d="M53 280 L105 266 L170 282 L168 308 L110 325 L51 308Z" fill="${p.ink}" opacity=".55"/>`;
  for(let j=0;j<3;j++){const y=270-j*78,w=155-j*28,x=110-w/2;b+=`<path d="M${x+18} ${y} V${y-58} L${110} ${y-67} L${x+w-18} ${y-57} V${y}Z" fill="${p.wall}"/><path d="M${x+25} ${y-49} V${y-4} M${x+w-25} ${y-49} V${y-4} M105 ${y-53} V${y-1}" stroke="${p.wood}" stroke-width="4"/><path d="M${x-20} ${y-56} Q${x+30} ${y-61} 110 ${y-101} Q${x+w-30} ${y-61} ${x+w+20} ${y-56} L${x+w+5} ${y-45} Q110 ${y-57} ${x-5} ${y-45}Z" fill="${p.roof}"/><path d="M${x-20} ${y-56} Q${x+30} ${y-61} 110 ${y-101} Q${x+w-30} ${y-61} ${x+w+20} ${y-56}" fill="none" stroke="${p.gold}" stroke-width="2" opacity=".7"/>`;}
  b+=`<path d="M110 20 V5" stroke="${p.gold}" stroke-width="3"/><circle cx="110" cy="5" r="4" fill="${p.gold}"/>`;
  if(star)b+=`<circle cx="110" cy="130" r="52" fill="none" stroke="${p.gold}" stroke-width="1.4" opacity=".45"/>`;
  return svg(220,335,b);
}
function monument(p,kind='stone') {
  if(kind==='star')return svg(230,230,ellipse(115,213,95,12,p.ink,.1)+`<path d="M40 186 L115 172 L190 186 L191 205 L115 222 L38 205Z" fill="${p.ink}"/><path d="M39 185 L115 169 L191 185 L115 203Z" fill="${p.wall}"/><path d="M94 183 L107 114 L124 114 L138 183Z" fill="${p.gold}"/><ellipse cx="116" cy="92" rx="73" ry="31" fill="none" stroke="${p.gold}" stroke-width="5" transform="rotate(-26 116 92)"/><ellipse cx="116" cy="92" rx="31" ry="73" fill="none" stroke="${p.gold}" stroke-width="4" transform="rotate(-26 116 92)"/><circle cx="116" cy="92" r="59" fill="none" stroke="${p.gold}" stroke-width="3"/><circle cx="116" cy="92" r="15" fill="${p.wall}"/><path d="M116 20 V9 M188 92 H202 M116 165 V176 M42 92 H30" stroke="${p.gold}" stroke-width="3"/>`);
  if(kind==='lotus')return svg(200,170,ellipse(100,154,83,11,p.ink,.1)+`<path d="M50 137 Q100 115 150 137 L156 150 Q100 173 44 150Z" fill="${p.ink}"/><ellipse cx="100" cy="126" rx="55" ry="15" fill="${p.gold}"/>`+[-65,-35,0,35,65].map(a=>`<path transform="rotate(${a} 100 114)" d="M100 120 Q60 70 100 14 Q140 70 100 120Z" fill="${p.flower}" stroke="${p.wall}" stroke-width="2"/>`).join('')+ellipse(100,112,19,7,'#f4e4b2'));
  return svg(140,175,ellipse(70,163,57,9,p.ink,.11)+`<path d="M34 146 L38 32 L65 15 L101 27 L108 144Z" fill="${p.ink}" opacity=".7"/><path d="M38 32 L65 15 L101 27 L83 40 L44 51Z" fill="${p.wall}" opacity=".4"/><path d="M57 58 H83 M54 80 H88 M57 102 H83" stroke="${p.gold}" stroke-width="3" opacity=".8"/><path d="M21 145 L112 144 L121 165 H17Z" fill="${p.ink}" opacity=".8"/>`);
}
function mountain(p,kind='jade') {
  const warm=kind==='red',snow=kind==='snow',floating=kind==='floating';
  const dark=warm?'#a77154':p.ink,mid=warm?'#bc8e67':p.leaf,light=warm?'#d4b18b':p.light;
  if(floating) {
    const towerSvg=tower(p,true),pineSvg=pine(p);
    return svg(480,465,`<path d="M34 247 L89 321 L142 353 L207 443 L252 400 L301 418 L347 343 L412 319 L447 248Z" fill="${p.ink}"/><path d="M137 260 L207 443 L228 274Z" fill="${p.roof}"/><path d="M252 400 L301 418 L347 281 L283 275Z" fill="${p.light}" opacity=".52"/><path d="M370 260 Q347 330 361 405 L376 406 Q364 327 385 256Z" fill="${p.water}"/><path d="M377 263 Q357 334 368 404" stroke="${p.wall}" stroke-width="4" opacity=".65" fill="none"/><ellipse cx="240" cy="248" rx="207" ry="42" fill="${p.light}"/><ellipse cx="233" cy="237" rx="184" ry="29" fill="${p.land}"/><path d="M108 256 Q240 212 368 252" stroke="${p.path}" stroke-width="18" fill="none"/><svg x="161" y="4" width="157" height="239" viewBox="0 0 220 335">${towerSvg.slice(towerSvg.indexOf('>')+1,towerSvg.lastIndexOf('</svg>'))}</svg><svg x="64" y="103" width="91" height="124" viewBox="0 0 190 255">${pineSvg.slice(pineSvg.indexOf('>')+1,pineSvg.lastIndexOf('</svg>'))}</svg><svg x="330" y="131" width="80" height="108" viewBox="0 0 190 255">${pineSvg.slice(pineSvg.indexOf('>')+1,pineSvg.lastIndexOf('</svg>'))}</svg><path d="M80 318 Q175 345 246 326 M260 372 Q365 391 431 360" stroke="${p.wall}" stroke-width="15" opacity=".3" fill="none"/>`);
  }

  const bottom=floating?`<path d="M48 265 L119 347 L186 395 L241 455 L284 381 L343 353 L409 275Z" fill="${dark}"/><path d="M165 284 L241 455 L238 302Z" fill="${mid}"/><path d="M260 296 L284 381 L333 307Z" fill="${mid}" opacity=".7"/>`:'';
  return svg(480,floating?465:340,ellipse(236,floating?315:319,218,18,p.ink,.07)+bottom+`<path d="M15 288 L61 227 L89 126 L125 75 L164 156 L191 109 L224 28 L264 76 L300 159 L324 128 L354 89 L389 165 L413 242 L461 292 L367 322 L241 314 L108 325Z" fill="${mid}"/><path d="M15 288 L89 126 L125 75 L116 203 L83 264 L146 299Z" fill="${dark}" opacity=".8"/><path d="M146 299 L191 109 L224 28 L214 173 L238 243 L266 307Z" fill="${dark}"/><path d="M224 28 L264 76 L300 159 L272 139 L256 149 L239 80Z" fill="${light}"/><path d="M300 303 L324 128 L354 89 L353 218 L384 291Z" fill="${dark}" opacity=".75"/><path d="M87 225 L106 198 L109 147 M182 251 L195 202 L194 165 M240 142 L260 170 L271 221 M342 222 L330 254 M375 229 L394 258" stroke="${p.wall}" stroke-width="2" opacity=".22" fill="none"/><path d="M44 298 Q162 273 225 298 Q329 270 439 300 L375 320 L250 315 L109 325Z" fill="${light}" opacity=".7"/>`+(snow?`<path d="M89 126 L125 75 L151 131 L130 122 L115 141 L109 118Z M191 109 L224 28 L264 76 L283 123 L251 105 L240 116 L219 87 L205 116Z M324 128 L354 89 L377 141 L352 132 L341 149Z" fill="#f3f5ea"/>`:''));
}
function waterfall(p) {
  return svg(330,360,ellipse(165,338,145,17,p.deep,.16)+`<path d="M20 288 L33 84 L85 47 L142 73 L193 25 L286 60 L310 289 L257 330 L82 324Z" fill="${p.ink}"/><path d="M33 84 L85 47 L142 73 L110 137 L51 141Z M193 25 L286 60 L293 119 L229 89Z" fill="${p.light}"/><path d="M105 82 Q142 92 181 77 Q174 190 197 317 L128 330 Q100 219 105 82Z" fill="${p.water}"/><path d="M116 89 Q131 197 143 322 M140 87 Q137 203 160 324 M161 84 Q151 209 181 318" stroke="#edf4e5" stroke-width="9" opacity=".75" fill="none"/><path d="M44 145 L91 134 L84 255 M239 110 L211 137 L231 278 M58 267 L76 285 M265 242 L284 279" fill="none" stroke="${p.light}" stroke-width="3" opacity=".7"/><ellipse cx="164" cy="331" rx="109" ry="17" fill="${p.water}"/><ellipse cx="160" cy="327" rx="67" ry="12" fill="#edf4e5" opacity=".75"/><path d="M70 330 Q164 354 262 326" stroke="#edf4e5" stroke-width="2" fill="none" opacity=".7"/>`);
}
function shrine(p) {return svg(185,180,ellipse(94,167,76,10,p.ink,.1)+`<path d="M35 142 L94 133 L153 143 L156 161 L94 176 L32 161Z" fill="${p.ink}" opacity=".55"/><path d="M48 139 V71 L96 57 L142 71 V140 L96 153Z" fill="${p.wall}"/><path d="M75 148 V92 Q96 66 117 92 V148Z" fill="${p.roof}"/><path d="M17 75 Q63 62 95 21 Q127 62 173 75 L150 88 Q95 72 38 88Z" fill="${p.roof}"/><path d="M17 75 Q63 62 95 21 Q127 62 173 75" stroke="${p.gold}" stroke-width="2" fill="none"/><circle cx="96" cy="113" r="15" fill="${p.gold}" opacity=".7"/><path d="M89 113 H103 M96 106 V120" stroke="${p.wall}" stroke-width="2"/>`);}
function boat(p) {return svg(160,80,ellipse(80,69,71,8,p.deep,.12)+`<path d="M7 47 Q81 68 153 32 Q139 72 70 73 Q29 70 7 47Z" fill="${p.wood}"/><path d="M12 46 Q84 22 148 33 Q81 61 12 46Z" fill="${p.wall}"/><path d="M45 40 Q59 8 96 16 L119 42Z" fill="${p.roof}"/><path d="M45 40 Q59 8 96 16" stroke="${p.wall}" stroke-width="2" fill="none"/><path d="M24 23 L140 70" stroke="${p.wood}" stroke-width="3"/>`);}
function reeds(p) {return svg(125,85,ellipse(63,78,55,5,p.ink,.07)+Array.from({length:9},(_,i)=>{const x=18+i*10;const h=30+(i*13)%44;return`<path d="M${x} 78 Q${x+5} ${75-h/2} ${x-5} ${78-h}" stroke="${p.light}" stroke-width="2" fill="none"/><path d="M${x} 75 Q${x+18} ${63-h/2} ${x+23} ${63-h}" stroke="${p.leaf}" stroke-width="2" fill="none"/><path d="M${x-5} ${78-h} l-3 -10" stroke="${p.gold}" stroke-width="4" stroke-linecap="round"/>`;}).join(''));}
function lotusPatch(p) {let art='';for(let i=0;i<5;i++){const x=22+i*25,y=50+(i%2)*12;art+=ellipse(x,y,23,7,p.leaf,.7);if(i%2===0)art+=`<path d="M${x} ${y} Q${x-25} ${y-14} ${x-14} ${y-28} Q${x-1} ${y-22} ${x} ${y-5} Q${x+2} ${y-28} ${x+17} ${y-32} Q${x+23} ${y-12} ${x} ${y}Z" fill="${p.flower}"/><path d="M${x} ${y-1} Q${x-13} ${y-25} ${x} ${y-43} Q${x+13} ${y-25} ${x} ${y-1}Z" fill="${p.wall}"/>`; }return svg(150,85,art);}
function chest(p) {return svg(85,72,ellipse(44,64,36,6,p.ink,.12)+`<path d="M13 30 L49 22 L76 33 L76 59 L43 70 L12 59Z" fill="${p.wood}"/><path d="M13 30 Q22 10 49 16 Q68 16 76 33 L43 44Z" fill="${p.roof}"/><path d="M13 31 L43 43 L76 33 M43 43 V69" fill="none" stroke="${p.gold}" stroke-width="3"/><rect x="39" y="43" width="8" height="11" rx="1" fill="${p.gold}"/>`);}

function bridge(p,y) {
  const x=riverX(y),left=x-190,right=x+190;
  let s=`<path d="M${left} ${y+38} Q${x} ${y+9} ${right} ${y+38} L${right} ${y+58} Q${x} ${y+24} ${left} ${y+58}Z" fill="${p.ink}" opacity=".23"/><path d="M${left} ${y-38} Q${x} ${y-70} ${right} ${y-38} L${right} ${y+38} Q${x} ${y+8} ${left} ${y+38}Z" fill="${p.path}" stroke="${p.edge}" stroke-width="3"/>`;
  for(let i=1;i<15;i++){const xx=left+i*380/15;const curve=-28*(1-((xx-x)/190)**2);s+=line(fmt(xx),fmt(y-37+curve),fmt(xx),fmt(y+37+curve),p.edge,1.2,.62);}
  for(const sy of[-1,1]){s+=`<path d="M${left} ${y+sy*36-18} Q${x} ${y+sy*36-48} ${right} ${y+sy*36-18}" stroke="${p.wall}" stroke-width="6" fill="none"/>`;for(let i=0;i<=8;i++){const xx=left+i*47.5;const curve=-27*(1-((xx-x)/190)**2);s+=line(fmt(xx),fmt(y+sy*36+curve-22),fmt(xx),fmt(y+sy*36+curve+2),p.ink,4,.55);}}
  return s;
}
function background(id,p) {
  const r=rnd(721+SCENES.findIndex(x=>x.id===id)*137),river=riverPolygon(),bank=riverPolygon(25);let s='';
  s+=`<defs><linearGradient id="land" x2=".8" y2="1"><stop stop-color="${p.paper}"/><stop offset="1" stop-color="${p.land}"/></linearGradient><linearGradient id="water" x2="1" y2="1"><stop stop-color="${p.water}"/><stop offset="1" stop-color="${p.deep}"/></linearGradient><radialGradient id="wash"><stop stop-color="${p.wash}" stop-opacity=".5"/><stop offset="1" stop-color="${p.wash}" stop-opacity="0"/></radialGradient><linearGradient id="mist"><stop stop-color="${p.wall}" stop-opacity="0"/><stop offset=".5" stop-color="${p.wall}" stop-opacity=".68"/><stop offset="1" stop-color="${p.wall}" stop-opacity="0"/></linearGradient><pattern id="papergrain" width="67" height="53" patternUnits="userSpaceOnUse"><circle cx="13" cy="9" r=".6" fill="${p.ink}" opacity=".09"/><circle cx="43" cy="35" r=".5" fill="${p.ink}" opacity=".06"/></pattern><clipPath id="riverclip"><path d="${pathFrom(river)}"/></clipPath></defs><rect width="2400" height="1600" fill="url(#land)"/>`;
  for(const [x,y,rx,ry]of[[240,210,600,300],[900,430,350,290],[2020,300,510,250],[350,1390,510,310],[1840,1370,600,280],[2080,800,260,320]])s+=ellipse(x,y,rx,ry,'url(#wash)');
  // Broad quiet pathways are free of decorative grid lines.
  const roads=[`M70 850 Q370 792 600 850 Q860 915 1100 850 L1500 850 Q1770 790 2290 850`,`M600 850 Q720 640 865 400 Q1040 330 1140 400 L1500 400 Q1690 372 1810 520 Q1940 690 1820 850`,`M530 860 Q375 1060 630 1305 Q900 1390 1120 1320 L1500 1320 Q1740 1390 1900 1210 Q2040 1035 1910 850`];
  roads.forEach(d=>{s+=`<path d="${d}" fill="none" stroke="${p.edge}" stroke-width="96" opacity=".35" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${p.path}" stroke-width="84" opacity=".92" stroke-linecap="round"/>`;});
  s+=`<path d="${pathFrom(bank)}" fill="${p.shore}"/><path d="${pathFrom(river)}" fill="url(#water)"/><g clip-path="url(#riverclip)">`;
  for(let i=0;i<87;i++){const y=20+r()*1560,x=riverX(y)-riverHalf(y)+r()*riverHalf(y)*2,ww=10+r()*50;s+=`<path d="M${fmt(x)} ${fmt(y)} q${fmt(ww/2)} -3 ${fmt(ww)} 0" stroke="${p.wall}" stroke-width="${i%5===0?2:1}" opacity="${.17+r()*.3}" fill="none"/>`;}
  s+='</g>';
  const right=riverPolygon(-9);s+=`<path d="${pathFrom(right)}" fill="none" stroke="${p.wall}" stroke-width="2" opacity=".32"/>`;
  // A small off-route pool adds a quiet foreground focus, with exact collision.
  s+=ellipse(770,1155,221,113,p.shore)+ellipse(770,1155,203,97,p.water)+ellipse(755,1146,178,75,p.water,.7);
  for(let j=0;j<10;j++)s+=`<path d="M${605+j*25} ${1122+(j%4)*18} q25 -3 50 0" stroke="${p.wall}" opacity=".45" fill="none"/>`;
  bridgeRows.forEach(y=>{s+=bridge(p,y);});
  // Soft ground contours and tiny botanical strokes never encroach upon the path.
  for(let i=0;i<160;i++){const x=80+r()*2240,y=130+r()*1390;if(Math.abs(x-riverX(y))<180||Math.abs(y-850)<75)continue;const op=.1+r()*.13;if(id==='snow'){s+=ellipse(fmt(x),fmt(y),2+r()*3,1,p.wall,.8);}else{s+=`<path d="M${fmt(x)} ${fmt(y)} l-3 -6 m3 6 l4 -8" stroke="${p.light}" stroke-width="1.4" opacity="${op}" fill="none"/>`;}}
  s+=`<path d="M100 1410 Q330 1340 520 1426 M1655 1100 Q1760 1060 1860 1115 M130 370 Q380 296 622 373 M1900 230 Q2150 166 2330 244" stroke="${p.ink}" stroke-width="1.3" opacity=".12" fill="none"/>`;
  if(id==='star') {for(let i=0;i<36;i++){const x=100+r()*2200,y=50+r()*1500;s+=`<path d="M${fmt(x-4)} ${fmt(y)} h8 M${fmt(x)} ${fmt(y-4)} v8" stroke="${p.gold}" opacity=".5" stroke-width="1.4"/>`;}s+=`<path d="M180 210 L300 145 L460 220 L590 115 L750 160" stroke="${p.gold}" stroke-width="1.2" opacity=".6" fill="none"/>`;for(const[x,y]of[[180,210],[300,145],[460,220],[590,115],[750,160]])s+=ellipse(x,y,4,4,p.gold,.85);}
  if(id==='lotus') {for(let j=0;j<18;j++){const y=90+j*82,x=riverX(y)+Math.sin(j*2.3)*65;s+=ellipse(fmt(x),y,13,5,p.flower,.75)+`<path d="M${fmt(x)} ${y} q-14 -10 0 -20 q14 10 0 20" fill="#f0d9ab" opacity=".9"/>`;}}
  s+=`<rect width="2400" height="1600" fill="url(#papergrain)"/>`;
  // Mist is a translucent wash, not an obstructive foreground panel.
  for(const[x,y,rx]of[[420,190,520],[1940,205,490],[2000,1460,450]])s+=ellipse(x,y,rx,40,'url(#mist)',.65);
  return svg(W,H,s);
}

export function makeScene(id='qinglan') {
  const extra=EXTRA_SCENES.find(s=>s.id===id);if(extra)return makeExpandedScene(extra,artKit());
  const meta=SCENES.find(s=>s.id===id)||SCENES[0];id=meta.id;const p=PALETTES[id],props=[];
  let sequence=0;
  const add=(kind,x,y,scale=1,solidRadius=20)=>{
    const bank={pine:()=>pine(p),snowpine:()=>pine(p,true),willow:()=>willow(p),tree:()=>broadleaf(p),bamboo:()=>bamboo(p),maple:()=>maple(p),blossom:()=>blossom(p),rock:()=>rock(p),redrock:()=>rock(p,1),snowrock:()=>rock(p,2),pavilion:()=>pavilion(p),grandpavilion:()=>pavilion(p,true),teahouse:()=>teahouse(p),gate:()=>gate(p,id==='lotus'),tower:()=>tower(p,id==='star'),monument:()=>monument(p),star:()=>monument(p,'star'),lotus:()=>monument(p,'lotus'),mountain:()=>mountain(p),redmountain:()=>mountain(p,'red'),snowmountain:()=>mountain(p,'snow'),floating:()=>mountain(p,'floating'),waterfall:()=>waterfall(p),shrine:()=>shrine(p),boat:()=>boat(p),reeds:()=>reeds(p),lotuspatch:()=>lotusPatch(p),lantern:()=>lantern(p),lotuslamp:()=>lantern(p,true),chest:()=>chest(p)};
    const sizes={pine:[190,255],snowpine:[190,255],willow:[230,260],tree:[220,245],bamboo:[190,250],maple:[220,245],blossom:[220,245],rock:[130,100],redrock:[130,100],snowrock:[130,100],pavilion:[240,215],grandpavilion:[300,270],teahouse:[280,255],gate:[290,245],tower:[220,335],monument:[140,175],star:[230,230],lotus:[200,170],mountain:[480,340],redmountain:[480,340],snowmountain:[480,340],floating:[480,465],waterfall:[330,360],shrine:[185,180],boat:[160,80],reeds:[125,85],lotuspatch:[150,85],lantern:[100,160],lotuslamp:[100,125],chest:[85,72]};
    const [w,h]=sizes[kind];props.push({id:`${id}-${kind}-${sequence++}`,kind,x,y,width:w*scale,height:h*scale,svg:bank[kind](),solidRadius:solidRadius*scale});
  };
  // A welcoming settlement framed by asymmetric trees — first screen.
  add('teahouse',390,710,.9,53);add('pavilion',675,740,.86,42);add(id==='star'?'star':id==='lotus'?'lotus':'shrine',855,604,.8,33);
  add('gate',2215,755,.88,43);
  const treeType=id==='bamboo'?'bamboo':id==='redcliff'?'maple':id==='snow'?'snowpine':id==='lotus'?'blossom':id==='star'?'pine':'willow';
  const secondTree=id==='bamboo'?'tree':id==='snow'?'blossom':id==='redcliff'?'pine':id==='lotus'?'willow':'pine';
  // Clusters frame open meadows; positions are authored, never regenerated randomly.
  for(const[x,y,s]of[[170,590,.95],[240,665,.72],[270,500,.87],[475,535,.9],[605,590,.72],[1040,585,.92],[1090,665,.65],[200,1045,.9],[310,1100,.74],[390,1280,.85],[530,1410,.9],[1030,1280,.9],[1035,1440,.72],[1660,340,.9],[1820,420,.73],[2050,545,.83],[2180,570,.78],[1680,1020,.78],[1585,1120,.67],[1730,1430,.9],[1940,1410,.8],[2170,1245,.88],[2260,1100,.7]])add(treeType,x,y,s,18);
  for(const[x,y,s]of[[110,760,.67],[715,490,.7],[980,380,.73],[430,1450,.65],[210,1300,.6],[1910,360,.7],[2300,545,.8],[2280,1440,.8],[2000,1300,.75]])add(secondTree,x,y,s,18);
  const rockType=id==='redcliff'?'redrock':id==='snow'?'snowrock':'rock';
  for(const[x,y,s]of[[285,610,.7],[550,680,.55],[960,650,.7],[1140,1090,.6],[1050,1210,.55],[335,1370,.75],[1810,365,.7],[2035,610,.55],[1660,1180,.8],[2135,1350,.65],[2290,1250,.8],[1920,1090,.55]])add(rockType,x,y,s,21);
  // River banks, a moored boat and sparse pond flowers.
  if(id!=='snow')for(const y of[250,550,1090,1490]){const x=riverX(y);add('reeds',x-riverHalf(y)-32,y,.8,0);add('reeds',x+riverHalf(y)+33,y+30,.6,0);}
  add('boat',riverX(1035)+35,1035,.88,0);
  for(const[x,y,s]of[[640,1170,.65],[824,1115,.7],[890,1200,.5]])add('lotuspatch',x,y,s,0);
  for(const[x,y]of[[320,800],[695,820],[1090,850],[1510,850],[2110,815],[2235,835]])add(id==='lotus'?'lotuslamp':'lantern',x,y,.56,8);
  // Distinct landmarks make each theme a place, not simply a recoloured map.
  if(id==='qinglan') {add('mountain',735,340,1.05,82);add('mountain',1930,310,.95,75);add('tower',1900,675,.88,40);add('pavilion',1760,1240,.85,36);add('willow',535,1135,.82,18);add('willow',1020,1040,.84,18);}
  if(id==='bamboo') {add('waterfall',830,385,1.04,95);add('mountain',1970,335,.92,75);add('grandpavilion',1940,650,.88,45);add('gate',470,1335,.7,30);for(const[x,y,s]of[[70,1150,.75],[110,1240,.8],[960,470,.83],[1030,480,.7],[1810,1270,.9],[1875,1300,.72]])add('bamboo',x,y,s,16);}
  if(id==='redcliff') {add('redmountain',730,370,1.1,85);add('redmountain',1940,335,1.05,85);add('tower',1870,670,1.1,45);add('gate',1770,1285,.9,40);add('monument',390,1330,.85,25);add('redrock',1020,475,1.4,36);}
  if(id==='snow') {add('snowmountain',760,355,1.15,90);add('snowmountain',1970,350,1.03,85);add('tower',1850,640,.93,40);add('grandpavilion',1800,1260,.9,43);add('blossom',480,1180,.86,19);add('blossom',1050,590,.8,18);}
  if(id==='star') {add('floating',740,390,1.04,80);add('floating',1960,375,.95,75);add('star',1850,665,1.03,36);add('grandpavilion',1800,1270,.86,40);add('lotus',550,1350,.8,26);}
  if(id==='lotus') {add('mountain',750,350,.95,75);add('mountain',1960,335,.9,75);add('lotus',1870,665,1.4,42);add('gate',1770,1250,.88,38);add('monument',450,1320,.9,27);for(const[x,y]of[[520,1050],[990,1140],[1640,1100],[1930,1240]])add('lotuslamp',x,y,.85,12);}
  // Each point of interest is placed in front of its physical object.
  const names={qinglan:['渡口茶亭','青岚书肆','听雨字台','渡口旧碑'],bamboo:['听瀑茶亭','竹间书肆','鸣泉字台','隐竹残碑'],redcliff:['长风茶棚','古关书肆','丹霞字台','守关古碑'],snow:['雪霁茶亭','寒山书肆','踏雪字台','雪中旧碑'],star:['流云茶亭','云上书肆','观星字台','星图古碑'],lotus:['归人茶亭','莲灯书肆','问名字台','忘川旧碑']}[id];
  const pois=[
    {id:'rest',type:'rest',x:400,y:780,name:names[0],glyph:'茶',description:'歇一歇脚，清茶会让生命与能量重新充盈。'},
    {id:'shop',type:'shop',x:655,y:804,name:names[1],glyph:'肆',description:'补给、字兵与行旅小物，在这里挑选。'},
    {id:'summon',type:'summon',x:852,y:682,name:names[2],glyph:'召',description:'墨色汇聚之处，新的字灵等待与你相逢。'},
    {id:'story',type:'story',x:1070,y:1060,name:names[3],glyph:'记',description:meta.description},
    {id:'chest-1',type:'chest',x:435,y:1190,name:'苔石行囊',glyph:'匣',description:'前人留下的旅途补给。'},
    {id:'chest-2',type:'chest',x:1770,y:535,name:'山径藏匣',glyph:'匣',description:'青石旁藏着一枚小小的旧匣。'},
    {id:'chest-3',type:'chest',x:1990,y:1184,name:'远行遗珍',glyph:'匣',description:'走过远路的人，总会有所收获。'},
    {id:'exit',type:'exit',x:2190,y:875,name:'山河之门',glyph:'境',description:'完成此境旅程，走向下一幅山河。'}
  ];
  for(const poi of pois.filter(x=>x.type==='chest'))add('chest',poi.x,poi.y-16,.8,0);
  // The story marker has a modest ground-anchored stele, kept separate from the path.
  add('monument',1085,1004,.63,20);
  // Exact horizontal interpolation of the same 20px segments used by the
  // SVG river polygon. O(1), without hundreds of polygon edge checks per step.
  const riverRows=[];
  for(let ry=-30;ry<=H+30;ry+=20)riverRows.push([riverX(ry)-riverHalf(ry),riverX(ry)+riverHalf(ry)]);
  const obstacleBuckets=new Map(),bucketSize=128,columns=Math.ceil(W/bucketSize)+1;
  for(const o of props)if(o.solidRadius>0){
    const r=o.solidRadius;
    for(let bx=Math.floor((o.x-r)/bucketSize);bx<=Math.floor((o.x+r)/bucketSize);bx++)
      for(let by=Math.floor((o.y-r)/bucketSize);by<=Math.floor((o.y+r)/bucketSize);by++){
        const key=bx+by*columns;
        if(!obstacleBuckets.has(key))obstacleBuckets.set(key,[]);
        obstacleBuckets.get(key).push({x:o.x,y:o.y,r2:r*r});
      }
  }
  const isWalkable=(x,y)=>{
    if(!Number.isFinite(x)||!Number.isFinite(y)||x<54||y<110||x>W-54||y>H-54)return false;
    if(x>1000&&x<1540){
      const onBridge=bridgeRows.some(by=>Math.abs(y-by)<36&&Math.abs(x-riverX(by))<194);
      if(!onBridge){const iy=Math.floor((y+30)/20),t=(y+30)/20-iy,a=riverRows[iy],b=riverRows[iy+1];if(x>a[0]+(b[0]-a[0])*t&&x<a[1]+(b[1]-a[1])*t)return false;}
    }
    if(((x-770)/205)**2+((y-1155)/98)**2<1)return false;
    const near=obstacleBuckets.get(Math.floor(x/bucketSize)+Math.floor(y/bucketSize)*columns);
    if(near)for(const o of near){const dx=x-o.x,dy=y-o.y;if(dx*dx+dy*dy<o.r2)return false;}
    return true;
  };
  const enemySpawns=[{id:'e1',x:970,y:825,glyph:'匪'},{id:'e2',x:1680,y:825,glyph:'狼'},{id:'e3',x:1740,y:1070,glyph:'伏'},{id:'e4',x:2010,y:930,glyph:'魇',boss:true}];
  return {id,...meta,width:W,height:H,backgroundSvg:background(id,p),props,spawn:{x:420,y:850},pois,enemySpawns,isWalkable,palette:p,bridges:bridgeRows.map(y=>({x:riverX(y),y,width:380,height:72}))};
}

/** Small authored landscape vignettes for the realm selector. */
export function sceneThumbnail(id='qinglan') {
  const extra=EXTRA_SCENES.find(s=>s.id===id);if(extra)return expandedThumbnail(extra,artKit());
  const p=PALETTES[id]||PALETTES.qinglan;let mountains='';
  for(let i=0;i<3;i++)mountains+=`<path d="M0 ${100+i*28} L42 ${44+i*24} L69 ${72+i*20} L120 ${25+i*28} L181 ${90+i*17} L223 ${43+i*25} L280 ${103+i*17} L330 ${64+i*20} L400 ${102+i*22} V230 H0Z" fill="${[p.wash,p.light,p.ink][i]}" opacity="${[.3,.4,.72][i]}"/>`;
  const embed=(image,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${image.match(/viewBox="([^"]+)/)[1]}">${image.slice(image.indexOf('>')+1,image.lastIndexOf('</svg>'))}</svg>`;
  let landmark='',tree='';
  if(id==='bamboo'){landmark=embed(waterfall(p),250,14,135,147);tree=embed(bamboo(p),27,68,120,158);}
  else if(id==='redcliff'){landmark=embed(gate(p),245,58,150,127);tree=embed(maple(p),19,78,145,161);}
  else if(id==='snow'){landmark=embed(tower(p),273,26,100,152);tree=embed(pine(p,true),22,64,126,169);}
  else if(id==='star'){landmark=embed(mountain(p,'floating'),226,5,174,169);tree=embed(monument(p,'star'),22,105,125,125);}
  else if(id==='lotus'){landmark=embed(monument(p,'lotus'),254,66,135,115);tree=embed(blossom(p),16,68,148,165);}
  else {landmark=embed(pavilion(p),256,58,135,121);tree=embed(willow(p),12,59,153,173);}
  return svg(400,230,`<defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${p.sky}"/><stop offset="1" stop-color="${p.paper}"/></linearGradient></defs><rect width="400" height="230" fill="url(#sk)"/>${ellipse(310,48,21,21,p.wall,.9)}${mountains}<path d="M185 131 Q250 160 160 230 H263 Q309 168 206 131Z" fill="${p.water}"/><path d="M0 178 Q80 165 151 202 L162 230 H0Z M400 161 Q322 167 283 221 L280 230 H400Z" fill="${p.ink}"/>${landmark}${tree}<path d="M45 138 H360" stroke="${p.wall}" stroke-width="13" opacity=".12"/>`);
}

function artKit(){return{pine,broadleaf,bamboo,willow,blossom,pavilion,teahouse,gate,tower,monument,rock,chest,lantern,boat,reeds,lotusPatch,mountain,waterfall};}
