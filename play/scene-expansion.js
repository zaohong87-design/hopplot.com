/** Quiet vector worlds: twelve authored floor plans, with local story landmarks. */
const W=2400,H=1600;
const P={
 jade:{paper:'#edf0e3',land:'#dce5d2',wash:'#c2d3b9',path:'#f2ebd9',edge:'#c1cdb6',water:'#8bb9ae',deep:'#64998f',shore:'#c8d8c1',leaf:'#487661',light:'#8baa7d',ink:'#355f54',wood:'#8a7b5e',roof:'#537a68',wall:'#f5f0dc',gold:'#b8a16b',flower:'#dcb5a9',sky:'#e4ecdf'},
 sand:{paper:'#f0e8d9',land:'#e8dac0',wash:'#d8c6a3',path:'#f6eedf',edge:'#d3c4aa',water:'#91b8b0',deep:'#648f91',shore:'#d6d5b9',leaf:'#758a68',light:'#adb58a',ink:'#726957',wood:'#9a8060',roof:'#998269',wall:'#f7f0dc',gold:'#bda16a',flower:'#ceaa92',sky:'#efe8d6'},
 rose:{paper:'#f0e7e2',land:'#e8d8d1',wash:'#d9c1b8',path:'#f8efe0',edge:'#d8c4b8',water:'#a8bcc1',deep:'#7c9aab',shore:'#d1d8cd',leaf:'#788b7a',light:'#b0baa0',ink:'#7f6564',wood:'#997d70',roof:'#987778',wall:'#faf0df',gold:'#c5aa7c',flower:'#d99caa',sky:'#efe3e2'},
 ice:{paper:'#edf1ef',land:'#dbe5e5',wash:'#c2d2d6',path:'#f5f0e3',edge:'#c9d3cf',water:'#a0c3cb',deep:'#789da9',shore:'#e2eae4',leaf:'#668a86',light:'#a4bdb1',ink:'#53767c',wood:'#9b8b7a',roof:'#76939d',wall:'#faf8eb',gold:'#b5a781',flower:'#d1a9b2',sky:'#e4edef'},
 indigo:{paper:'#e7e9ee',land:'#d7dce7',wash:'#b8c5d9',path:'#f4eddc',edge:'#c5cad4',water:'#96afc9',deep:'#708aab',shore:'#c6d4d7',leaf:'#657e8c',light:'#9eafba',ink:'#526b86',wood:'#8c8793',roof:'#7583a0',wall:'#f0f0e3',gold:'#c3b483',flower:'#baa9cb',sky:'#e4e6ed'},
 ink:{paper:'#e6e4e7',land:'#d5d5dd',wash:'#babcc9',path:'#eee6d8',edge:'#bfc1ca',water:'#929fb4',deep:'#697b96',shore:'#c4ccd0',leaf:'#667982',light:'#96a6a2',ink:'#586577',wood:'#8d7d87',roof:'#74758d',wall:'#eee9df',gold:'#c8b48c',flower:'#c49eaf',sky:'#e2e0e7'},
 ochre:{paper:'#efe4d2',land:'#e7d7bb',wash:'#d2b89c',path:'#f7ead5',edge:'#d3bda1',water:'#9bb7aa',deep:'#779891',shore:'#d2cfb1',leaf:'#9e7961',light:'#c8a576',ink:'#805f50',wood:'#967355',roof:'#936a54',wall:'#f6e8cd',gold:'#ba925d',flower:'#d49a78',sky:'#efddcc'}
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const svg=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`;
const el=(x,y,rx,ry,fill,op=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" opacity="${op}"/>`;
const rect=(x,y,w,h,fill,rx=0,stroke='',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="${sw}"`:''}/>`;
const path=(d,fill,stroke='',sw=1,op=1)=>`<path d="${d}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="${sw}"`:''} opacity="${op}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rng=seed=>{let n=seed>>>0;return()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296;};};
const insideRect=(x,y,b)=>x>b.x&&y>b.y&&x<b.x+b.w&&y<b.y+b.h;
const insideEllipse=(x,y,b)=>((x-b.x)/b.rx)**2+((y-b.y)/b.ry)**2<1;
const inner=s=>s.slice(s.indexOf('>')+1,s.lastIndexOf('</svg>'));
const embed=(image,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${image.match(/viewBox="([^"]+)/)[1]}">${inner(image)}</svg>`;

function furniture(p,kind='desk'){
 let s=el(145,209,125,12,p.ink,.11);
 if(kind==='library'||kind==='archive'){
  s+=path('M28 202 V32 L211 18 L253 43 V203 L211 226Z',p.wood)+path('M211 18 V226 L253 203 V43Z',p.ink,'',1,.55)+rect(40,43,158,146,p.roof,2);
  for(let row=0;row<3;row++){const y=56+row*45;for(let j=0;j<10;j++){const h=25+(j*13+row*7)%12;s+=rect(47+j*14,y+34-h,9,h,[p.wall,p.gold,p.flower,p.light][(j+row)%4],1);}s+=rect(39,y+35,162,6,p.wall);}
  s+=path('M28 203 L211 224 L253 203', 'none',p.gold,3);
 }else if(kind==='bed'||kind==='bedroom'||kind==='hospital'){
  s+=path('M40 101 L155 67 L249 120 L126 171Z',p.wood)+path('M40 101 V171 L126 214 V171 M249 120 V187 L126 214', 'none',p.wood,9)+path('M47 104 L153 77 L237 121 L126 162Z',p.wall)+path('M82 94 L126 82 L181 113 L137 127Z',p.flower)+path('M58 130 L126 164 L238 130 V167 L125 198 L58 164Z',p.light)+path('M40 105 V63 Q86 27 155 63 V81', 'none',p.roof,10);
 }else if(kind==='theatre'||kind==='stage'){
  s+=path('M23 188 L142 161 L270 188 L270 212 L145 239 L23 212Z',p.wood)+rect(35,20,225,174,p.roof,4)+path('M40 23 Q97 40 91 101 L62 179 H40Z M255 23 Q198 40 205 101 L234 179 H255Z',p.flower)+path('M91 101 L63 107 M205 101 L233 107', 'none',p.gold,5)+path('M35 23 Q145 83 260 23Z',p.flower)+el(147,188,50,13,p.gold,.24);
 }else if(kind==='evidence'||kind==='detective'){
  s+=path('M43 207 V35 L235 35 V205 M59 205 L59 225 M219 205 L219 225','none',p.wood,8)+rect(53,45,172,137,p.wall,2,p.wood,3);
  const cards=[[72,65],[139,56],[170,112],[83,122]];for(const[x,y]of cards)s+=rect(x,y,36,42,p.paper,2,p.edge,1)+path(`M${x+6} ${y+11} h24 m-24 9 h20 m-20 9 h18`,'none',p.ink,1,.35);
  s+=path('M90 85 L155 76 L190 133 L101 143 L90 85 L190 133', 'none',p.flower,2);for(const[x,y]of cards)s+=el(x+18,y+8,3,3,p.gold);
 }else if(kind==='lab'||kind==='alchemy'){
  s+=path('M28 137 L156 101 L268 144 L137 181Z',p.wall)+path('M28 137 V157 L137 203 L268 162 V144 L137 181Z',p.wood)+path('M46 167 V215 M244 175 V221 M135 198 V235','none',p.wood,8);
  s+=path('M77 71 V107 L61 131 Q82 146 101 131 L85 107 V71Z',p.water,p.deep,2)+path('M156 48 V95 L128 139 Q155 158 184 139 L163 95 V48Z',p.wall,p.gold,2)+path('M138 124 Q155 133 175 123 L182 138 Q155 152 130 138Z',p.flower)+rect(207,89,26,51,p.light,4,p.ink,2);
 }else if(kind==='piano'||kind==='music'){
  s+=path('M45 181 V55 Q110 13 221 43 L251 80 V181 L136 218Z',p.roof)+path('M45 181 L136 218 L251 181 V203 L136 238 L45 201Z',p.ink)+path('M64 139 L160 112 L233 140 L136 174Z',p.wall);
  for(let j=0;j<13;j++)s+=path(`M${67+j*7.2} ${140-j*1.9} l69 27`, 'none',p.ink,1,.4);
 }else if(kind==='bench'){
  s+=path('M30 148 L177 108 L262 140 L111 184Z',p.wall)+path('M30 148 V164 L111 201 L262 157 V140 L111 184Z',p.wood)+path('M49 173 V217 M240 166 V214 M111 201 V233','none',p.wood,7)+path('M54 143 L135 177 M82 135 L163 169 M110 127 L191 161 M138 119 L219 153','none',p.edge,3)+path('M177 108 L194 64 L275 96 L262 140Z',p.wall,p.edge,2)+path('M190 77 L270 109 M184 93 L266 126','none',p.edge,3);
 }else if(kind==='loom'){
  s+=path('M37 215 V55 L227 55 V215 M37 55 L93 19 L266 59 V213 M227 55 L266 59','none',p.wood,10)+path('M66 64 H208 V191 Q141 217 65 190Z',p.flower);
  for(let x=75;x<204;x+=11)s+=path(`M${x} 68 V192`,'none',p.wall,2,.6);
  s+=path('M37 139 H226 M59 168 H246 M37 215 L92 237 H265 M227 215 L265 237','none',p.wood,8)+path('M113 126 L189 126 L172 143 L97 143Z',p.gold);
 }else if(kind==='throne'){
  s+=path('M37 206 L144 177 L250 208 L252 231 L145 257 L35 230Z',p.ink)+path('M83 192 V48 Q144 4 205 48 V193 L143 219Z',p.gold)+path('M99 64 Q144 30 190 64 V151 L145 177 L98 151Z',p.roof)+path('M67 167 L145 148 L222 172 L145 194Z',p.flower)+path('M68 168 V207 M221 171 V210 M145 194 V231','none',p.gold,9)+path('M131 77 L146 60 L160 80 L146 112Z',p.wall);
 }else if(kind==='altar'||kind==='museum'){
  s+=path('M47 184 L143 157 L244 184 L244 211 L145 238 L47 211Z',p.ink)+path('M48 184 L143 157 L244 184 L145 214Z',p.wall)+path('M80 170 V53 L205 53 V172', 'none',p.gold,3)+path('M79 53 L143 34 L205 53 L145 74Z',p.water,'',1,.18)+path('M79 54 L145 74 V191 L79 171Z',p.water,'',1,.12)+path('M145 74 L205 54 V172 L145 191Z',p.water,'',1,.2)+path('M133 159 L136 95 Q114 80 139 75 Q162 72 156 96 L162 159Z',p.gold)+el(148,161,27,8,p.wood);
 }else if(kind==='counter'||kind==='cafe'||kind==='kitchen'){
  s+=path('M25 112 L154 79 L268 121 L141 160Z',p.wall)+path('M25 112 V190 L140 236 V159Z',p.wood)+path('M141 160 L268 121 V196 L140 236Z',p.roof)+path('M38 135 L124 169 M159 180 L249 153', 'none',p.gold,3);
  s+=el(93,107,29,10,p.gold)+el(93,103,20,7,p.wall)+path('M183 92 V61 Q216 44 220 72 L212 95Z',p.ink)+el(198,62,17,6,p.wall)+path('M81 76 Q70 61 84 49 M105 72 Q96 56 108 43','none',p.wall,3,.7);
 }else{
  s+=path('M32 105 L148 75 L263 116 L143 153Z',p.wall)+path('M32 105 V128 L143 170 L263 140 V116 L143 153Z',p.wood)+path('M49 134 V206 M245 145 V211 M141 170 V231','none',p.wood,9)+path('M88 106 L143 92 L186 107 L132 123Z',p.paper,p.edge,1)+path('M101 106 L131 99 M107 112 L151 101','none',p.ink,2,.38)+el(214,111,17,6,p.gold)+rect(205,77,18,31,p.roof,2);
  if(kind==='school'||kind==='classroom')s+=path('M34 178 L84 162 L126 183 L76 202Z',p.light)+path('M34 178 V219 M126 183 V224 M76 202 V238', 'none',p.wood,6);
 }
 return svg(290,250,s);
}

function building(p,kind='house'){
 let s=el(170,291,157,17,p.ink,.12);
 if(['palace','court','temple','shrine','pagoda','academy','school'].includes(kind)){
  s+=path('M31 266 L168 239 L312 268 L314 290 L169 319 L29 291Z',p.ink,'',1,.55)+path('M47 249 V116 L166 91 L293 119 V250 L169 280Z',p.wall)+path('M169 92 L293 119 V249 L169 280Z',p.edge)+path('M85 265 V164 L130 153 V273 M183 269 V158 L226 168 V258','none',p.wood,10)+path('M17 126 Q99 98 168 32 Q239 101 325 126 L296 148 L169 120 L44 150Z',p.roof)+path('M17 126 Q99 98 168 32 Q239 101 325 126', 'none',p.wall,4,.7)+path('M47 132 Q100 103 168 32 V118Z',p.light,'',1,.6)+path('M78 152 L133 141 V180 L78 191Z M238 156 L277 167 V203 L238 190Z',p.roof);
  s+=path('M93 149 V186 M111 145 V184 M78 166 L132 155 M250 159 V194 M266 164 V199 M238 173 L277 185','none',p.wall,2,.8);
  if(kind==='school'||kind==='academy')s+=el(170,91,23,23,p.wall)+path('M170 77 V91 L180 98','none',p.ink,3);
  else s+=rect(145,140,51,29,p.roof,2,p.gold,2)+path('M155 151 H184 M164 146 V162 M176 146 V162','none',p.gold,2);
 }else if(['castle','cathedral','roman','greek','pyramid'].includes(kind)){
  if(kind==='pyramid')s+=path('M16 265 L173 32 L326 265 L174 309Z',p.gold)+path('M173 32 L174 309 L326 265Z',p.wood)+path('M57 232 L292 232 M81 194 L267 194 M107 156 L241 156','none',p.wall,2,.3)+path('M146 299 V234 Q175 207 196 235 V299Z',p.ink);
  else if(kind==='greek'||kind==='roman'){
   s+=path('M22 258 L169 229 L320 258 L320 280 L168 309 L21 280Z',p.ink,'',1,.5)+path('M25 101 L169 32 L316 101Z',p.wall,p.edge,3)+rect(34,104,274,23,p.gold,2);
   for(let i=0;i<5;i++){const x=55+i*54;s+=rect(x,128,24,123,p.wall,3,p.edge,2)+rect(x-7,126,38,11,p.gold,2)+rect(x-7,246,38,12,p.gold,2)+path(`M${x+8} 141 V240 M${x+16} 141 V240`,'none',p.edge,2);}
  }else{
   s+=path('M42 270 V108 H104 V69 H237 V108 H300 V270 L170 312Z',p.wall)+path('M45 108 V68 H61 V82 H79 V68 H99 V108 M242 108 V68 H258 V82 H276 V68 H298 V108',p.roof)+path('M110 70 L170 12 L231 70Z',p.roof)+path('M145 292 V204 Q170 170 196 204 V291Z',p.ink)+path('M62 155 H88 V204 H62Z M252 155 H278 V204 H252Z M151 96 H186 V145 H151Z',p.roof);
  }
 }else{
  s+=path('M27 260 V99 L174 71 L312 108 V260 L174 304Z',p.wall)+path('M174 71 L312 108 V260 L174 304Z',p.edge)+path('M17 100 L165 48 L323 101 L311 125 L173 90 L28 121Z',p.roof)+path('M51 247 V155 L106 144 V262Z',p.roof)+path('M129 151 L156 145 V190 L129 197Z M202 146 L242 156 V196 L202 185Z M260 162 L290 171 V212 L260 203Z',p.water)+path('M141 147 V195 M129 174 L156 166 M221 152 V191 M202 167 L242 177 M274 166 V208', 'none',p.wall,3);
  if(kind==='market'||kind==='shop'||kind==='cafe')s+=path('M27 131 L175 102 L179 151 L29 183Z',p.flower)+path('M39 173 L49 130 M67 166 L76 123 M96 160 L103 117 M125 154 L130 112 M152 149 L156 106','none',p.wall,11,.6);
  else if(kind==='station'||kind==='hospital')s+=rect(128,103,55,30,p.roof,3)+path(kind==='hospital'?'M155 108 V128 M145 118 H165':'M141 114 H170 M145 121 H166','none',p.wall,4);
 }
 return svg(340,325,s);
}

function emblem(p,kind='crystal'){
 let s=el(130,226,109,12,p.ink,.11);
 if(kind==='rabbit'){
  s+=el(137,182,72,47,p.wall)+el(167,122,51,47,p.wall)+el(147,59,13,53,p.wall)+el(180,56,14,53,p.wall)+el(147,59,6,39,p.flower)+el(180,56,6,39,p.flower)+el(76,175,24,24,p.wall)+el(128,216,32,12,p.paper)+el(189,213,32,12,p.paper)+el(182,115,4,5,p.ink)+el(208,131,5,4,p.flower)+path('M185 141 Q199 147 208 136','none',p.wood,2);
 }else if(kind==='zoo'||kind==='elephant'){
  s+=path('M40 153 Q35 82 103 75 Q147 66 176 100 Q226 98 237 136 V199 Q229 225 214 211 L213 154 L193 173 L181 222 H158 L151 176 L106 180 L94 224 H71 L70 174Z',p.light)+el(164,132,37,43,p.wash)+el(201,123,4,4,p.ink)+path('M41 151 Q22 141 26 123','none',p.light,6);
 }else if(kind==='deer'){
  s+=path('M65 183 Q61 127 118 121 L158 155 L157 219 H142 L129 175 L104 177 L94 221 H78Z',p.gold)+path('M139 151 L151 85 L186 78 L203 99 L180 116 L176 166Z',p.gold)+path('M156 87 L145 56 L125 42 M146 60 L155 38 M177 82 L193 48 L211 39 M194 49 L183 30','none',p.wood,5)+el(183,91,3,4,p.ink)+path('M84 134 L105 145 M108 133 L128 143', 'none',p.wall,3);
 }else if(kind==='cat'){
  s+=path('M79 197 Q66 160 94 133 L90 78 L119 94 L147 73 L160 121 Q190 146 182 191 L163 222 H91Z',p.light)+path('M176 179 Q230 123 234 177 Q231 207 202 209', 'none',p.light,17)+el(111,119,4,4,p.ink)+el(144,116,4,4,p.ink)+path('M122 132 L131 131 L127 140Z',p.flower)+path('M103 138 L74 132 M104 145 L73 149 M147 135 L177 128 M150 142 L181 144','none',p.ink,2)+el(118,219,20,8,p.wall)+el(155,218,19,8,p.wall);
 }else if(kind==='turtle'||kind==='otter'){
  s+=el(126,160,89,57,p.leaf)+path('M47 165 Q55 89 126 95 Q196 98 208 165Z',p.light)+el(220,169,24,23,p.light)+el(68,204,24,11,p.light)+el(169,207,24,11,p.light)+path('M72 134 L109 113 L144 126 L148 164 L111 180 L75 164Z M148 164 L180 184 M144 126 L177 114 M111 180 V206', 'none',p.wall,3,.7)+el(227,163,3,4,p.ink);
 }else if(kind==='crane'){
  s+=path('M113 215 L121 155 M155 215 L146 154','none',p.wood,4)+el(124,129,58,33,p.wall)+path('M77 141 L43 154 L85 109Z',p.ink)+path('M157 130 Q188 82 164 57 Q151 39 172 30 L192 34','none',p.wall,17)+path('M190 34 L230 42 L190 45Z',p.gold)+el(183,33,4,4,p.ink)+path('M95 114 Q114 153 156 145','none',p.edge,3);
 }else if(kind==='umbrella'){
  s+=path('M130 88 V210 Q123 234 101 220','none',p.wood,7)+path('M25 112 Q70 29 131 23 Q199 40 237 112 L202 102 L167 119 L130 104 L95 119 L60 103Z',p.flower)+path('M131 24 Q81 69 60 103 M131 24 Q154 62 167 119 M131 24 V104', 'none',p.wall,2,.7)+el(110,81,4,5,p.ink)+el(151,82,4,5,p.ink);
 }else if(kind==='mask'){
  s+=path('M58 59 Q131 12 205 59 L190 166 Q130 230 74 166Z',p.wall,p.gold,4)+path('M74 88 Q99 69 122 98 L95 112Z M144 98 Q167 70 193 88 L171 112Z',p.ink)+path('M112 151 Q135 173 158 150', 'none',p.flower,6)+path('M131 105 L120 137 L139 140', 'none',p.gold,3)+path('M69 177 L49 231 M191 178 L212 229', 'none',p.gold,4);
 }else if(kind==='armor'){
  s+=path('M69 215 L78 94 L111 75 H156 L190 95 L203 216Z',p.roof)+path('M111 76 L101 40 Q134 10 168 40 L158 77Z',p.ink)+path('M87 31 L99 59 M178 30 L169 59', 'none',p.gold,6)+path('M88 107 L180 107 M84 132 L185 132 M82 157 L190 157 M78 182 L195 182','none',p.gold,5)+path('M112 92 L136 117 L160 92', 'none',p.wall,4)+path('M54 218 L134 198 L217 220 L134 240Z',p.wood);
 }else if(kind==='cannon'){
  s+=el(91,196,41,41,p.wood)+el(199,196,41,41,p.wood)+el(91,196,25,25,p.wall)+el(199,196,25,25,p.wall)+path('M55 156 L201 95 L223 134 L80 185Z',p.ink)+el(211,114,23,23,p.roof)+el(211,114,13,13,p.ink)+path('M94 195 L145 157 L198 195', 'none',p.wood,9);
 }else if(kind==='obelisk'){
  s+=path('M81 215 L96 48 L132 11 L167 48 L182 215 L132 235Z',p.gold)+path('M132 11 V235 L182 215 L167 48Z',p.wood)+path('M112 78 H142 M113 105 H141 M116 132 H139 M118 159 H137','none',p.wall,4,.65)+path('M53 225 L132 204 L209 225 L131 248Z',p.ink);
 }else if(kind==='greenhouse'){
  s+=path('M28 215 V94 L129 26 L232 94 V216 L130 240Z',p.water,'',1,.48)+path('M28 215 V94 L129 26 L232 94 V216 L130 240Z M28 94 L130 119 L232 94 M130 119 V239 M78 63 L79 225 M181 61 V226 M30 152 L130 179 L232 152', 'none',p.wall,6)+path('M110 232 V174 Q131 155 151 176 V232Z',p.roof)+path('M54 195 Q29 159 62 146 Q86 164 66 201 M185 199 Q159 163 189 148 Q213 164 197 202Z',p.leaf);
 }else if(kind==='playground'){
  s+=path('M31 222 L77 42 L120 222 M145 222 L190 42 L234 222 M76 42 H191','none',p.wood,8)+path('M102 44 V167 M164 44 V167','none',p.gold,3)+path('M85 168 L145 151 L183 170 L126 190Z',p.flower)+path('M85 168 L126 190 L183 170','none',p.roof,5);
 }else if(kind==='fox'||kind==='wolf'){
  s+=path('M73 176 Q26 140 47 103 Q74 130 96 128 L136 160Z',p.gold)+path('M72 169 Q92 117 158 123 L183 155 L178 215 H156 L143 184 L109 187 L100 218 H78Z',p.light)+path('M153 127 L143 61 L181 92 L218 57 L215 126 L183 153Z',p.flower)+path('M159 111 L180 131 L204 105 L184 145Z',p.wall)+el(161,109,4,3,p.ink)+el(203,105,4,3,p.ink);
 }else if(kind==='mushroom'||kind==='goblin'){
  s+=path('M71 215 L82 114 H141 L155 215 Q114 237 71 215Z',p.wall)+path('M17 118 Q37 18 116 31 Q195 24 224 118 Q117 151 17 118Z',kind==='goblin'?p.light:p.flower)+path('M25 115 Q114 132 216 115','none',p.wall,5);
  for(const[x,y,rx,ry]of[[78,74,18,11],[137,54,17,10],[173,92,14,8],[46,106,12,7]])s+=el(x,y,rx,ry,p.wall,.8);
  if(kind==='goblin')s+=path('M94 218 V164 Q116 143 136 166 V218Z',p.roof)+el(116,178,6,6,p.gold);
 }else if(kind==='portal'||kind==='skull'||kind==='demon'){
  s+=path('M35 223 L48 77 L80 92 L75 32 L115 76 L149 36 L160 87 L204 61 L221 223 H179 V130 Q130 79 78 131 V223Z',p.ink)+path('M78 222 V131 Q130 83 179 130 V222Z',p.water)+path('M91 219 V142 Q131 107 166 142 V219Z',p.deep)+el(131,173,28,39,p.flower,.32)+path('M50 219 L60 102 M194 105 L206 218','none',p.gold,3,.7);
  if(kind==='skull')s+=path('M105 157 Q130 138 154 157 V185 L143 195 L139 207 H123 L119 195 L105 185Z',p.wall)+el(119,171,7,8,p.ink)+el(141,171,7,8,p.ink);
 }else if(kind==='torii'){
  s+=path('M49 220 L60 62 M202 221 L191 62','none',p.wood,18)+path('M23 54 Q130 78 237 54 M37 87 H224','none',p.roof,15)+path('M43 54 Q130 66 216 54','none',p.wall,3,.5)+path('M62 129 H192','none',p.wood,9)+rect(110,76,37,45,p.gold,2)+path('M44 225 H74 M183 225 H215','none',p.ink,10);
 }else if(kind==='ship'){
  s+=path('M18 164 Q132 219 243 160 L209 218 Q130 251 49 217Z',p.wood)+path('M18 163 L133 137 L243 160 L130 201Z',p.wall)+path('M133 185 V25','none',p.wood,7)+path('M127 35 L63 54 L59 132 L127 116Z',p.flower)+path('M140 48 L201 64 L207 134 L140 120Z',p.gold)+path('M133 24 L165 34 L134 46Z',p.roof)+path('M18 164 Q132 219 243 160','none',p.gold,3);
 }else if(kind==='windmill'){
  s+=path('M78 225 L94 85 H163 L183 225Z',p.wall)+path('M76 95 L128 30 L182 95Z',p.roof)+path('M128 119 L45 32 L30 48 L119 132 L38 211 L53 226 L141 137 L225 219 L240 203 L149 120 L225 40 L211 26Z',p.wood)+el(135,126,14,14,p.gold)+path('M106 228 V185 Q131 161 153 185 V228Z',p.ink);
 }else if(kind==='clock'||kind==='bell'){
  s+=path('M62 222 L74 38 H190 L205 222Z',p.wood)+path('M72 40 L130 13 L194 40Z',p.roof)+el(135,91,44,44,p.wall)+path('M135 60 V91 L161 104', 'none',p.ink,4)+path('M118 163 H151 V207 H118Z',p.ink)+el(135,186,9,15,p.gold);
 }else if(kind==='lantern'||kind==='ghost'){
  s+=path('M88 223 V53 H198','none',p.wood,8)+path('M176 54 V79','none',p.gold,3)+path('M140 87 Q174 65 211 87 L213 152 Q176 182 138 152Z',p.wall)+path('M145 91 Q173 76 207 91 M140 149 Q174 169 211 149','none',p.gold,4)+path('M155 87 V157 M176 80 V167 M197 86 V158','none',p.flower,2,.7)+path('M176 168 V204','none',p.gold,3);
  if(kind==='ghost')s+=el(163,119,3,5,p.ink)+el(187,119,3,5,p.ink)+path('M165 139 Q176 149 187 139','none',p.ink,2);
 }else if(kind==='banner'||kind==='battle'){
  s+=path('M83 226 V24 M168 222 V49','none',p.wood,6)+path('M88 32 Q133 20 161 44 L153 136 Q122 119 88 133Z',p.flower)+path('M173 56 L222 69 L211 147 L173 135Z',p.gold)+path('M111 61 L137 61 M123 52 V103 M107 91 L140 91','none',p.wall,3)+path('M37 219 L79 183 L117 219Z',p.ink);
 }else if(kind==='well'||kind==='fountain'){
  s+=el(130,199,109,32,p.ink)+el(130,185,109,32,p.wall)+el(130,181,86,21,p.water)+path('M118 175 L120 100 H140 L143 175Z',p.gold)+el(131,102,58,15,p.wall)+path('M75 91 Q130 124 187 91 M130 98 Q106 48 75 71 M131 98 Q154 48 186 70 M130 97 Q127 35 133 24','none',p.water,5)+el(132,25,7,9,p.water);
 }else{
  s+=path('M33 199 L69 67 L120 29 L160 93 L198 70 L231 208 L130 234Z',p.light)+path('M69 67 L120 29 L130 234 L33 199Z',p.water)+path('M120 29 L160 93 L130 234Z',p.wall,'',1,.72)+path('M160 93 L198 70 L176 218 L130 234Z',p.deep)+path('M59 182 L93 83 M187 111 L206 190','none',p.wall,3,.65);
 }
 return svg(260,250,s);
}

function motifKind(meta){
 const t=(meta.motif+' '+meta.name+' '+meta.tag).toLowerCase();
 const exact={aquarium:'aquarium',onsen:'onsen',firefly:'firefly',classroom:'classroom',bedroom:'bedroom',clinic:'hospital',teahouse:'cafe',dye:'loom',loom:'loom',pottery:'alchemy',chess:'desk',treasure:'museum',ruins:'battle',granary:'market',fort:'castle',tent:'battle',cannon:'cannon',column:'greek',armor:'armor',print:'desk',deer:'deer',obelisk:'obelisk',mask:'mask',longship:'ship',caravan:'market',bell:'clock',sword:'crystal',herb:'alchemy',crane:'crane',peach:'pavilion',altar:'altar',lotus:'fountain',lava:'demon',bone:'skull',mirror:'museum',umbrella:'umbrella',kappa:'turtle',paper:'lantern',snow:'ghost',otter:'otter',post:'market',cat:'cat',turtle:'turtle',bee:'mushroom',laboratory:'alchemy',lighthouse:'clock',observatory:'crystal',greenhouse:'greenhouse',playground:'playground',station:'station'};
 if(exact[meta.motif])return exact[meta.motif];
 const groups=[['pool',/pool|泳|浴/],['zoo',/zoo|动物|兽园/],['school',/school|学校|学堂|书院/],['library',/library|archive|图书|藏书|档案|书阁/],['detective',/detective|case|crime|案|侦|密室|证物/],['rabbit',/rabbit|兔/],['goblin',/goblin|哥布林/],['mushroom',/mushroom|蘑菇|蕈/],['torii',/torii|shogun|幕府|鸟居|神社/],['ship',/ship|fleet|赤壁|舰|舟|航|海盗/],['skull',/skull|hell|地狱|骨|骷/],['demon',/demon|魔|深渊/],['ghost',/ghost|妖|鬼|怪谈/],['palace',/palace|court|宫|殿|王廷|御/],['greek',/greek|roman|罗马|雅典|希腊|神庙/],['pyramid',/pyramid|埃及|金字塔/],['castle',/castle|城堡|骑士/],['cathedral',/cathedral|教堂|修道/],['windmill',/windmill|风车/],['hospital',/hospital|医|病/],['theatre',/theatre|theater|舞台|剧场|戏台/],['music',/music|piano|琴|乐室/],['alchemy',/alchemy|lab|炼|丹|实验/],['museum',/museum|博物|陈列/],['cafe',/cafe|kitchen|茶馆|厨房|咖啡|酒馆|餐/],['clock',/clock|钟/],['battle',/battle|战|军|营|关隘/],['market',/market|市|街|商|店|集/],['fox',/fox|狐|狼/],['fountain',/fountain|泉|井/],['crystal',/crystal|水晶|星|仙|灵/]];
 return groups.find(([,r])=>r.test(t))?.[0]||(['interior','mystery'].includes(meta.category)?'desk':'pavilion');
}
function mainArt(meta,p,kit){const kind=motifKind(meta);if(['hall','vault'].includes(meta.layout)&&kind==='palace')return furniture(p,'throne');if(meta.layout==='hall'&&['hospital','cafe'].includes(kind))return furniture(p,kind);if(['school','palace','market','castle','cathedral','greek','pyramid','hospital','cafe','station'].includes(kind))return building(p,kind);if(['library','detective','theatre','music','alchemy','museum','desk','bedroom','classroom','loom','altar'].includes(kind))return furniture(p,kind);if(kind==='pool')return furniture(p,'counter');if(kind==='aquarium')return furniture(p,'museum');if(kind==='onsen')return kit.pavilion(p);if(kind==='firefly')return kit.lotusPatch(p);if(kind==='pavilion')return kit.pavilion(p,true);return emblem(p,kind);}

function floorPlan(meta,p){
 const solids=[],water=[],walkAreas=[];let b='';
 let points={spawn:{x:360,y:950},rest:{x:470,y:950},shop:{x:640,y:1050},summon:{x:740,y:1270},story:[{x:850,y:850},{x:1320,y:630},{x:1860,y:1110}],exit:{x:2180,y:1280}},main={x:1270,y:440};
 const block=(x,y,w,h)=>{const q={kind:'rect',x,y,w,h};solids.push(q);return q;};
 const pond=(x,y,rx,ry)=>{water.push({kind:'ellipse',x,y,rx,ry});b+=el(x,y,rx+16,ry+11,p.shore)+el(x,y,rx,ry,p.water)+el(x-12,y-9,rx-13,ry-12,p.water,.7);for(let n=0;n<5;n++)b+=path(`M${x-rx*.65+n*rx*.28} ${y-ry*.4+(n%3)*ry*.34} q23 -3 46 0`,'none',p.wall,2,.5);};
 const room=(x,y,w,h)=>{b+=rect(x,y,w,h,p.path,13,p.edge,3);};
 const road=(d,width=102)=>{b+=path(d,'none',p.edge,width+8,.35)+path(d,'none',p.path,width,.96);};
 const wall=(x,y,w,h)=>{block(x,y,w,h);b+=rect(x,y,w,h,p.edge,3)+rect(x,y-14,w,h,p.wall,3,p.edge,2);};
 b+=`<defs><linearGradient id="ground" x2=".8" y2="1"><stop stop-color="${p.paper}"/><stop offset="1" stop-color="${p.land}"/></linearGradient><pattern id="fiber" width="79" height="67" patternUnits="userSpaceOnUse"><circle cx="13" cy="19" r=".6" fill="${p.ink}" opacity=".06"/><circle cx="58" cy="42" r=".5" fill="${p.ink}" opacity=".05"/></pattern><linearGradient id="poolWater" x2=".3" y2="1"><stop stop-color="${p.water}"/><stop offset="1" stop-color="${p.deep}"/></linearGradient></defs><rect width="2400" height="1600" fill="url(#ground)"/>`;
 for(const[x,y,rx,ry]of[[420,320,430,210],[1900,1130,490,290],[950,1320,470,180]])b+=el(x,y,rx,ry,p.wash,.15);
 switch(meta.layout){
  case'river':{
   points={...points,spawn:{x:340,y:1080},rest:{x:460,y:1080},shop:{x:620,y:1160},summon:{x:680,y:1370},story:[{x:800,y:1040},{x:780,y:390},{x:1720,y:1050}]};main={x:1150,y:400};
   road('M100 1110 Q520 1020 860 1080 Q1420 1190 2280 1120',110);road('M180 350 Q1060 420 2260 350',92);
   const yy=x=>650+80*Math.sin(x/310);let upper='',lower='';for(let x=-50;x<=2450;x+=25){upper+=(upper?' L':'M')+x+' '+(yy(x)-95);lower=' L'+x+' '+(yy(x)+95)+lower;}
   b+=path(upper+lower+'Z',p.water,p.shore,20);water.push({kind:'river',yy,half:95,bridges:[780,1560]});
   for(const x of[780,1560]){const y=yy(x);road(`M${x} ${y-145} V${y+145}`,112);b+=path(`M${x-47} ${y-135} V${y+135} M${x+47} ${y-135} V${y+135}`,'none',p.wall,8);}
   for(let i=0;i<45;i++){const x=45+i*52,y=yy(x)+(i%4-1.5)*32;b+=path(`M${x} ${y} q20 -4 40 0`,'none',p.wall,1,.35);}break;
  }
  case'pool':{
   const pk=motifKind(meta),natural=['onsen','firefly','fountain','greek'].includes(pk);
   if(!natural){room(160,160,2080,1300);for(let x=200;x<2220;x+=100)b+=path(`M${x} 185 V1435`,'none',p.edge,1,.2);for(let y=200;y<1440;y+=100)b+=path(`M185 ${y} H2215`,'none',p.edge,1,.2);}
   if(natural){
    road('M300 1040 Q700 1240 1200 1240 Q1750 1240 2160 1050',110);pond(1200,790,330,290);pond(620,450,135,100);
    if(pk==='onsen'){for(let i=0;i<8;i++){const x=1000+i*65,y=610+(i%3)*100;b+=path(`M${x} ${y} q-28 -36 0 -72 t0 -65`,'none',p.wall,5,.45);}}
    else if(pk==='firefly'){for(let i=0;i<22;i++)b+=el(930+(i*113)%540,520+(i*89)%530,3,3,p.gold,.65);}
    else {b+=el(1200,790,120,105,p.wall)+el(1200,790,95,82,p.water)+el(1200,790,44,38,p.gold);}
   }else{
    const pool={kind:'rect',x:900,y:440,w:610,h:650};water.push(pool);b+=rect(868,408,674,714,p.wall,23,p.edge,3)+rect(pool.x,pool.y,pool.w,pool.h,'url(#poolWater)',12);
    if(pk==='aquarium'){
     for(let y=470;y<1070;y+=140)b+=path(`M910 ${y} H1500`,'none',p.wall,5,.3);
     for(let i=0;i<9;i++){const x=990+(i*109)%420,y=525+(i*127)%490;b+=path(`M${x-30} ${y} Q${x} ${y-24} ${x+31} ${y} Q${x} ${y+22} ${x-30} ${y} l-16 -15 v30Z`,i%2?p.wall:p.gold,'',1,.75)+el(x+19,y-3,2,2,p.deep);}
     b+=rect(890,430,630,670,'none',14,p.wall,7)+path('M940 480 L1250 1020 M1140 465 L1450 1005','none',p.wall,24,.12);
    }else{for(let i=1;i<7;i++){const x=900+i*610/7;b+=path(`M${x} 455 V1075`,'none',p.wall,4,.6)+path(`M${x-24} 476 H${x+24} M${x-24} 1054 H${x+24}`,'none',p.deep,4,.45);}b+=path('M900 740 h-33 v95 h33 M1510 740 h33 v95 h-33','none',p.wood,6)+el(1465,735,16,11,'#628eac')+el(1462,731,9,5,'#b6d7df');}
    pond(615,450,135,100);
   }
   points.story=[{x:730,y:760},{x:1180,y:1250},{x:1770,y:850}];main={x:610,y:310};break;
  }
  case'hall':{
   room(180,160,2040,1300);for(let y=200;y<1430;y+=80)b+=path(`M205 ${y} H2195`,'none',p.edge,1,.28);
   b+=rect(830,550,730,480,p.flower,6)+rect(849,568,692,444,p.paper,3,p.gold,2);
   wall(1190,180,26,340);wall(1190,960,26,470);for(const x of[340,2020])for(const y of[510,870,1230]){block(x,y,60,48);b+=el(x+30,y+25,45,20,p.edge)+rect(x+8,y-120,44,150,p.wall,5,p.edge,2);}
   points.story=[{x:850,y:770},{x:1370,y:810},{x:1850,y:1140}];main={x:1300,y:420};break;
  }
  case'courtyard':{
   room(260,310,1880,1060);road('M400 1000 Q700 780 1200 780 Q1720 780 2080 1060',155);road('M1200 340 V1320',130);pond(1200,850,285,170);
   for(const x of[520,1820]){b+=rect(x,560,130,410,p.wash,60);block(x+25,605,80,320);}
   points.story=[{x:780,y:830},{x:1200,y:540},{x:1700,y:1110}];main={x:1200,y:410};break;
  }
  case'garden':{
   road('M260 1080 Q600 790 940 900 Q1230 1070 1580 710 Q1900 470 2200 1100',100);road('M530 1350 Q970 1230 1280 620 Q1360 370 1600 300',90);pond(640,560,195,130);pond(1450,1080,205,135);pond(1790,720,120,85);
   b+=el(1070,400,230,125,p.wash,.6)+path('M890 405 Q1050 340 1250 397', 'none',p.light,4,.4);points.story=[{x:850,y:850},{x:1320,y:620},{x:1860,y:1110}];main={x:1130,y:440};break;
  }
  case'battlefield':{
   road('M80 890 Q820 770 1360 890 T2320 880',160);road('M400 330 Q1050 640 1800 1300',80);road('M550 1370 L1830 370',80);
   for(const q of[[680,450,260,35],[1260,1190,290,44],[1780,900,38,170]]){block(...q);b+=rect(...q,p.wood,7);for(let x=q[0]+10;x<q[0]+q[2];x+=22)b+=path(`M${x} ${q[1]-14} l15 42`,'none',p.wall,4,.55);}
   for(let i=0;i<11;i++)b+=el(420+i*151,560+(i%3)*260,21+i%4*6,9,p.ink,.07);points.story=[{x:920,y:830},{x:1280,y:520},{x:1890,y:1140}];main={x:1140,y:390};break;
  }
  case'street':{
   road('M150 890 H2260',185);road('M700 180 V1430',150);road('M1400 190 V1420',150);road('M2100 570 V1430',130);
   for(const q of[[310,330,230,250],[870,320,330,230],[1630,620,270,140],[910,1080,290,175]]){block(...q);b+=rect(...q,p.wash,8,p.edge,3);}
   points.story=[{x:760,y:850},{x:1370,y:580},{x:1900,y:1080}];main={x:1110,y:495};break;
  }
  case'islands':{
   b+=rect(0,0,W,H,p.water);const islands=[{x:450,y:1000,rx:345,ry:290},{x:1200,y:850,rx:370,ry:320},{x:1200,y:340,rx:300,ry:220},{x:1900,y:1000,rx:355,ry:280}];
   for(const a of islands){walkAreas.push({kind:'ellipse',...a});b+=el(a.x+8,a.y+32,a.rx+8,a.ry,p.deep,.25)+el(a.x,a.y,a.rx,a.ry,p.shore)+el(a.x,a.y-7,a.rx-16,a.ry-14,p.land);}
   for(const q of[[680,905,250,120],[1450,935,220,120],[1140,480,120,190],[1830,430,140,420],[1730,130,520,490]]){walkAreas.push({kind:'rect',x:q[0],y:q[1],w:q[2],h:q[3]});b+=rect(...q,p.path,12,p.edge,3);}
   points={spawn:{x:360,y:1030},rest:{x:430,y:1120},shop:{x:560,y:1040},summon:{x:560,y:1230},story:[{x:1070,y:870},{x:1200,y:350},{x:1880,y:1000}],exit:{x:2130,y:1090}};main={x:1190,y:700};
   for(let i=0;i<37;i++){const x=80+(i*173)%2210,y=80+(i*131)%1430;b+=path(`M${x} ${y} q34 -5 68 0`,'none',p.wall,2,.18);}break;
  }
  case'forest':{
   road('M140 1000 Q540 1220 850 930 Q1160 600 1470 730 Q1900 930 2270 1190',120);road('M610 1400 Q780 1010 1260 800 Q1500 600 1510 200',80);
   for(const q of[{x:1100,y:420,rx:195,ry:135},{x:1450,y:1090,rx:195,ry:135},{x:630,y:1310,rx:130,ry:72}]){solids.push({kind:'ellipse',...q});b+=el(q.x,q.y,q.rx,q.ry,p.wash,.55);}
   points.story=[{x:850,y:850},{x:1320,y:630},{x:1860,y:1110}];main={x:1050,y:640};break;
  }
  case'harbor':{
   b+=rect(700,180,1100,1240,p.water);water.push({kind:'harbor'});for(const q of[[620,800,1270,160],[1150,810,180,470],[620,300,1240,130]])b+=rect(...q,p.wood,7,p.wall,3);
   for(let x=650;x<1850;x+=52)b+=path(`M${x} 810 V950 M${x} 307 V423`,'none',p.wall,2,.35);for(let y=840;y<1280;y+=48)b+=path(`M1155 ${y} H1325`,'none',p.wall,2,.35);
   points.story=[{x:700,y:880},{x:1230,y:1130},{x:1870,y:880}];points.summon={x:540,y:1270};points.exit={x:2150,y:1250};main={x:1210,y:700};break;
  }
  case'terrace':{
   points={spawn:{x:350,y:1330},rest:{x:470,y:1310},shop:{x:790,y:1330},summon:{x:1080,y:1340},story:[{x:690,y:1000},{x:1210,y:680},{x:1710,y:400}],exit:{x:2140,y:1010}};main={x:1190,y:370};
   for(const[y,gaps]of[[510,[[570,740],[1640,1800],[1915,2025]]],[840,[[1120,1300]]],[1160,[[600,780],[1810,1980]]]]){
    b+=rect(95,y+20,2210,235,p.path,8);let x=95;for(const[a,z]of[...gaps,[2305,2305]]){if(a>x)wall(x,y,a-x,24);if(z>a){b+=rect(a,y-35,z-a,105,p.path);for(let j=0;j<5;j++)b+=path(`M${a+2} ${y-30+j*22} H${z-2}`,'none',p.edge,2);}x=z;}
   }break;
  }
  case'vault':{
   room(170,160,2070,1300);for(let x=210;x<2200;x+=140)for(let y=200;y<1430;y+=140)b+=rect(x,y,120,120,p.paper,3,p.edge,1);
   wall(830,185,30,540);wall(830,940,30,495);wall(1540,185,30,420);wall(1540,850,30,585);wall(180,495,470,30);wall(1570,1070,370,30);
   points.story=[{x:650,y:950},{x:1120,y:450},{x:1870,y:1220}];points.summon={x:570,y:1270};main={x:1200,y:790};break;
  }
  default:road('M160 1000 Q1080 760 2240 1140',120);
 }
 // A small side chamber is deliberately optional. Its sole entrance is the door.
 const sealed=meta.mechanic&&meta.mechanic!=='none';
 if(sealed){room(1760,170,420,340);wall(1760,170,420,25);wall(1760,170,25,340);wall(2155,170,25,340);wall(1760,485,155,25);wall(2025,485,155,25);b+=path('M1798 215 H2138 M1798 465 H2138','none',p.gold,2,.4);}
 b+=rect(0,0,W,H,'url(#fiber)');
 const isWalkable=(x,y)=>{
  if(!Number.isFinite(x)||!Number.isFinite(y)||x<78||y<100||x>2322||y>1500)return false;
  if(meta.layout==='islands'&&!walkAreas.some(q=>q.kind==='rect'?insideRect(x,y,q):insideEllipse(x,y,q)))return false;
  for(const q of solids)if(q.kind==='rect'?insideRect(x,y,q):insideEllipse(x,y,q))return false;
  for(const q of water){if(q.kind==='river'){if(Math.abs(y-q.yy(x))<q.half&&!q.bridges.some(bx=>Math.abs(x-bx)<56))return false;}else if(q.kind==='harbor'){if(x>700&&x<1800&&y>180&&y<1420&&!((y>800&&y<960)||(y>300&&y<430)||(x>1150&&x<1330&&y>810&&y<1280)))return false;}else if(q.kind==='rect'?insideRect(x,y,q):insideEllipse(x,y,q))return false;}
  return true;
 };
 return{background:b,isWalkable,points,main,sealed,solids};
}

function safePoint(plan,point,used=[],margin=22){
 const free=(x,y)=>{if(!plan.isWalkable(x,y))return false;for(let i=0;i<12;i++){const a=i*Math.PI/6;if(!plan.isWalkable(x+Math.cos(a)*margin,y+Math.sin(a)*margin))return false;}return !used.some(p=>Math.hypot(p.x-x,p.y-y)<35);};
 if(free(point.x,point.y))return{...point};
 for(let radius=28;radius<700;radius+=28)for(let i=0;i<32;i++){const a=i*Math.PI/16,x=point.x+Math.cos(a)*radius,y=point.y+Math.sin(a)*radius;if(free(x,y))return{x,y};}
 return{...plan.points.spawn};
}

/** Build one world on demand. No full-world cache is retained by this module. */
export function makeExpandedScene(meta,kit){
 const p=P[meta.palette]||P.jade,plan=floorPlan(meta,p),props=[],random=rng(meta.seed||1),kind=motifKind(meta);
 const add=(image,x,y,scale=1,label='',solidRadius=null)=>{const m=image.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);const width=+m[1]*scale,height=+m[2]*scale;if(solidRadius===null)solidRadius=['旧匣','花叶','景中小物'].includes(label)?0:['草木','林木'].includes(label)?width*.065:Math.min(74,width*.22);props.push({id:`art-${props.length}`,x,y,width,height,svg:image,solidRadius,label});};
 const poiPoints=[];
 const take=point=>{const out=safePoint(plan,point,poiPoints);poiPoints.push(out);return out;};
 const spawn=take(plan.points.spawn);
 const pois=[
  {id:'rest',type:'rest',...take(plan.points.rest),name:meta.layout==='pool'?'岸边歇脚处':meta.category==='interior'?'窗边茶席':'行者茶席',glyph:'茶',description:'坐一会儿，让生命、灵力与同行字兵恢复。'},
  {id:'shop',type:'shop',...take(plan.points.shop),name:'随行书肆',glyph:'肆',description:'旅途中的补给与修习。'},
  {id:'summon',type:'summon',...take(plan.points.summon),name:'藏字小台',glyph:'召',description:'以一笔墨，邀一位新友同行。'},
  ...(meta.story?.beats||[0,1,2].map(i=>({id:'beat-'+i,title:meta.landmark,glyph:'记',lines:[meta.description]}))).map((beat,i)=>({id:'story-'+i,type:'story',...take(plan.points.story[i]),name:beat.title,glyph:beat.glyph||'问',description:beat.lines[0],storyBeat:beat,storyIndex:i,required:true})),
  {id:'chest-1',type:'chest',...take(plan.sealed?{x:1970,y:330}:{x:2090,y:430}),name:plan.sealed?'门后旧匣':'景中拾遗',glyph:'匣',description:'一份留给耐心行者的额外发现。',required:false},
  {id:'exit',type:'exit',...take(plan.points.exit),name:'下一程',glyph:'境',description:'把这一境的故事带往远方。'}
 ];
 const reserved=[...poiPoints,{...plan.main,r:160},{x:1970,y:420,r:280},{x:1825,y:645,r:120}];
 const canDecor=(x,y,r=80)=>!reserved.some(a=>Math.hypot(x-a.x,y-a.y)<(a.r||95)+r)&&plan.isWalkable(x,y);
 const interior=['hall','vault'].includes(meta.layout)||(meta.layout==='pool'&&!['onsen','firefly','fountain','greek'].includes(kind));
 // The main silhouette is named by the local story, not by a generic template.
 add(mainArt(meta,p,kit),plan.main.x,plan.main.y,1.35,meta.landmark);
 if(meta.layout==='pool'){
  for(const x of[790,1630])for(const y of[570,790,1010])add(furniture(p,'bench'),x,y,.48,'池畔长凳');
  add(building(p,'station'),460,380,.73,'更衣廊');
 }else if(meta.layout==='street'){
  for(const [x,y,k]of[[430,550,'market'],[1710,720,'shop'],[1030,1210,'house'],[2050,1380,'cafe']])add(building(p,k),x,y,.9,'临街人家');
 }else if(meta.layout==='harbor'){
  add(emblem(p,'ship'),965,1190,1.6,'泊舟');add(emblem(p,'ship'),1510,670,1.3,'远舟');add(building(p,'market'),430,450,1.05,'岸上客舍');
 }else if(interior){
  const secondary=kind==='detective'?'evidence':['school','classroom'].includes(kind)?'classroom':kind==='hospital'?'bed':kind==='bedroom'?'desk':kind==='cafe'?'counter':kind==='theatre'?'stage':kind==='alchemy'?'alchemy':kind==='loom'?'loom':kind==='palace'?'throne':'library';
  for(const [i,[x,y]]of[[490,460],[1840,825],[470,1300]].entries())if(canDecor(x,y,30)){
   const art=meta.category==='demon'?emblem(p,i===0?'skull':'crystal'):meta.category==='ghost'?emblem(p,i===1?'mask':'ghost'):kind==='bedroom'?furniture(p,i===1?'loom':'desk'):kind==='palace'?emblem(p,'lantern'):furniture(p,secondary);
   add(art,x,y,.78,'静物');
  }
  if(kind==='classroom')for(const[x,y]of[[950,790],[1430,900],[640,1110]])if(canDecor(x,y,30))add(furniture(p,'classroom'),x,y,.62,'课桌');
 }else if(meta.layout==='battlefield'){
  for(const[x,y]of[[570,560],[1560,1190],[1840,760]])add(emblem(p,'banner'),x,y,.8,'旧旌旗');add(kit.gate(p,true),430,360,1,'古道遗关');
 }else if(meta.layout==='courtyard'){
  add(kit.pavilion(p),500,430,1.05,'西廊');add(kit.pavilion(p),1790,1200,.84,'侧亭');
 }else if(meta.layout==='terrace'){
  add(kit.gate(p),1260,1050,.84,'登高石坊');add(emblem(p,kind==='torii'?'torii':'lantern'),1940,785,.8,'引路灯');
 }else if(meta.layout==='islands'){
  add(emblem(p,kind==='demon'?'portal':'crystal'),1880,1260,.9,'岛边灵石');add(kit.pavilion(p),1290,300,.88,'云上静亭');
 }
 if(interior)for(const[x,y]of[[340,745],[2020,1340]])if(canDecor(x,y,24))add(emblem(p,meta.category==='demon'?'crystal':'lantern'),x,y,.48,'角落小灯');
 // Compact scene-specific accents make neighbouring maps feel inhabited.
 const accent=kind==='rabbit'?'rabbit':kind==='zoo'?'fox':kind==='goblin'?'mushroom':kind==='ghost'?'ghost':kind==='demon'||kind==='skull'?'crystal':kind==='detective'?'clock':kind==='palace'?'lantern':kind==='ship'?'banner':kind==='torii'?'torii':null;
 if(accent){for(const[x,y]of[[970,1250],[1650,590],[2150,1330]])if(canDecor(x,y,35))add(emblem(p,accent),x,y,.55,'景中小物');}
 if(meta.id==='hundred-ghosts')for(const[x,y]of[[920,915],[1110,870],[1450,920],[1670,875],[1880,920]])add(emblem(p,'ghost'),x,y,.38,'景中小物');
 if(meta.id==='chibi-fire'){
  const flame=svg(90,135,el(45,125,34,7,p.wood,.18)+path('M45 121 Q8 105 15 75 Q26 91 27 52 Q54 29 48 8 Q92 52 74 78 Q93 107 45 121Z',p.flower)+path('M46 116 Q24 98 40 77 Q55 67 54 48 Q76 92 46 116Z',p.gold)+path('M46 111 Q36 96 48 83 Q61 104 46 111Z',p.wall));
  for(const[x,y]of[[1510,691],[1540,687],[966,1210]])add(flame,x,y,.7,'景中小物');
 }
 if(meta.category==='mystery'){
  const clue=svg(160,105,el(78,92,60,8,p.ink,.035)+path('M29 73 L64 62 L89 22 L116 37 L104 70 L138 84 M52 64 L44 37 L62 19 M86 73 L81 100','none',p.wall,4)+path('M128 78 V43 H154 L144 60 H128','none',p.gold,3));
  add(clue,1090,1080,.8,'景中小物');
 }
 // Repeated plants are deliberately sparse: the quiet floor is the play area.
 const edgeCandidates=[[170,410],[270,650],[130,1190],[290,1430],[570,1480],[980,1470],[1430,1450],[1740,1440],[2220,1450],[2290,1110],[2290,760],[2260,570],[1540,250],[520,290]];
 if(!interior)for(let i=0;i<edgeCandidates.length;i++){
  let[x,y]=edgeCandidates[i];x+=(random()-.5)*55;y+=(random()-.5)*50;if(!canDecor(x,y,35))continue;
  const tree=meta.category==='japan'||meta.palette==='rose'?kit.blossom:meta.category==='demon'||meta.category==='ghost'?kit.pine:meta.category==='immortal'?kit.bamboo:kit.broadleaf;
  add(tree(p),x,y,.67+random()*.22,'草木');
 }
 if(meta.layout==='forest')for(const[x,y]of[[970,480],[1110,480],[1510,1150],[1340,1120],[650,1360]])add(kind==='rabbit'?kit.broadleaf(p):kit.bamboo(p),x,y,.9,'林木');
 if(meta.layout==='garden')for(const[x,y]of[[520,640],[740,620],[1480,1180],[1780,810]])add(kit.lotusPatch(p),x,y,.9,'花叶');
 for(const poi of pois){if(poi.type==='chest')add(kit.chest(p),poi.x,poi.y-12,.76,'旧匣');else if(poi.type==='rest')add(interior?furniture(p,'cafe'):kit.pavilion(p),poi.x+25,poi.y-76,.6,'茶席');else if(poi.type==='summon')add(kit.monument(p,meta.category==='immortal'?'star':'stone'),poi.x+15,poi.y-55,.48,'字台');}
 // Obstacles are logical and rendered by the engine, not baked into scenery.
 const obstacles=plan.sealed?[{id:'sealed-door',type:'door',name:meta.mechanic==='switch'?'机关封门':'闭合旧门',glyph:'门',x:1970,y:500,width:110,height:140,hp:90,maxHp:90,block:{x:1915,y:475,w:110,h:50}}]:[];
 const mechanisms=meta.mechanic==='switch'?[{id:'door-switch',type:'switch',name:'开门机关',glyph:'机',...safePoint(plan,{x:1825,y:645}),opens:['sealed-door'],description:'轻拨机关，听见门轴缓缓转动。'}]:[];
 const buckets=new Map(),cell=160,cols=16;
 for(const o of props)if(o.solidRadius>0){const q={x:o.x,y:o.y-8,rx:o.solidRadius,ry:Math.max(8,o.solidRadius*.42)};for(let x=Math.floor((q.x-q.rx)/cell);x<=Math.floor((q.x+q.rx)/cell);x++)for(let y=Math.floor((q.y-q.ry)/cell);y<=Math.floor((q.y+q.ry)/cell);y++){const key=x+y*cols;if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(q);}}
 const isWalkable=(x,y)=>{if(!plan.isWalkable(x,y))return false;const nearby=buckets.get(Math.floor(x/cell)+Math.floor(y/cell)*cols);return !nearby?.some(o=>insideEllipse(x,y,o));};
 const finalPlan={...plan,isWalkable};Object.assign(spawn,safePoint(finalPlan,spawn));for(const poi of pois)Object.assign(poi,safePoint(finalPlan,poi));for(const mechanism of mechanisms)Object.assign(mechanism,safePoint(finalPlan,mechanism));
 const enemySpawns=[];if(!meta.peaceful){const candidates=[{x:1050,y:1000},{x:1450,y:850},{x:1900,y:1000}];for(let i=0;i<3;i++){const point=safePoint(finalPlan,candidates[i],[...pois,...enemySpawns],25);enemySpawns.push({id:'e'+i,...point,glyph:meta.enemyGlyphs[i%meta.enemyGlyphs.length]||'影',boss:false});}}
 return{id:meta.id,...meta,width:W,height:H,backgroundSvg:svg(W,H,plan.background),props,spawn,pois,enemySpawns,isWalkable,palette:p,obstacles,mechanisms,layout:meta.layout,story:meta.story,category:meta.category};
}

/** A small view of the actual floor plan, with only its strongest silhouettes. */
export function expandedThumbnail(meta,kit){
 const scene=makeExpandedScene(meta,kit),p=scene.palette;
 const featured=scene.props.slice(0,24).sort((a,b)=>a.y-b.y);
 return svg(400,230,`<rect width="400" height="230" fill="${p.paper}"/><svg x="0" y="-7" width="400" height="267" viewBox="0 0 2400 1600">${inner(scene.backgroundSvg)}${featured.map(o=>embed(o.svg,o.x-o.width/2,o.y-o.height,o.width,o.height)).join('')}</svg><path d="M0 219 H400" stroke="${p.wall}" stroke-width="24" opacity=".18"/>`);
}
