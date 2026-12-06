/** Curated words and their component-derived statistics. No runtime or network dependencies. */
const split = text => text.trim().split(/\s+/u).filter(Boolean);
const unique = values => [...new Set(values)];
const han = /^[\p{Script=Han}]+$/u;
export const WORD_RECIPE_VERSION = 1;
export const MAX_WORD_LENGTH = 6;
export const WORD_STAT_RULE = '生命取组成字的平均值并增加少量凝聚，攻击、范围和速度取均值；品质只带来有限加成。';

export const WORD_THEMES = [
  ['word-west','西行取经','prosperity','游','journey-west','#b99a6c','流沙与云山之间，师徒、法器与妖王化成整词同行。','孙悟空 猪八戒 沙悟净 唐三藏 白龙马 齐天大圣 金箍棒 紧箍咒 筋斗云 火焰山 芭蕉扇 牛魔王 铁扇公主 红孩儿 女儿国 通天河 流沙河 花果山 水帘洞 太上老君 六耳猕猴 白骨精 盘丝洞 雷音寺'],
  ['word-three-kingdoms','三国风云','prosperity','将','three-kingdoms','#ab7f6c','旗影与江风里的英雄、计策和名器，各自成为完整字兵。','刘备 关羽 张飞 曹操 孙权 诸葛亮 赵云 黄忠 马超 黄盖 周瑜 鲁肃 司马懿 陆逊 桃园结义 赤壁东风 青龙偃月刀 丈八蛇矛 白马银枪 出师表 空城计 八阵图 卧龙 凤雏'],
  ['word-colors','丹青百色','glory','彩','colors','#ad8c9c','把矿石、花瓣和天光的颜色，收成一方轻盈的色谱。','朱红 橘黄 鹅黄 藤黄 草绿 松绿 碧青 湖蓝 靛蓝 藏青 绛紫 藕粉 胭脂 雪白 象牙白 珍珠白 墨黑 黛青 赭石 琥珀 松烟 石青 石绿 月白'],
  ['word-youkai','百鬼异闻','prosperity','妖','youkai','#91869b','灯影下的山精、怪谈与夜行客，带着各自的名字现身。','狐妖 河童 雪女 天狗 山魈 鬼火 猫又 雨女 灯笼鬼 纸伞妖 百目鬼 独眼鬼 画皮 夜叉 魑魅 魍魉 狐嫁 百鬼夜行 无面客 青灯客 镜中人 魅影 夜行者 纸灯魂'],
  ['word-kitchen','锅碗瓢盆','glory','锅','kitchen','#bd9b77','烟火气落在普通器皿上，小小厨房也能组成一支队伍。','铁锅 砂锅 蒸笼 汤勺 漏勺 饭碗 茶碗 瓷盘 木盆 水瓢 砧板 菜刀 筷子 竹篮 陶罐 水壶 锅盖 围裙 擀面杖 调料瓶 饭盒 炉灶 蒜臼 煎锅'],
  ['word-seasons','四时花信','glory','时','seasons','#aeb78d','春芽、夏荫、秋实与冬雪，随四时往来轻轻落笔。','春分 谷雨 立夏 小满 夏至 大暑 白露 秋分 寒露 霜降 立冬 小雪 冬至 大寒 春芽 夏荫 秋实 冬雪 花信 麦浪 稻香 霜叶 暖阳 新岁'],
  ['word-celestial','星河天象','prosperity','星','celestial','#8998ad','仰望月相、星宿与漫长光路，让天幕中的名字落到脚边。','星河 银河 月轮 新月 满月 弦月 彗星 流星 星云 星尘 极光 日晕 月晕 北斗 南斗 启明 长庚 辰星 荧惑 太白 天狼 紫微 天枢 天璇'],
  ['word-mountains','山川清游','glory','川','mountains','#86a797','一重山、一湾水、一段古道，都能凝成可同行的词。','山水 青山 远山 群峰 云岭 石壁 峡谷 山涧 瀑布 深潭 清溪 江河 湖泊 湿地 沙洲 海岸 古道 峰回 路转 后山 溪桥 野渡 高原 山岚'],
  ['word-ocean','海国拾贝','glory','海','ocean','#81a7ad','潮汐、海草与水族在浅蓝光影中相逢，捎来远海的消息。','海风 潮汐 浪花 珊瑚 海葵 水母 海星 海胆 扇贝 牡蛎 珍珠 海螺 鲸鱼 海豚 飞鱼 鲨鱼 鳐鱼 海马 章鱼 墨鱼 海龟 海草 盐花 灯塔'],
  ['word-flowers','花木成诗','glory','花','flowers','#bb98a0','花枝、药草和庭院香气，收进一册柔软的花木词谱。','桃花 杏花 梨花 樱花 荷花 桂花 梅花 兰花 菊花 牡丹 芍药 海棠 茉莉 蔷薇 木槿 紫藤 迎春 玉兰 昙花 水仙 桔梗 风信子 勿忘我 金银花'],
  ['word-forest','林间生灵','glory','林','forest','#8fa889','林地里有轻巧脚印，也有安静守候；每个名字各有步调。','白兔 松鼠 野狼 山猫 赤狐 梅花鹿 刺猬 水獭 棕熊 熊猫 金丝猴 穿山甲 小浣熊 狐獴 山羊 野猪 猎犬 灵猫 雪豹 驯鹿 林鹿 小鹿 竹影 菌菇'],
  ['word-birds','飞羽长歌','glory','羽','birds','#8fa7aa','飞羽划过苇岸与晴空，远行的字带着不同的翅声。','白鹤 丹顶鹤 青鹭 白鹭 翠鸟 黄鹂 喜鹊 杜鹃 山雀 麻雀 燕子 雨燕 海鸥 信鸽 孔雀 鹦鹉 猫头鹰 啄木鸟 鸳鸯 天鹅 鸿雁 鹰隼 百灵 夜莺'],
  ['word-insects','微光虫语','glory','萤','insects','#a4ae85','草尖与夜露间的微小同伴，组成一卷有光的夏夜。','蝴蝶 蜜蜂 萤火虫 蝉鸣 蜻蜓 螳螂 蚂蚁 蟋蟀 蝈蝈 蚱蜢 瓢虫 天牛 金龟子 独角仙 蛾子 草蛉 竹节虫 蜜蜡 蚕茧 蚁巢 蜂巢 蝶翼 虫鸣 蛛网'],
  ['word-food','人间烟火','glory','食','food','#c5a083','街边的热汤与家中的饭香，让远行有了一顿饭的温度。','米饭 粥汤 馒头 包子 饺子 馄饨 面条 米粉 烧饼 锅贴 粽子 月饼 汤圆 豆腐 豆浆 糯米 糖葫芦 桂花糕 荷叶饭 云吞面 阳春面 蛋花汤 酸梅汤 栗子'],
  ['word-tea','茶香小坐','glory','茶','tea','#a4ad8e','一盏茶、一缕香、一扇临水的窗，留给行者片刻清静。','绿茶 红茶 白茶 乌龙 普洱 龙井 碧螺春 铁观音 银针 茉莉茶 花茶 茶盏 茶匙 茶筅 茶炉 茶席 竹帘 香篆 沉香 檀香 松烟墨 清泉 茶烟 临窗'],
  ['word-crafts','百工造物','glory','匠','crafts','#b29c7d','木、陶、纸与金属经过双手，成为可以长久使用的小物。','木匠 陶匠 织工 绣娘 雕版 木刻 竹编 藤编 剪纸 皮影 漆器 瓷器 青花 铜镜 银簪 玉佩 纺车 梭子 刨刀 凿子 墨斗 量尺 榫卯 螺钿'],
  ['word-music','丝竹清音','prosperity','琴','music','#b19c91','丝弦和竹管的回声，化成轻重分明的同行之声。','古琴 古筝 琵琶 二胡 笛子 箫声 唢呐 笙歌 阮琴 月琴 三弦 扬琴 编钟 编磬 木鱼 铜锣 堂鼓 腰鼓 节拍 和弦 清音 余韵 高山流水 阳春白雪'],
  ['word-school','学堂春早','glory','学','school','#a8ae92','教室、纸页和放学路上的小物，也有各自明亮的名字。','书生 学堂 教室 黑板 粉笔 课桌 书包 铅笔 橡皮 尺子 圆规 书签 笔记 字帖 课本 字典 作文 试卷 地球仪 望远镜 显微镜 三角尺 图书馆 风铃'],
  ['word-city','城市漫步','glory','城','city','#98aaa6','电车、街角和屋顶花园，在城市的小小空隙里缓步同行。','电车 地铁 站台 路灯 信箱 邮局 车票 雨衣 雨伞 单车 长椅 天桥 巷口 橱窗 钟楼 喷泉 花店 书店 影院 公园 游泳馆 水族馆 动物园 天文台'],
  ['word-detective','案卷迷踪','prosperity','案','detective','#8f9caa','一枚足迹、一段证词、一张旧票，拼出线索背后的名字。','侦探 线索 证词 证物 足迹 指纹 密室 暗门 钥匙 怀表 信笺 便条 档案 证人 口供 暗号 封蜡 密码 放大镜 录音机 打字机 火漆印 未寄信 脚步声'],
  ['word-immortal','仙山问道','prosperity','仙','immortal','#94aaa0','洞天、灵药与修行器物随云起落，凝成山中小小神通。','修仙 灵根 灵气 灵石 仙鹤 飞剑 剑阵 丹炉 丹药 药谷 洞天 福地 玉简 符箓 灵舟 云海 仙山 灵兽 雷劫 归元 筑基 金丹 元婴 御剑'],
  ['word-court','宫阙旧梦','prosperity','宫','court','#b7a27e','宫门与庭径深处，器物和旧梦一同收进金色书页。','宫廷 宫阙 殿阁 朝堂 御苑 御座 屏风 宫灯 冠冕 玉玺 金印 奏章 诏书 侍卫 宫女 女官 乐师 史官 尚书 宰相 将军 太傅 珠帘 玉阶'],
  ['word-wuxia','江湖侠影','prosperity','侠','wuxia','#9b9f87','剑客、山贼与风中的斗笠，各自走进江湖的长路。','剑客 侠客 刀客 镖师 山贼 匪寇 捕快 游侠 书剑 斗笠 蓑衣 酒旗 客栈 驿站 青锋 长剑 短刀 双刀 长枪 弓箭 轻功 剑气 义气 萍踪'],
  ['word-beasts','山海异兽','prosperity','麟','beasts','#9aa894','传说中的鳞羽与远古山海，在留白中显出温柔轮廓。','青龙 白虎 朱雀 玄武 麒麟 凤凰 鲲鹏 应龙 烛龙 饕餮 穷奇 梼杌 混沌 狻猊 狴犴 睚眦 赑屃 貔貅 白泽 毕方 夔牛 螣蛇 九尾狐 三足乌'],
  ['word-festival','岁时灯会','prosperity','灯','festival','#bd9a86','灯火、纸鸢和街巷的笑声，把平常日子折成值得记住的一页。','元宵 花灯 灯谜 灯会 春联 年画 福字 红绳 香囊 龙舟 艾草 菖蒲 纸鸢 风筝 烟花 花火 灯笼 莲灯 花车 彩旗 醒狮 舞龙 重阳 七夕'],
  ['word-weather','风雨晴岚','glory','云','weather','#92a9ab','晴光、细雨和山间气息都有形状，也有自己的行走节奏。','晴空 晨雾 晚霞 朝霞 彩虹 细雨 春雨 阵雨 暴雨 雷雨 雷电 闪电 冰雹 雪花 霜华 雾凇 露珠 清风 海风 山风 云影 积云 卷云 风暴'],
  ['word-journey','行旅千里','glory','舟','journey','#b6aa8c','桥、舟与随身行囊，把很远的地方接成可以走到的路。','行者 旅人 行囊 地图 罗盘 远行 归途 渡口 小舟 木桥 石桥 栈道 马车 驼铃 鞋履 帐篷 营火 水袋 口粮 路标 里程 烽烟 驿道 千里'],
  ['word-dreams','镜中幻境','prosperity','梦','dreams','#a99db2','梦与倒影化作薄薄的字，陪你经过不必急着解释的景色。','梦境 幻境 倒影 镜花 水月 浮光 流影 晨星 夜色 薄暮 幽梦 梦蝶 云梦 雾海 光尘 纸船 秘语 回声 梦游 星门 空想 梦铃 月影 流光']
].map(([id,name,category,emblem,coverTheme,accent,description,words])=>Object.freeze({id,name,category,emblem,coverTheme,accent,description,words:split(words)}));

// Ordinary characters used for free composition and optional story encounters.
// Each group is a curated piece of everyday vocabulary, not a generated Unicode range.
const COMMON_COMPONENTS = `
一二三四五六七八九十百千万两半个多少几双对群队批片块条只座间张本册幅段句声阵缕枚束件份次回
人山水日月天地上下左右东西南北前后里外中大小高低远近长短深浅宽窄轻重快慢早晚新旧真假明暗冷暖清静动开合去来行走跑跳游飞坐立看听说问答想梦写读画唱笑哭等寻记忘回归往返
匪寇贼盗奸伪诈案证据索迹审疑谜解锁钥匙门窗墙瓦梁栋阶梯廊厅室厨床柜桌椅几凳帘帐枕褥被毯灯烛瓶盏杯碟盘盆锅碗瓢勺刀叉筷碾磨筛箩篮篓箱盒袋包囊
灯兔琴医邮鹤竹影书生纸鸢夜行者剑客野狼花狐妖灵旅桥舟山贼大批
铅笔橡皮铰剪胶水订钉夹卷轴尺规薄簿账票签贴印章封寄送接取采摘捡拾拾掇洗晒煮蒸煎炒炸炖烤酿缝织绣染锻铸雕琢磨编绑结拆砌搭修补种育浇灌耕耘收储藏
虾蟹螺贝鲤鲫鲈鳟鳗鳕鲸鲨豚鹦鹉鸽鸥鹭鹊鹃鹂鹤鹫鹞鸢鹚鸬鹮鹳鹬鹧鸪雉鹑鹌鸨鸵鸮燕雀雁鹅鸭鸡牛羊猪猫犬兔鼠猴狐獾獭貂狸猞猁狍麂麋骆驼骡驴象犀豹狮虎熊狼
萝卜白菜菠菜芹菜芥菜苋菜韭菜茄瓜豆荚葫芦番茄辣椒香菜荠菜莴苣芦笋莲藕茭白芋薯葱姜蒜葵黍稷麦稻粱粟黏黍苞籽穗秧茎叶芽蕊萼根枝干棵丛株朵瓣蓓蕾
苹果香蕉葡萄柠檬橘柑橙柚桃李杏梅梨枣栗榛核桔枇杷樱莓桑椹荔枝龙眼橄榄椰芒榴柿枳檎槟榔枸杞槐柳杨榆榉桦桐梓杉柏松樟楠楝梧桉梣枞桧桫椤蕨苔藓藻菌蘑菇笋笙箫篪埙
纱绸缎锦绫绢绒毡呢棉麻丝绉绮缂绯绛绀绡缇缥缃缁缬绦绣缨缕缎缝袖襟领裙袍衫衣裤裳袄袈裟衾褂靴鞋履袜巾帕绢冠冕帽盔甲胄盾鞍辔缰缨
锅碗瓢盆米盐糖醋酱油芝麻胡椒八角茴香桂皮草果丁香豆蔻肉桂芥末薄荷陈皮枸杞麦芽冰糖蜂蜜乳酪奶油奶酥豆腐豆豉麸糠糟酵酪饴馍馒饼糕饺饯馄饨粽饴粥糜羹汤羔肴膳宴席
`;

const hash = text => Array.from(text).reduce((value,c)=>((value*33)^c.codePointAt(0))>>>0,5381);
const clamp = (n,min,max)=>Math.min(max,Math.max(min,n));
export function normalizeUnitText(text){return typeof text==='string'?text.trim().normalize('NFC'):'';}
export function validUnitText(text,min=1,max=MAX_WORD_LENGTH){return typeof text==='string'&&han.test(text)&&Array.from(text).length>=min&&Array.from(text).length<=max;}

export function buildLexicon(originalRoster,originalPools,profiles,ranks){
  const original = new Map(originalRoster.map(c=>[c.glyph,c]));
  const oldPoolGlyphs = Object.values(originalPools).flatMap(pool=>pool.glyphs||pool.groups?.flatMap(group=>group.glyphs)||[]);
  const curatedWords = unique(WORD_THEMES.flatMap(theme=>theme.words));
  const components = unique([...oldPoolGlyphs,...Array.from(curatedWords.join('')),...Array.from(COMMON_COMPONENTS.replace(/\s/g,''))]);
  const newSingles=components.filter(glyph=>validUnitText(glyph,1,1)&&!original.has(glyph)).map(glyph=>{
    const code=hash(glyph),roll=code%100,rank=ranks[roll<58?0:roll<87?1:roll<98?2:3],stats=profiles[rank][code%profiles[rank].length];
    return Object.freeze({glyph,name:glyph,rank,...stats,theme:'word-components'});
  });
  const roster=Object.freeze([...originalRoster,...newSingles]);
  const singleIndex=new Map(roster.map(card=>[card.glyph,card]));
  function wordCharacter(text,rank){
    const glyph=normalizeUnitText(text),letters=Array.from(glyph);
    if(!validUnitText(glyph,2,MAX_WORD_LENGTH)||letters.some(c=>!singleIndex.has(c)))return null;
    const parts=letters.map(c=>singleIndex.get(c));
    const average=key=>parts.reduce((sum,c)=>sum+c[key],0)/parts.length;
    const selectedRank=ranks.includes(rank)?rank:ranks[clamp(Math.round(parts.reduce((sum,c)=>sum+ranks.indexOf(c.rank),0)/parts.length),0,3)];
    const tier=ranks.indexOf(selectedRank);
    return Object.freeze({glyph,name:glyph,rank:selectedRank,hp:clamp(Math.round(average('hp')+Math.min(8,2+letters.length)+tier*2),10,84),atk:clamp(Math.round(average('atk')+tier*.25),1,9),range:clamp(Math.round(average('range')),1,9),speed:clamp(Math.round(average('speed')),1,9),kind:'word',components:Object.freeze(letters),recipeVersion:WORD_RECIPE_VERSION,theme:'words'});
  }
  const words=Object.freeze(curatedWords.map(glyph=>wordCharacter(glyph)));
  const wordIndex=new Map(words.map(card=>[card.glyph,card]));
  const pools=Object.fromEntries(WORD_THEMES.map(theme=>{
    const glyphs=unique(Array.from(theme.words.join('')));
    return[theme.id,Object.freeze({...theme,kicker:theme.name+' · 字词同游',source:'mixed',isNew:true,glyphs:Object.freeze(glyphs),words:Object.freeze(theme.words),wordChance:.48,rates:Object.freeze(theme.category==='glory'?[60,28,10,2]:[18,38,30,14]),cost:Object.freeze(theme.category==='glory'?{glory:1}:{prosperity:2})})];
  }));
  function getUnit(text,collection=[]){
    const glyph=normalizeUnitText(text);if(!validUnitText(glyph))return null;
    const owned=collection.find(card=>card?.glyph===glyph);
    if(Array.from(glyph).length===1)return owned||singleIndex.get(glyph)||null;
    return owned?wordCharacter(glyph,owned.rank):wordIndex.get(glyph)||wordCharacter(glyph);
  }
  return{roster,words,pools:Object.freeze(pools),wordCharacter,getUnit};
}
