import { buildLexicon } from './lexicon.js';
// Preserved from the original 字海逃亡 source. Theme data and chapter text are unchanged.
export const ORIGINAL_ROSTER = [
  {
    "glyph": "逃",
    "name": "逃",
    "rank": "精",
    "hp": 41,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "人",
    "name": "行路人",
    "rank": "凡",
    "hp": 19,
    "atk": 1,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "山",
    "name": "山",
    "rank": "精",
    "hp": 34,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "水",
    "name": "水",
    "rank": "凡",
    "hp": 19,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "木",
    "name": "木",
    "rank": "精",
    "hp": 34,
    "atk": 3,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "风",
    "name": "风",
    "rank": "凡",
    "hp": 12,
    "atk": 3,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "火",
    "name": "火",
    "rank": "精",
    "hp": 19,
    "atk": 5,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "兵",
    "name": "兵",
    "rank": "精",
    "hp": 41,
    "atk": 3,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "石",
    "name": "石",
    "rank": "头领",
    "hp": 56,
    "atk": 3,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "美",
    "name": "美",
    "rank": "精",
    "hp": 27,
    "atk": 5,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "虎",
    "name": "虎",
    "rank": "精",
    "hp": 41,
    "atk": 5,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "河",
    "name": "河",
    "rank": "精",
    "hp": 41,
    "atk": 3,
    "range": 4,
    "speed": 1
  },
  {
    "glyph": "雷",
    "name": "雷",
    "rank": "头领",
    "hp": 41,
    "atk": 6,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "剑",
    "name": "剑",
    "rank": "精",
    "hp": 34,
    "atk": 6,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "影",
    "name": "影",
    "rank": "头领",
    "hp": 34,
    "atk": 5,
    "range": 4,
    "speed": 5
  },
  {
    "glyph": "龙",
    "name": "龙",
    "rank": "头领",
    "hp": 63,
    "atk": 6,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "凰",
    "name": "凰",
    "rank": "头领",
    "hp": 56,
    "atk": 6,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "土",
    "name": "土",
    "rank": "精",
    "hp": 41,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "草",
    "name": "草",
    "rank": "凡",
    "hp": 19,
    "atk": 1,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "花",
    "name": "花",
    "rank": "凡",
    "hp": 19,
    "atk": 1,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "月",
    "name": "月",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "林",
    "name": "林",
    "rank": "精",
    "hp": 34,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "田",
    "name": "田",
    "rank": "精",
    "hp": 34,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "盾",
    "name": "盾",
    "rank": "精",
    "hp": 48,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "弓",
    "name": "弓",
    "rank": "精",
    "hp": 19,
    "atk": 3,
    "range": 4,
    "speed": 1
  },
  {
    "glyph": "舟",
    "name": "舟",
    "rank": "精",
    "hp": 27,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "信",
    "name": "信",
    "rank": "精",
    "hp": 19,
    "atk": 3,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "兄",
    "name": "兄",
    "rank": "精",
    "hp": 34,
    "atk": 3,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "弟",
    "name": "弟",
    "rank": "精",
    "hp": 27,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "狼",
    "name": "狼",
    "rank": "精",
    "hp": 34,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "追",
    "name": "追",
    "rank": "精",
    "hp": 27,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "刀",
    "name": "刀",
    "rank": "精",
    "hp": 27,
    "atk": 5,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "拦",
    "name": "拦",
    "rank": "精",
    "hp": 41,
    "atk": 3,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "伏",
    "name": "伏",
    "rank": "精",
    "hp": 34,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "哨",
    "name": "哨",
    "rank": "精",
    "hp": 19,
    "atk": 3,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "老",
    "name": "老",
    "rank": "精",
    "hp": 41,
    "atk": 3,
    "range": 4,
    "speed": 1
  },
  {
    "glyph": "勇",
    "name": "勇",
    "rank": "精",
    "hp": 34,
    "atk": 5,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "阵",
    "name": "阵",
    "rank": "头领",
    "hp": 56,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "鹰",
    "name": "鹰",
    "rank": "精",
    "hp": 19,
    "atk": 5,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "救",
    "name": "救",
    "rank": "精",
    "hp": 41,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "明",
    "name": "明",
    "rank": "精",
    "hp": 34,
    "atk": 5,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "将",
    "name": "将",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "箭",
    "name": "箭",
    "rank": "精",
    "hp": 34,
    "atk": 5,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "御",
    "name": "御",
    "rank": "头领",
    "hp": 63,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "烈",
    "name": "烈",
    "rank": "头领",
    "hp": 41,
    "atk": 6,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "豹",
    "name": "豹",
    "rank": "精",
    "hp": 34,
    "atk": 5,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "锋",
    "name": "锋",
    "rank": "精",
    "hp": 34,
    "atk": 6,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "天",
    "name": "天",
    "rank": "头领",
    "hp": 63,
    "atk": 6,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "神",
    "name": "神",
    "rank": "头领",
    "hp": 56,
    "atk": 6,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "光",
    "name": "光",
    "rank": "头领",
    "hp": 41,
    "atk": 6,
    "range": 4,
    "speed": 5
  },
  {
    "glyph": "凤",
    "name": "凤",
    "rank": "头领",
    "hp": 56,
    "atk": 6,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "梦",
    "name": "梦",
    "rank": "头领",
    "hp": 48,
    "atk": 6,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "海",
    "name": "海",
    "rank": "域主",
    "hp": 70,
    "atk": 6,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "星",
    "name": "星",
    "rank": "头领",
    "hp": 48,
    "atk": 6,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "云",
    "name": "云",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "雨",
    "name": "雨",
    "rank": "凡",
    "hp": 19,
    "atk": 1,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "雪",
    "name": "雪",
    "rank": "凡",
    "hp": 5,
    "atk": 1,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "冰",
    "name": "冰",
    "rank": "凡",
    "hp": 27,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "门",
    "name": "门",
    "rank": "精",
    "hp": 34,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "车",
    "name": "车",
    "rank": "凡",
    "hp": 19,
    "atk": 1,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "竹",
    "name": "竹",
    "rank": "凡",
    "hp": 19,
    "atk": 1,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "金",
    "name": "金",
    "rank": "精",
    "hp": 48,
    "atk": 3,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "玉",
    "name": "玉",
    "rank": "精",
    "hp": 19,
    "atk": 3,
    "range": 4,
    "speed": 1
  },
  {
    "glyph": "鸟",
    "name": "鸟",
    "rank": "凡",
    "hp": 5,
    "atk": 3,
    "range": 4,
    "speed": 5
  },
  {
    "glyph": "鱼",
    "name": "鱼",
    "rank": "精",
    "hp": 27,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "马",
    "name": "马",
    "rank": "精",
    "hp": 19,
    "atk": 3,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "枪",
    "name": "枪",
    "rank": "精",
    "hp": 34,
    "atk": 5,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "斧",
    "name": "斧",
    "rank": "精",
    "hp": 41,
    "atk": 5,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "网",
    "name": "网",
    "rank": "凡",
    "hp": 12,
    "atk": 5,
    "range": 4,
    "speed": 1
  },
  {
    "glyph": "兽",
    "name": "兽",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "霜",
    "name": "霜",
    "rank": "头领",
    "hp": 41,
    "atk": 5,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "岚",
    "name": "岚",
    "rank": "精",
    "hp": 12,
    "atk": 5,
    "range": 4,
    "speed": 5
  },
  {
    "glyph": "玄",
    "name": "玄",
    "rank": "头领",
    "hp": 56,
    "atk": 5,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "戟",
    "name": "戟",
    "rank": "头领",
    "hp": 48,
    "atk": 6,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "矛",
    "name": "矛",
    "rank": "精",
    "hp": 34,
    "atk": 6,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "帝",
    "name": "帝",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "虹",
    "name": "虹",
    "rank": "域主",
    "hp": 63,
    "atk": 6,
    "range": 4,
    "speed": 5
  },
  {
    "glyph": "极",
    "name": "极",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "谷",
    "name": "谷",
    "rank": "精",
    "hp": 27,
    "atk": 1,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "叶",
    "name": "叶",
    "rank": "凡",
    "hp": 19,
    "atk": 1,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "桥",
    "name": "桥",
    "rank": "精",
    "hp": 41,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "灯",
    "name": "灯",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "虫",
    "name": "虫",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "鹿",
    "name": "鹿",
    "rank": "精",
    "hp": 34,
    "atk": 3,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "狐",
    "name": "狐",
    "rank": "凡",
    "hp": 19,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "蛇",
    "name": "蛇",
    "rank": "精",
    "hp": 19,
    "atk": 3,
    "range": 4,
    "speed": 1
  },
  {
    "glyph": "龟",
    "name": "龟",
    "rank": "精",
    "hp": 48,
    "atk": 1,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "熊",
    "name": "熊",
    "rank": "头领",
    "hp": 56,
    "atk": 3,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "牛",
    "name": "牛",
    "rank": "精",
    "hp": 34,
    "atk": 5,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "燕",
    "name": "燕",
    "rank": "精",
    "hp": 19,
    "atk": 3,
    "range": 4,
    "speed": 5
  },
  {
    "glyph": "琴",
    "name": "琴",
    "rank": "精",
    "hp": 19,
    "atk": 3,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "鹤",
    "name": "鹤",
    "rank": "精",
    "hp": 34,
    "atk": 5,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "狮",
    "name": "狮",
    "rank": "头领",
    "hp": 56,
    "atk": 5,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "璧",
    "name": "璧",
    "rank": "精",
    "hp": 27,
    "atk": 3,
    "range": 4,
    "speed": 5
  },
  {
    "glyph": "霆",
    "name": "霆",
    "rank": "精",
    "hp": 27,
    "atk": 6,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "狙",
    "name": "狙",
    "rank": "精",
    "hp": 19,
    "atk": 5,
    "range": 4,
    "speed": 5
  },
  {
    "glyph": "犀",
    "name": "犀",
    "rank": "头领",
    "hp": 70,
    "atk": 5,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "斩",
    "name": "斩",
    "rank": "精",
    "hp": 34,
    "atk": 6,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "麟",
    "name": "麟",
    "rank": "域主",
    "hp": 70,
    "atk": 6,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "烛",
    "name": "烛",
    "rank": "头领",
    "hp": 48,
    "atk": 8,
    "range": 4,
    "speed": 3
  },
  {
    "glyph": "守",
    "name": "守",
    "rank": "头领",
    "hp": 70,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "策",
    "name": "策",
    "rank": "精",
    "hp": 5,
    "atk": 8,
    "range": 1,
    "speed": 10
  },
  {
    "glyph": "卫",
    "name": "卫",
    "rank": "域主",
    "hp": 70,
    "atk": 1,
    "range": 10,
    "speed": 1
  },
  {
    "glyph": "谋",
    "name": "谋",
    "rank": "凡",
    "hp": 5,
    "atk": 1,
    "range": 1,
    "speed": 10
  },
  {
    "glyph": "刺",
    "name": "刺",
    "rank": "精",
    "hp": 5,
    "atk": 8,
    "range": 10,
    "speed": 1
  },
  {
    "glyph": "护",
    "name": "护",
    "rank": "精",
    "hp": 5,
    "atk": 1,
    "range": 10,
    "speed": 10
  },
  {
    "glyph": "驭",
    "name": "驭",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "驱",
    "name": "驱",
    "rank": "凡",
    "hp": 5,
    "atk": 8,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "战",
    "name": "战",
    "rank": "凡",
    "hp": 5,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "游",
    "name": "游",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 10,
    "speed": 10
  },
  {
    "glyph": "安",
    "name": "安",
    "rank": "凡",
    "hp": 6,
    "atk": 2,
    "range": 1,
    "speed": 6
  },
  {
    "glyph": "宁",
    "name": "宁",
    "rank": "凡",
    "hp": 5,
    "atk": 3,
    "range": 4,
    "speed": 2
  },
  {
    "glyph": "乐",
    "name": "乐",
    "rank": "凡",
    "hp": 8,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "速",
    "name": "速",
    "rank": "凡",
    "hp": 6,
    "atk": 6,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "捷",
    "name": "捷",
    "rank": "凡",
    "hp": 23,
    "atk": 3,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "跃",
    "name": "跃",
    "rank": "凡",
    "hp": 6,
    "atk": 1,
    "range": 4,
    "speed": 1
  },
  {
    "glyph": "翔",
    "name": "翔",
    "rank": "凡",
    "hp": 6,
    "atk": 8,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "隐",
    "name": "隐",
    "rank": "凡",
    "hp": 10,
    "atk": 3,
    "range": 6,
    "speed": 2
  },
  {
    "glyph": "迹",
    "name": "迹",
    "rank": "凡",
    "hp": 13,
    "atk": 4,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "援",
    "name": "援",
    "rank": "凡",
    "hp": 8,
    "atk": 7,
    "range": 5,
    "speed": 1
  },
  {
    "glyph": "诚",
    "name": "诚",
    "rank": "凡",
    "hp": 8,
    "atk": 2,
    "range": 4,
    "speed": 6
  },
  {
    "glyph": "忠",
    "name": "忠",
    "rank": "凡",
    "hp": 6,
    "atk": 3,
    "range": 8,
    "speed": 3
  },
  {
    "glyph": "义",
    "name": "义",
    "rank": "凡",
    "hp": 7,
    "atk": 4,
    "range": 2,
    "speed": 6
  },
  {
    "glyph": "仁",
    "name": "仁",
    "rank": "凡",
    "hp": 12,
    "atk": 4,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "和",
    "name": "和",
    "rank": "凡",
    "hp": 6,
    "atk": 1,
    "range": 5,
    "speed": 6
  },
  {
    "glyph": "静",
    "name": "静",
    "rank": "凡",
    "hp": 19,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "晨",
    "name": "晨",
    "rank": "凡",
    "hp": 14,
    "atk": 4,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "晓",
    "name": "晓",
    "rank": "凡",
    "hp": 10,
    "atk": 3,
    "range": 1,
    "speed": 3
  },
  {
    "glyph": "暗",
    "name": "暗",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 9,
    "speed": 1
  },
  {
    "glyph": "昼",
    "name": "昼",
    "rank": "凡",
    "hp": 7,
    "atk": 3,
    "range": 5,
    "speed": 3
  },
  {
    "glyph": "暮",
    "name": "暮",
    "rank": "凡",
    "hp": 11,
    "atk": 2,
    "range": 3,
    "speed": 5
  },
  {
    "glyph": "峰",
    "name": "峰",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 2,
    "speed": 6
  },
  {
    "glyph": "泉",
    "name": "泉",
    "rank": "凡",
    "hp": 5,
    "atk": 1,
    "range": 1,
    "speed": 8
  },
  {
    "glyph": "溪",
    "name": "溪",
    "rank": "凡",
    "hp": 11,
    "atk": 2,
    "range": 3,
    "speed": 6
  },
  {
    "glyph": "果",
    "name": "果",
    "rank": "凡",
    "hp": 8,
    "atk": 5,
    "range": 5,
    "speed": 3
  },
  {
    "glyph": "米",
    "name": "米",
    "rank": "凡",
    "hp": 5,
    "atk": 4,
    "range": 8,
    "speed": 2
  },
  {
    "glyph": "麦",
    "name": "麦",
    "rank": "凡",
    "hp": 16,
    "atk": 3,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "松",
    "name": "松",
    "rank": "精",
    "hp": 13,
    "atk": 6,
    "range": 4,
    "speed": 5
  },
  {
    "glyph": "柏",
    "name": "柏",
    "rank": "精",
    "hp": 34,
    "atk": 1,
    "range": 3,
    "speed": 1
  },
  {
    "glyph": "柳",
    "name": "柳",
    "rank": "精",
    "hp": 18,
    "atk": 2,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "梅",
    "name": "梅",
    "rank": "精",
    "hp": 11,
    "atk": 6,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "兰",
    "name": "兰",
    "rank": "精",
    "hp": 22,
    "atk": 6,
    "range": 1,
    "speed": 7
  },
  {
    "glyph": "菊",
    "name": "菊",
    "rank": "精",
    "hp": 12,
    "atk": 4,
    "range": 2,
    "speed": 9
  },
  {
    "glyph": "荷",
    "name": "荷",
    "rank": "精",
    "hp": 20,
    "atk": 6,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "鸥",
    "name": "鸥",
    "rank": "精",
    "hp": 29,
    "atk": 2,
    "range": 2,
    "speed": 6
  },
  {
    "glyph": "雁",
    "name": "雁",
    "rank": "精",
    "hp": 26,
    "atk": 6,
    "range": 2,
    "speed": 7
  },
  {
    "glyph": "鲸",
    "name": "鲸",
    "rank": "精",
    "hp": 8,
    "atk": 3,
    "range": 10,
    "speed": 7
  },
  {
    "glyph": "蛟",
    "name": "蛟",
    "rank": "精",
    "hp": 8,
    "atk": 6,
    "range": 2,
    "speed": 8
  },
  {
    "glyph": "麒",
    "name": "麒",
    "rank": "精",
    "hp": 35,
    "atk": 6,
    "range": 2,
    "speed": 2
  },
  {
    "glyph": "猿",
    "name": "猿",
    "rank": "精",
    "hp": 23,
    "atk": 4,
    "range": 3,
    "speed": 1
  },
  {
    "glyph": "猴",
    "name": "猴",
    "rank": "精",
    "hp": 8,
    "atk": 8,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "兔",
    "name": "兔",
    "rank": "精",
    "hp": 15,
    "atk": 5,
    "range": 5,
    "speed": 6
  },
  {
    "glyph": "羊",
    "name": "羊",
    "rank": "精",
    "hp": 41,
    "atk": 2,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "犬",
    "name": "犬",
    "rank": "精",
    "hp": 13,
    "atk": 7,
    "range": 8,
    "speed": 8
  },
  {
    "glyph": "猪",
    "name": "猪",
    "rank": "精",
    "hp": 5,
    "atk": 4,
    "range": 6,
    "speed": 8
  },
  {
    "glyph": "鸡",
    "name": "鸡",
    "rank": "精",
    "hp": 7,
    "atk": 6,
    "range": 7,
    "speed": 1
  },
  {
    "glyph": "鸭",
    "name": "鸭",
    "rank": "精",
    "hp": 21,
    "atk": 2,
    "range": 4,
    "speed": 8
  },
  {
    "glyph": "鹅",
    "name": "鹅",
    "rank": "精",
    "hp": 8,
    "atk": 4,
    "range": 9,
    "speed": 3
  },
  {
    "glyph": "蛛",
    "name": "蛛",
    "rank": "精",
    "hp": 15,
    "atk": 4,
    "range": 10,
    "speed": 5
  },
  {
    "glyph": "蚁",
    "name": "蚁",
    "rank": "精",
    "hp": 23,
    "atk": 6,
    "range": 4,
    "speed": 7
  },
  {
    "glyph": "蜂",
    "name": "蜂",
    "rank": "精",
    "hp": 16,
    "atk": 2,
    "range": 10,
    "speed": 4
  },
  {
    "glyph": "蝶",
    "name": "蝶",
    "rank": "精",
    "hp": 7,
    "atk": 7,
    "range": 9,
    "speed": 5
  },
  {
    "glyph": "蚕",
    "name": "蚕",
    "rank": "精",
    "hp": 9,
    "atk": 6,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "蝉",
    "name": "蝉",
    "rank": "精",
    "hp": 37,
    "atk": 2,
    "range": 1,
    "speed": 5
  },
  {
    "glyph": "锤",
    "name": "锤",
    "rank": "精",
    "hp": 7,
    "atk": 5,
    "range": 8,
    "speed": 10
  },
  {
    "glyph": "镰",
    "name": "镰",
    "rank": "精",
    "hp": 24,
    "atk": 4,
    "range": 5,
    "speed": 6
  },
  {
    "glyph": "锚",
    "name": "锚",
    "rank": "精",
    "hp": 5,
    "atk": 4,
    "range": 8,
    "speed": 7
  },
  {
    "glyph": "弩",
    "name": "弩",
    "rank": "头领",
    "hp": 38,
    "atk": 2,
    "range": 8,
    "speed": 8
  },
  {
    "glyph": "弦",
    "name": "弦",
    "rank": "头领",
    "hp": 49,
    "atk": 4,
    "range": 3,
    "speed": 10
  },
  {
    "glyph": "笛",
    "name": "笛",
    "rank": "头领",
    "hp": 39,
    "atk": 6,
    "range": 5,
    "speed": 2
  },
  {
    "glyph": "鼓",
    "name": "鼓",
    "rank": "头领",
    "hp": 53,
    "atk": 5,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "钟",
    "name": "钟",
    "rank": "头领",
    "hp": 47,
    "atk": 3,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "旗",
    "name": "旗",
    "rank": "头领",
    "hp": 34,
    "atk": 8,
    "range": 1,
    "speed": 10
  },
  {
    "glyph": "帆",
    "name": "帆",
    "rank": "头领",
    "hp": 64,
    "atk": 8,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "甲",
    "name": "甲",
    "rank": "头领",
    "hp": 24,
    "atk": 8,
    "range": 3,
    "speed": 9
  },
  {
    "glyph": "盔",
    "name": "盔",
    "rank": "头领",
    "hp": 63,
    "atk": 5,
    "range": 2,
    "speed": 2
  },
  {
    "glyph": "袍",
    "name": "袍",
    "rank": "头领",
    "hp": 34,
    "atk": 1,
    "range": 7,
    "speed": 9
  },
  {
    "glyph": "鞋",
    "name": "鞋",
    "rank": "头领",
    "hp": 46,
    "atk": 7,
    "range": 7,
    "speed": 2
  },
  {
    "glyph": "靴",
    "name": "靴",
    "rank": "头领",
    "hp": 59,
    "atk": 4,
    "range": 9,
    "speed": 1
  },
  {
    "glyph": "炉",
    "name": "炉",
    "rank": "头领",
    "hp": 31,
    "atk": 7,
    "range": 7,
    "speed": 7
  },
  {
    "glyph": "灶",
    "name": "灶",
    "rank": "头领",
    "hp": 43,
    "atk": 4,
    "range": 5,
    "speed": 1
  },
  {
    "glyph": "梁",
    "name": "梁",
    "rank": "头领",
    "hp": 30,
    "atk": 6,
    "range": 3,
    "speed": 8
  },
  {
    "glyph": "墙",
    "name": "墙",
    "rank": "头领",
    "hp": 30,
    "atk": 6,
    "range": 3,
    "speed": 10
  },
  {
    "glyph": "塔",
    "name": "塔",
    "rank": "头领",
    "hp": 40,
    "atk": 4,
    "range": 5,
    "speed": 4
  },
  {
    "glyph": "楼",
    "name": "楼",
    "rank": "头领",
    "hp": 43,
    "atk": 4,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "台",
    "name": "台",
    "rank": "头领",
    "hp": 47,
    "atk": 1,
    "range": 1,
    "speed": 7
  },
  {
    "glyph": "馆",
    "name": "馆",
    "rank": "头领",
    "hp": 35,
    "atk": 6,
    "range": 6,
    "speed": 5
  },
  {
    "glyph": "仓",
    "name": "仓",
    "rank": "头领",
    "hp": 45,
    "atk": 4,
    "range": 7,
    "speed": 5
  },
  {
    "glyph": "库",
    "name": "库",
    "rank": "头领",
    "hp": 31,
    "atk": 3,
    "range": 4,
    "speed": 8
  },
  {
    "glyph": "堡",
    "name": "堡",
    "rank": "头领",
    "hp": 38,
    "atk": 4,
    "range": 1,
    "speed": 7
  },
  {
    "glyph": "垒",
    "name": "垒",
    "rank": "头领",
    "hp": 43,
    "atk": 4,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "关",
    "name": "关",
    "rank": "域主",
    "hp": 64,
    "atk": 6,
    "range": 6,
    "speed": 9
  },
  {
    "glyph": "隘",
    "name": "隘",
    "rank": "域主",
    "hp": 65,
    "atk": 1,
    "range": 5,
    "speed": 9
  },
  {
    "glyph": "坡",
    "name": "坡",
    "rank": "域主",
    "hp": 69,
    "atk": 7,
    "range": 4,
    "speed": 8
  },
  {
    "glyph": "岭",
    "name": "岭",
    "rank": "域主",
    "hp": 70,
    "atk": 2,
    "range": 7,
    "speed": 3
  },
  {
    "glyph": "洞",
    "name": "洞",
    "rank": "域主",
    "hp": 69,
    "atk": 2,
    "range": 5,
    "speed": 9
  },
  {
    "glyph": "穴",
    "name": "穴",
    "rank": "域主",
    "hp": 59,
    "atk": 4,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "沙",
    "name": "沙",
    "rank": "域主",
    "hp": 48,
    "atk": 6,
    "range": 10,
    "speed": 5
  },
  {
    "glyph": "铜",
    "name": "铜",
    "rank": "域主",
    "hp": 38,
    "atk": 8,
    "range": 10,
    "speed": 9
  },
  {
    "glyph": "银",
    "name": "银",
    "rank": "域主",
    "hp": 69,
    "atk": 3,
    "range": 9,
    "speed": 9
  },
  {
    "glyph": "井",
    "name": "井·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "粮",
    "name": "粮·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "纸",
    "name": "纸·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "瓦",
    "name": "瓦·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "盐",
    "name": "盐·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "布",
    "name": "布·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "袋",
    "name": "袋·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "碗",
    "name": "碗·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "伞",
    "name": "伞·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "笔",
    "name": "笔·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "鞭",
    "name": "鞭·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "镖",
    "name": "镖·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "沧",
    "name": "沧·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "苍",
    "name": "苍·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "嫦",
    "name": "嫦·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "绸",
    "name": "绸·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "螭",
    "name": "螭·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "鲛",
    "name": "鲛·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "蕉",
    "name": "蕉·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "锦",
    "name": "锦·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "烬",
    "name": "烬·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "橘",
    "name": "橘·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "绢",
    "name": "绢·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "葵",
    "name": "葵·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "鲲",
    "name": "鲲·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "蕾",
    "name": "蕾·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "梨",
    "name": "梨·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "黎",
    "name": "黎·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "莲",
    "name": "莲·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "链",
    "name": "链·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "铃",
    "name": "铃·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "榴",
    "name": "榴·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "芦",
    "name": "芦·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "蔓",
    "name": "蔓·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "墨",
    "name": "墨·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "藕",
    "name": "藕·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "蓬",
    "name": "蓬·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "鹏",
    "name": "鹏·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "貔",
    "name": "貔·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "蒲",
    "name": "蒲·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "棋",
    "name": "棋·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "磬",
    "name": "磬·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "榕",
    "name": "榕·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "瑟",
    "name": "瑟·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "纱",
    "name": "纱·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "笙",
    "name": "笙·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "蚀",
    "name": "蚀·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "柿",
    "name": "柿·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "书",
    "name": "书·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "黍",
    "name": "黍·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "粟",
    "name": "粟·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "棠",
    "name": "棠·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "桃",
    "name": "桃·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "藤",
    "name": "藤·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "桐",
    "name": "桐·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "娲",
    "name": "娲·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "魍",
    "name": "魍·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "薇",
    "name": "薇·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "苇",
    "name": "苇·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "羲",
    "name": "羲·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "箫",
    "name": "箫·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "杏",
    "name": "杏·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "貅",
    "name": "貅·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "璇",
    "name": "璇·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "砚",
    "name": "砚·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "妖",
    "name": "妖·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "柚",
    "name": "柚·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "筝",
    "name": "筝·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "轴",
    "name": "轴·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "宙",
    "name": "宙·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "碑",
    "name": "碑·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "戈",
    "name": "戈·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "釜",
    "name": "釜·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "锏",
    "name": "锏·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "鉴",
    "name": "鉴·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "锁",
    "name": "锁·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "笼",
    "name": "笼·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魅",
    "name": "魅·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "螟",
    "name": "螟·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "猊",
    "name": "猊·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "燧",
    "name": "燧·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "饕",
    "name": "饕·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "餮",
    "name": "餮·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "烽",
    "name": "烽·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "霞",
    "name": "霞·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魑",
    "name": "魑·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魉",
    "name": "魉·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "溟",
    "name": "溟·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "穹",
    "name": "穹·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "曦",
    "name": "曦·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "霄",
    "name": "霄·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "魇",
    "name": "魇·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "曜",
    "name": "曜·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "鵺",
    "name": "鵺·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "羿",
    "name": "羿·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "禹",
    "name": "禹·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "昊",
    "name": "昊·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "后",
    "name": "后·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "玑",
    "name": "玑·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "黛",
    "name": "黛·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "夔",
    "name": "夔·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "魄",
    "name": "魄·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "芽",
    "name": "芽·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "苗",
    "name": "苗·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "栽",
    "name": "栽·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "秧",
    "name": "秧·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "稼",
    "name": "稼·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "耕",
    "name": "耕·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "犁",
    "name": "犁·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "锄",
    "name": "锄·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "筐",
    "name": "筐·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "篓",
    "name": "篓·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "篱",
    "name": "篱·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "笆",
    "name": "笆·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "柴",
    "name": "柴·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "薪",
    "name": "薪·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "炭",
    "name": "炭·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "灰",
    "name": "灰·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "盆",
    "name": "盆·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "罐",
    "name": "罐·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "瓢",
    "name": "瓢·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "勺",
    "name": "勺·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "筷",
    "name": "筷·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "桌",
    "name": "桌·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "凳",
    "name": "凳·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "床",
    "name": "床·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "枕",
    "name": "枕·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "被",
    "name": "被·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "帘",
    "name": "帘·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "窗",
    "name": "窗·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "扉",
    "name": "扉·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "柜",
    "name": "柜·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "匣",
    "name": "匣·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "锅",
    "name": "锅·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "煎",
    "name": "煎·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "煮",
    "name": "煮·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "蒸",
    "name": "蒸·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "炊",
    "name": "炊·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "饭",
    "name": "饭·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "粥",
    "name": "粥·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "饼",
    "name": "饼·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "糕",
    "name": "糕·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "糖",
    "name": "糖·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "蜜",
    "name": "蜜·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "酱",
    "name": "酱·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "醋",
    "name": "醋·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "茶",
    "name": "茶·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "酒",
    "name": "酒·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "瓶",
    "name": "瓶·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "盏",
    "name": "盏·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "杯",
    "name": "杯·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "盘",
    "name": "盘·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "叉",
    "name": "叉·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "匙",
    "name": "匙·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "碟",
    "name": "碟·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "磨",
    "name": "磨·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "碾",
    "name": "碾·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "舂",
    "name": "舂·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "簸",
    "name": "簸·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "筛",
    "name": "筛·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "织",
    "name": "织·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "纺",
    "name": "纺·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "线",
    "name": "线·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "针",
    "name": "针·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "纽",
    "name": "纽·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "扣",
    "name": "扣·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "衫",
    "name": "衫·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "袄",
    "name": "袄·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "裤",
    "name": "裤·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "袜",
    "name": "袜·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "帽",
    "name": "帽·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "巾",
    "name": "巾·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "梳",
    "name": "梳·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "镜",
    "name": "镜·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "钗",
    "name": "钗·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "簪",
    "name": "簪·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "蛹",
    "name": "蛹·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "蛾",
    "name": "蛾·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "蟋",
    "name": "蟋·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "蟀",
    "name": "蟀·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "蜻",
    "name": "蜻·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "蜓",
    "name": "蜓·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "蝗",
    "name": "蝗·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "螳",
    "name": "螳·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "螂",
    "name": "螂·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "蟑",
    "name": "蟑·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "螨",
    "name": "螨·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "蝇",
    "name": "蝇·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "蚊",
    "name": "蚊·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "蚤",
    "name": "蚤·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "虱",
    "name": "虱·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "蟆",
    "name": "蟆·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "蛙",
    "name": "蛙·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "蟾",
    "name": "蟾·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "蜥",
    "name": "蜥·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "蜴",
    "name": "蜴·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "蝎",
    "name": "蝎·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "蜈",
    "name": "蜈·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "蚣",
    "name": "蚣·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "蟒",
    "name": "蟒·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "蛭",
    "name": "蛭·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "蚯",
    "name": "蚯·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "蚓",
    "name": "蚓·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "蝼",
    "name": "蝼·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "蛄",
    "name": "蛄·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "螫",
    "name": "螫·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "蠓",
    "name": "蠓·行路客",
    "rank": "凡",
    "hp": 12,
    "atk": 1,
    "range": 1,
    "speed": 4
  },
  {
    "glyph": "蠕",
    "name": "蠕·行路客",
    "rank": "凡",
    "hp": 14,
    "atk": 1,
    "range": 1,
    "speed": 1
  },
  {
    "glyph": "蠹",
    "name": "蠹·行路客",
    "rank": "凡",
    "hp": 18,
    "atk": 1,
    "range": 2,
    "speed": 1
  },
  {
    "glyph": "蛞",
    "name": "蛞·行路客",
    "rank": "凡",
    "hp": 10,
    "atk": 2,
    "range": 1,
    "speed": 2
  },
  {
    "glyph": "蝓",
    "name": "蝓·行路客",
    "rank": "凡",
    "hp": 8,
    "atk": 1,
    "range": 3,
    "speed": 2
  },
  {
    "glyph": "露",
    "name": "露·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "霓",
    "name": "霓·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "霭",
    "name": "霭·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "霾",
    "name": "霾·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "霁",
    "name": "霁·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "飙",
    "name": "飙·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "旋",
    "name": "旋·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "涟",
    "name": "涟·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "漪",
    "name": "漪·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "澜",
    "name": "澜·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "泓",
    "name": "泓·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "洄",
    "name": "洄·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "洙",
    "name": "洙·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "洵",
    "name": "洵·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "洁",
    "name": "洁·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "浣",
    "name": "浣·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "淙",
    "name": "淙·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "淼",
    "name": "淼·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "瀑",
    "name": "瀑·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "涧",
    "name": "涧·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "滩",
    "name": "滩·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "渚",
    "name": "渚·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "沚",
    "name": "沚·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "汀",
    "name": "汀·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "泊",
    "name": "泊·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "湃",
    "name": "湃·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "漾",
    "name": "漾·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "滟",
    "name": "滟·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "淬",
    "name": "淬·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "泌",
    "name": "泌·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "泗",
    "name": "泗·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "沁",
    "name": "沁·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "沛",
    "name": "沛·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "沣",
    "name": "沣·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "汶",
    "name": "汶·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "沂",
    "name": "沂·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "沅",
    "name": "沅·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "湘",
    "name": "湘·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "漓",
    "name": "漓·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "潇",
    "name": "潇·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "澧",
    "name": "澧·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "浒",
    "name": "浒·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "潮",
    "name": "潮·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "汐",
    "name": "汐·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "澍",
    "name": "澍·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "沐",
    "name": "沐·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "灌",
    "name": "灌·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "溉",
    "name": "溉·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "渠",
    "name": "渠·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "堰",
    "name": "堰·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "坝",
    "name": "坝·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "畦",
    "name": "畦·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "垄",
    "name": "垄·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "埂",
    "name": "埂·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "埠",
    "name": "埠·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "坞",
    "name": "坞·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "塘",
    "name": "塘·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "池",
    "name": "池·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "沼",
    "name": "沼·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "洼",
    "name": "洼·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "沟",
    "name": "沟·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "涉",
    "name": "涉·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "淤",
    "name": "淤·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "泥",
    "name": "泥·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "洹",
    "name": "洹·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "沌",
    "name": "沌·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "泾",
    "name": "泾·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "渭",
    "name": "渭·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "沪",
    "name": "沪·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "湓",
    "name": "湓·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "湄",
    "name": "湄·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "滁",
    "name": "滁·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "渡",
    "name": "渡·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "津",
    "name": "津·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "沽",
    "name": "沽·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "洛",
    "name": "洛·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "汉",
    "name": "汉·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "渝",
    "name": "渝·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "淋",
    "name": "淋·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "潭",
    "name": "潭·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "沃",
    "name": "沃·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "藜",
    "name": "藜·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "薰",
    "name": "薰·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "蔷",
    "name": "蔷·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "荪",
    "name": "荪·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "荠",
    "name": "荠·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "荛",
    "name": "荛·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "萱",
    "name": "萱·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "萸",
    "name": "萸·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "茱",
    "name": "茱·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "萼",
    "name": "萼·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "蓉",
    "name": "蓉·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "蓓",
    "name": "蓓·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "蕊",
    "name": "蕊·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "芷",
    "name": "芷·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "芙",
    "name": "芙·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "芥",
    "name": "芥·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "芜",
    "name": "芜·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "茉",
    "name": "茉·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "茯",
    "name": "茯·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "苓",
    "name": "苓·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "苑",
    "name": "苑·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "苕",
    "name": "苕·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "苜",
    "name": "苜·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "菘",
    "name": "菘·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "菰",
    "name": "菰·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "菱",
    "name": "菱·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "菡",
    "name": "菡·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "菽",
    "name": "菽·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "葶",
    "name": "葶·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "葳",
    "name": "葳·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "蒿",
    "name": "蒿·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "蓑",
    "name": "蓑·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "蕃",
    "name": "蕃·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "薏",
    "name": "薏·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "薮",
    "name": "薮·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "蘖",
    "name": "蘖·护路兵",
    "rank": "精",
    "hp": 28,
    "atk": 3,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "蘅",
    "name": "蘅·护路兵",
    "rank": "精",
    "hp": 34,
    "atk": 2,
    "range": 3,
    "speed": 3
  },
  {
    "glyph": "藿",
    "name": "藿·护路兵",
    "rank": "精",
    "hp": 25,
    "atk": 4,
    "range": 2,
    "speed": 4
  },
  {
    "glyph": "芍",
    "name": "芍·护路兵",
    "rank": "精",
    "hp": 39,
    "atk": 1,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "槊",
    "name": "槊·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "戎",
    "name": "戎·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "铠",
    "name": "铠·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "胄",
    "name": "胄·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "镞",
    "name": "镞·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "钺",
    "name": "钺·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "棍",
    "name": "棍·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "棒",
    "name": "棒·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "刃",
    "name": "刃·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "锐",
    "name": "锐·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "纛",
    "name": "纛·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "旌",
    "name": "旌·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "钲",
    "name": "钲·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "铎",
    "name": "铎·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "笳",
    "name": "笳·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "角",
    "name": "角·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "号",
    "name": "号·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "锣",
    "name": "锣·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "钹",
    "name": "钹·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "戍",
    "name": "戍·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "寨",
    "name": "寨·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "营",
    "name": "营·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "伍",
    "name": "伍·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "骑",
    "name": "骑·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "斥",
    "name": "斥·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "候",
    "name": "候·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "侦",
    "name": "侦·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "探",
    "name": "探·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "击",
    "name": "击·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "突",
    "name": "突·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "袭",
    "name": "袭·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "破",
    "name": "破·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "围",
    "name": "围·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "讨",
    "name": "讨·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "征",
    "name": "征·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "伐",
    "name": "伐·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "统",
    "name": "统·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "诏",
    "name": "诏·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "敕",
    "name": "敕·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "旨",
    "name": "旨·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "符",
    "name": "符·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "印",
    "name": "印·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "玺",
    "name": "玺·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "册",
    "name": "册·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "封",
    "name": "封·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "爵",
    "name": "爵·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "勋",
    "name": "勋·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "绩",
    "name": "绩·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "略",
    "name": "略·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "胆",
    "name": "胆·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "威",
    "name": "威·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "武",
    "name": "武·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "雄",
    "name": "雄·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "豪",
    "name": "豪·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "誓",
    "name": "誓·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "胜",
    "name": "胜·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "败",
    "name": "败·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "攻",
    "name": "攻·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "盟",
    "name": "盟·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魁",
    "name": "魁·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "鬾",
    "name": "鬾·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "鬿",
    "name": "鬿·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魖",
    "name": "魖·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魗",
    "name": "魗·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "魙",
    "name": "魙·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "魛",
    "name": "魛·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魜",
    "name": "魜·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魝",
    "name": "魝·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "魞",
    "name": "魞·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "魟",
    "name": "魟·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魠",
    "name": "魠·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魡",
    "name": "魡·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "魢",
    "name": "魢·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "魣",
    "name": "魣·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魤",
    "name": "魤·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魥",
    "name": "魥·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "魦",
    "name": "魦·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "魧",
    "name": "魧·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魨",
    "name": "魨·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魩",
    "name": "魩·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "魪",
    "name": "魪·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "魫",
    "name": "魫·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魬",
    "name": "魬·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魭",
    "name": "魭·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "魮",
    "name": "魮·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "魰",
    "name": "魰·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魱",
    "name": "魱·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魲",
    "name": "魲·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "魳",
    "name": "魳·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "魴",
    "name": "魴·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魵",
    "name": "魵·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魶",
    "name": "魶·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "魷",
    "name": "魷·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "魸",
    "name": "魸·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魹",
    "name": "魹·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魺",
    "name": "魺·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "魻",
    "name": "魻·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "魼",
    "name": "魼·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魽",
    "name": "魽·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "魾",
    "name": "魾·先锋",
    "rank": "头领",
    "hp": 70,
    "atk": 2,
    "range": 2,
    "speed": 3
  },
  {
    "glyph": "魿",
    "name": "魿·先锋",
    "rank": "头领",
    "hp": 48,
    "atk": 5,
    "range": 3,
    "speed": 4
  },
  {
    "glyph": "鬽",
    "name": "鬽·先锋",
    "rank": "头领",
    "hp": 62,
    "atk": 3,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "魕",
    "name": "魕·先锋",
    "rank": "头领",
    "hp": 55,
    "atk": 6,
    "range": 2,
    "speed": 5
  },
  {
    "glyph": "旻",
    "name": "旻·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "昴",
    "name": "昴·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "参",
    "name": "参·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "觜",
    "name": "觜·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "鬼",
    "name": "鬼·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "张",
    "name": "张·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "翼",
    "name": "翼·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "轸",
    "name": "轸·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "亢",
    "name": "亢·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "氐",
    "name": "氐·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "房",
    "name": "房·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "心",
    "name": "心·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "尾",
    "name": "尾·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "箕",
    "name": "箕·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "斗",
    "name": "斗·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "女",
    "name": "女·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "虚",
    "name": "虚·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "危",
    "name": "危·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "室",
    "name": "室·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "壁",
    "name": "壁·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "奎",
    "name": "奎·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "娄",
    "name": "娄·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "胃",
    "name": "胃·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "毕",
    "name": "毕·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "北",
    "name": "北·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "衡",
    "name": "衡·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "晖",
    "name": "晖·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "旭",
    "name": "旭·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "昱",
    "name": "昱·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "昶",
    "name": "昶·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "昮",
    "name": "昮·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "昳",
    "name": "昳·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "曌",
    "name": "曌·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "曈",
    "name": "曈·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "晶",
    "name": "晶·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "晟",
    "name": "晟·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "晁",
    "name": "晁·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "旸",
    "name": "旸·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "旼",
    "name": "旼·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "霈",
    "name": "霈·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "霖",
    "name": "霖·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "霏",
    "name": "霏·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "霰",
    "name": "霰·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "霙",
    "name": "霙·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "霪",
    "name": "霪·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "霨",
    "name": "霨·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "霹",
    "name": "霹·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "雳",
    "name": "雳·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "电",
    "name": "电·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "震",
    "name": "震·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "轰",
    "name": "轰·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "赫",
    "name": "赫·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "烁",
    "name": "烁·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "焜",
    "name": "焜·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "煜",
    "name": "煜·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "燿",
    "name": "燿·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "煊",
    "name": "煊·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "燊",
    "name": "燊·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "燚",
    "name": "燚·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "炅",
    "name": "炅·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "炜",
    "name": "炜·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "烨",
    "name": "烨·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "熠",
    "name": "熠·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "熹",
    "name": "熹·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "炫",
    "name": "炫·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "煌",
    "name": "煌·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "燎",
    "name": "燎·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "焰",
    "name": "焰·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "灼",
    "name": "灼·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "炽",
    "name": "炽·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "焱",
    "name": "焱·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "弈",
    "name": "弈·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "弭",
    "name": "弭·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "韬",
    "name": "韬·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "韫",
    "name": "韫·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "瑾",
    "name": "瑾·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "瑜",
    "name": "瑜·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "琅",
    "name": "琅·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "琊",
    "name": "琊·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "琛",
    "name": "琛·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "琢",
    "name": "琢·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "琬",
    "name": "琬·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "琰",
    "name": "琰·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "琮",
    "name": "琮·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "琼",
    "name": "琼·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "琳",
    "name": "琳·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "璟",
    "name": "璟·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "璨",
    "name": "璨·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "璞",
    "name": "璞·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "璋",
    "name": "璋·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "璎",
    "name": "璎·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "珑",
    "name": "珑·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "珏",
    "name": "珏·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "珩",
    "name": "珩·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "珣",
    "name": "珣·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "珞",
    "name": "珞·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "珺",
    "name": "珺·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "珲",
    "name": "珲·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "珉",
    "name": "珉·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "玦",
    "name": "玦·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "玠",
    "name": "玠·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "玢",
    "name": "玢·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "玥",
    "name": "玥·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "玮",
    "name": "玮·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "玱",
    "name": "玱·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "瑄",
    "name": "瑄·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "瑕",
    "name": "瑕·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "瑗",
    "name": "瑗·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "瑶",
    "name": "瑶·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "瑛",
    "name": "瑛·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "瑭",
    "name": "瑭·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "璜",
    "name": "璜·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "璘",
    "name": "璘·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "璆",
    "name": "璆·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "璐",
    "name": "璐·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "璁",
    "name": "璁·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "瓒",
    "name": "瓒·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "瓘",
    "name": "瓘·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "瓖",
    "name": "瓖·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "瓗",
    "name": "瓗·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "瓙",
    "name": "瓙·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "瓚",
    "name": "瓚·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "瓛",
    "name": "瓛·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "瓞",
    "name": "瓞·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "瓟",
    "name": "瓟·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "瓠",
    "name": "瓠·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "瓤",
    "name": "瓤·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "瓥",
    "name": "瓥·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "瓧",
    "name": "瓧·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "瓨",
    "name": "瓨·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "瓩",
    "name": "瓩·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "瓪",
    "name": "瓪·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "瓫",
    "name": "瓫·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "瓬",
    "name": "瓬·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "瓭",
    "name": "瓭·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "瓮",
    "name": "瓮·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "瓯",
    "name": "瓯·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "瓰",
    "name": "瓰·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "瓱",
    "name": "瓱·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "瓲",
    "name": "瓲·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "瓳",
    "name": "瓳·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "瓴",
    "name": "瓴·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "瓵",
    "name": "瓵·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "瓹",
    "name": "瓹·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "瓺",
    "name": "瓺·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "瓻",
    "name": "瓻·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  },
  {
    "glyph": "瓼",
    "name": "瓼·镇界者",
    "rank": "域主",
    "hp": 64,
    "atk": 8,
    "range": 8,
    "speed": 6
  },
  {
    "glyph": "瓽",
    "name": "瓽·镇界者",
    "rank": "域主",
    "hp": 69,
    "atk": 6,
    "range": 6,
    "speed": 6
  },
  {
    "glyph": "瓾",
    "name": "瓾·镇界者",
    "rank": "域主",
    "hp": 68,
    "atk": 7,
    "range": 4,
    "speed": 4
  },
  {
    "glyph": "瓿",
    "name": "瓿·镇界者",
    "rank": "域主",
    "hp": 70,
    "atk": 8,
    "range": 5,
    "speed": 5
  }
];

export const LEVELS = [
  {
    "id": "red-cliffs",
    "chapter": "第一章",
    "title": "赤壁火攻",
    "region": "江火夜袭",
    "description": "夜渡赤壁，穿过石林与连营，击退守船曹军后抵达南岸。",
    "objective": "击退铁索连舟的守军，再抵达出口。",
    "victory": "火借江风，连营尽燃。南岸的烽火为你照亮了归路。",
    "route": [
      "wide",
      "basin",
      "zigzag",
      "obstacle",
      "ruins",
      "gourd",
      "wide"
    ],
    "biomes": [
      "grass",
      "grass",
      "grass",
      "swamp",
      "swamp",
      "grass",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "events": {
      "3": {
        "id": "red-cliffs-chain-fleet",
        "kind": "clear",
        "module": "obstacle",
        "title": "铁索连舟",
        "desc": "曹军把战船锁在一起，守军堵住了火攻的水道。击退他们，才能继续前进。",
        "chars": [
          "曹",
          "军",
          "守"
        ],
        "symbol": "火",
        "levelObjective": true,
        "talker": {
          "glyph": "舟",
          "name": "江上船工",
          "lines": [
            "我原是替江上渔家补船的。",
            "曹军把船一条条锁起来，连江也像被拴住了。",
            "火起时，我只顾着把对岸的孩子送上小船。",
            "要是你能从这里过去，记得看看南岸还有没有灯。"
          ]
        }
      }
    }
  },
  {
    "id": "huarong-road",
    "chapter": "第二章",
    "title": "华容道",
    "region": "险道突围",
    "description": "夜色压住华容道。穿过层层伏击，在残旗与断门之间抵达关口；负伤的曹操也许还在等一条生路。",
    "objective": "击退华容道伏兵，决定是否救下负伤曹操，再抵达道路尽头。",
    "victory": "尘烟散去，险道终于留出一线生机。",
    "route": [
      "wide",
      "narrow",
      "zigzag",
      "narrow",
      "obstacle",
      "gate",
      "ruins"
    ],
    "biomes": [
      "grass",
      "grass",
      "grass",
      "grass",
      "swamp",
      "grass",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "events": {
      "3": {
        "id": "huarong-ambush",
        "kind": "clear",
        "module": "narrow",
        "title": "华容伏兵",
        "desc": "前方传来号角，伏兵封住了唯一的窄道。冲破他们，才能抵达出口。",
        "chars": [
          "伏",
          "兵",
          "将"
        ],
        "symbol": "险",
        "levelObjective": true
      },
      "5": {
        "id": "huarong-wounded-cao",
        "kind": "rescue",
        "module": "gate",
        "title": "华容关口·负伤的曹操",
        "desc": "破开的关门后，追兵堵住隘口。击退他们，再救下石阶旁负伤的曹操；他手里还攥着一封关口密报。",
        "targets": [
          "曹"
        ],
        "targetNames": [
          "曹操"
        ],
        "targetHpRatio": 0.3,
        "guards": [
          "追",
          "伏"
        ],
        "finishMessage": "曹操脱离险关，交出关口密报",
        "symbol": "曹",
        "talker": {
          "glyph": "关",
          "name": "守关老卒",
          "lines": [
            "我守这道门三十年，第一次见门破了，人还没散。",
            "曹操曾经救过我，也害过我的家。",
            "可他一路护着关里的百姓名册，连自己的伤都没顾上。",
            "救不救他，你们自己定。我只是不想再替别人下命令。",
            "门外的追兵还在，门里的名字也还等着有人记住。"
          ]
        }
      }
    }
  },
  {
    "id": "rescue-princess",
    "chapter": "第三章",
    "title": "营救公主",
    "region": "废墟深处",
    "description": "深入汉字国废墟，击退牢卒，与被困的公主交互后护送她到出口。",
    "objective": "击退牢卒并救出公主，再抵达出口。",
    "victory": "公主终于走出废墟。远处城门的灯火再次亮起。",
    "route": [
      "wide",
      "grove",
      "ruins",
      "narrow",
      "obstacle",
      "gourd",
      "ruins"
    ],
    "biomes": [
      "grass",
      "grass",
      "swamp",
      "snow",
      "snow",
      "grass",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "events": {
      "3": {
        "id": "princess-rescue",
        "kind": "rescue",
        "module": "narrow",
        "title": "废墟牢笼",
        "desc": "牢卒守着被困的公主。击退守卫后，走近她并点击交互救援。",
        "guards": [
          "牢",
          "卒"
        ],
        "targets": [
          "公"
        ],
        "targetNames": [
          "公主"
        ],
        "symbol": "救",
        "levelObjective": true,
        "talker": {
          "glyph": "狱",
          "name": "看门老卒",
          "lines": [
            "守这座牢门，不是因为我恨她。",
            "上头要她交出王印，她却只给我一张孩子们的课表。",
            "她说，只要孩子还认得自己的名字，城就还有希望。",
            "我没能打开门。你们来了，就替我把这页纸送出去。"
          ]
        }
      }
    }
  },
  {
    "id": "old-academy",
    "chapter": "第四章",
    "title": "旧书院寻灯",
    "region": "岔路访名",
    "description": "没有追兵的夜行旅程。走过双路岔道，听听旧茶棚的故事，再去废墟书院找守灯人。",
    "objective": "在旧书院与守名人交谈，听完他留下的故事，再走到门前灯火处。",
    "victory": "最后一页名册有了新的字。书院的灯亮了一夜，山下的人循着光找回了家。",
    "route": [
      "wide",
      "fork",
      "grove",
      "ruins",
      "wide"
    ],
    "biomes": [
      "grass",
      "grass",
      "grass",
      "swamp",
      "grass"
    ],
    "checkpoints": [
      1,
      2
    ],
    "peaceful": true,
    "events": {
      "1": {
        "id": "academy-tea-stop",
        "kind": "dialogue",
        "module": "fork",
        "title": "旧茶棚的闲谈",
        "desc": "岔路边的茶客记得许多不再打仗的日子。停下听一会儿，或沿另一边继续走。",
        "speaker": {
          "glyph": "茶",
          "name": "旧茶棚客",
          "lines": [
            "这里不收过路费，只收一段故事。",
            "有人从左边来，说山里有座还亮着灯的书院。",
            "有人从右边来，说那盏灯等的不是将军，是孩子们。",
            "我在两条路之间摆了桌椅，谁愿意坐下都行。"
          ]
        },
        "finishMessage": "茶客把旧书院的位置画给了你",
        "symbol": "茶"
      },
      "3": {
        "id": "academy-lantern-keeper",
        "kind": "dialogue",
        "module": "ruins",
        "title": "守灯人的名册",
        "desc": "旧书院没有敌兵，只有一册空白名录和仍未熄灭的灯。听守名人讲完故事，替后来的人补上第一页。",
        "speaker": {
          "glyph": "名",
          "name": "书院守名人",
          "lines": [
            "你们终于来了。我等的不是军队，是愿意听完故事的人。",
            "孩子们从前在石板上写自己的名字，再写邻居的名字。",
            "城墙倒了，石板被搬去砌墙，名册也在那时散了。",
            "祭坛守名人托我留住最后一页，等后来的人续写。",
            "把你和同伴的名字记下来吧。灯会替你们照回家的路。"
          ]
        },
        "finishMessage": "新的名字被写回名册",
        "symbol": "名",
        "levelObjective": true
      }
    }
  },
  {
    "id": "heavenly-palace",
    "chapter": "第5章",
    "title": "大闹天宫",
    "region": "凌霄宝殿",
    "theme": "heaven",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "云路通向南天门，蟠桃园的仙童说天庭正为一场误会戒严。听完两边的说法，再决定如何面对天兵。",
    "objective": "穿过云阶，击退拦路天兵，带着蟠桃园的真相走到天门。",
    "victory": "钟声没有敲响。天兵收起兵刃，蟠桃园里那颗迟开的桃终于熟了。",
    "route": [
      "wide",
      "fork",
      "grove",
      "basin",
      "ruins",
      "wide"
    ],
    "biomes": [
      "heaven",
      "heaven",
      "heaven",
      "heaven",
      "moon",
      "heaven"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "heavenly-palace-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "蟠桃园的小仙童",
        "desc": "左侧茶棚般的云亭里有仙童讲述旧事；右侧石阶留有一枚仙桃。",
        "speaker": {
          "glyph": "桃",
          "name": "蟠桃园仙童",
          "side": "left",
          "lines": [
            "别急着替谁定罪，桃园里少的不是桃子，是一页旧名册。",
            "守园人把最后一枚熟桃留给了迷路的孩子。",
            "大圣闯园那夜，有人先把孩子们送出了南天门。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "南天门守军",
        "desc": "三名天兵奉命封锁云阶。问清缘由、击退守军，继续前往天门。",
        "chars": [
          "天",
          "兵",
          "将"
        ],
        "symbol": "天",
        "talker": {
          "glyph": "门",
          "name": "守门天将",
          "lines": [
            "玉帝的旨意写得很急，连缘由都没来得及写。",
            "园里的孩子失踪后，所有人都以为是大圣带走了他们。",
            "我守这道门许多年，第一次希望有人能替我问个明白。"
          ]
        },
        "id": "heavenly-palace-main",
        "module": "basin",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "peach-tree"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "cloud-pillar"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "cloud-pillar"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "peach-tree"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "energy",
        "amount": 5,
        "glyph": "桃",
        "name": "蟠桃"
      }
    ]
  },
  {
    "id": "narrow-escape",
    "chapter": "第6章",
    "title": "死里逃生",
    "region": "断桥余烬",
    "theme": "survival",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "夜袭后的山谷只剩半座桥。负伤的传令兵知道一条旧水道，追兵则堵住了两岸。",
    "objective": "击退追兵，救起负伤传令兵，再从断桥边抵达烽火台。",
    "victory": "烽火重新燃起。传令兵把信交给你，远处的城门终于打开。",
    "route": [
      "wide",
      "fork",
      "narrow",
      "obstacle",
      "gate",
      "wide"
    ],
    "biomes": [
      "grass",
      "mist",
      "mist",
      "ember",
      "ember",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "narrow-escape-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "桥边的旧木牌",
        "desc": "左岸老人知道如何越过断桥，右岸石阶留着一包急救药。",
        "speaker": {
          "glyph": "木",
          "name": "砍柴老人",
          "side": "left",
          "lines": [
            "水涨时别走桥心，贴着石墩能摸到旧缆绳。",
            "上回山洪来，守桥的兵把木板让给了村里的孩子。",
            "他们没来得及写下名字，只在桥头刻了一道道记号。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "rescue",
        "title": "断桥救信使",
        "desc": "追兵围住负伤的传令兵。先清开道路，再靠近他并救援。",
        "guards": [
          "追",
          "伏"
        ],
        "targets": [
          "信"
        ],
        "targetNames": [
          "负伤传令兵"
        ],
        "targetHpRatio": 0.26,
        "symbol": "援",
        "finishMessage": "传令兵把求援信交到你手中",
        "talker": {
          "glyph": "药",
          "name": "草药郎中",
          "lines": [
            "他一直捂着怀里的信，血都渗到封口上了。",
            "信里没有军情，只有一张村民迁往山后的名单。",
            "带着它去烽火台吧，活下来的人还在等消息。"
          ]
        },
        "id": "narrow-escape-main",
        "module": "obstacle",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "broken-bridge"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "ghost-lantern"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "ghost-lantern"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "broken-bridge"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "energy",
        "amount": 5,
        "glyph": "药",
        "name": "急救药包"
      }
    ]
  },
  {
    "id": "exorcist-road",
    "chapter": "第7章",
    "title": "降妖除魔",
    "region": "百鬼夜行",
    "theme": "spirit",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "山口的灯一盏接一盏熄灭。道士留下符纸，却在最后一座石坛前失去了踪迹。",
    "objective": "击退石坛前的妖魔，听完道士留下的话，再走到山门。",
    "victory": "百鬼散去，山民把灯重新挂回屋檐。道士的铃声从林间远远传来。",
    "route": [
      "wide",
      "fork",
      "grove",
      "ruins",
      "narrow",
      "wide"
    ],
    "biomes": [
      "mist",
      "mist",
      "forest",
      "cavern",
      "mist",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "exorcist-road-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "村口的纸符",
        "desc": "左侧林中有个躲起来的孩子，右侧石缝里压着护身符。",
        "speaker": {
          "glyph": "符",
          "name": "藏灯少年",
          "side": "left",
          "lines": [
            "我没有见过妖怪，只看见每家门口的灯都被吹灭了。",
            "道士说，害怕时先喊身边人的名字。",
            "我们一起把邻居的名字写在符纸上，贴满整条街。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "石坛妖影",
        "desc": "妖魔守在祭坛通道前，击退它们才能让山口的灯火复明。",
        "chars": [
          "妖",
          "魔",
          "魅"
        ],
        "symbol": "镇",
        "talker": {
          "glyph": "铃",
          "name": "失踪道士",
          "lines": [
            "符不是拿来吓人的，是让人记得彼此还在。",
            "这些妖影原本是守山人遗失的字，被黑雾困住了。",
            "请把最后一张符贴在山门上，天亮后它们就能回家。"
          ]
        },
        "id": "exorcist-road-main",
        "module": "ruins",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "ghost-lantern"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "spirit-seal"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "spirit-seal"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "ghost-lantern"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "glory",
        "amount": 1,
        "glyph": "符",
        "name": "护身灵符"
      }
    ]
  },
  {
    "id": "little-capture",
    "chapter": "第8章",
    "title": "捕捉小动物",
    "region": "竹林足迹",
    "theme": "beast",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "竹林里的小动物被猎网惊散，灵兔躲进一座旧笼旁。循着爪印找到它，救它脱困后让它选择愿意同行的人。",
    "objective": "打开竹笼，收服灵兔，再把它带到林间出口。",
    "victory": "灵兔轻轻碰了碰你的手，蹦进队伍中。竹林重新响起鸟鸣。",
    "route": [
      "wide",
      "fork",
      "grove",
      "basin",
      "ruins",
      "wide"
    ],
    "biomes": [
      "forest",
      "forest",
      "forest",
      "forest",
      "mist",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "little-capture-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "竹篱边的脚印",
        "desc": "左路有采竹人的讲述，右侧草窝藏着小动物爱吃的嫩笋。",
        "speaker": {
          "glyph": "篱",
          "name": "守竹婆婆",
          "side": "left",
          "lines": [
            "它们不是逃跑，是在找一条不碰到猎网的路。",
            "我把竹笋留在右边石阶，它们会自己过来吃。",
            "等灵兔愿意跟你走时，千万别把它抱得太紧。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "cage",
        "title": "灵兔出笼",
        "desc": "找到笼边的石扣，走到开关处打开木笼；灵兔愿意同行时，可编入护卫队。",
        "captive": "兔",
        "capture": true,
        "symbol": "兔",
        "finishMessage": "灵兔愿意与你结伴",
        "talker": {
          "glyph": "猎",
          "name": "弃弓猎人",
          "lines": [
            "我原以为只要抓住它，就能换来一袋粮。",
            "可它一直把草窝里的小鸟挡在身后。",
            "我把弓放下了，剩下的路请你替它选。"
          ]
        },
        "id": "little-capture-main",
        "module": "basin",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "animal-den"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "cage-net"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "cage-net"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "animal-den"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "energy",
        "amount": 5,
        "glyph": "笋",
        "name": "嫩竹笋"
      }
    ]
  },
  {
    "id": "westward-journey",
    "chapter": "第9章",
    "title": "西游取经",
    "region": "流沙古道",
    "theme": "west",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "经卷被风沙卷进古道深处。沿途的行脚僧说，最难找回的不是经卷，而是愿意再同行的人。",
    "objective": "击退沙道上的拦路妖兵，找回经卷并抵达驿亭。",
    "victory": "经卷重新装订。师徒没有赶路，先在驿亭替迷路的孩子读完了一页。",
    "route": [
      "wide",
      "fork",
      "gourd",
      "ruins",
      "grove",
      "wide"
    ],
    "biomes": [
      "desert",
      "desert",
      "desert",
      "ember",
      "forest",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "westward-journey-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "驿路茶摊",
        "desc": "左侧茶摊听一段师徒旧事；右边风蚀石后留有一页残经。",
        "speaker": {
          "glyph": "僧",
          "name": "行脚僧",
          "side": "left",
          "lines": [
            "经卷里写的第一句，是“有人同行”。",
            "猴、猪、沙和马都走得很慢，却没人把谁丢在路上。",
            "我只想把这句话送到下一座村子。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "风沙妖兵",
        "desc": "妖兵拦住古道，击退他们后沿脚印找回散落的经卷。",
        "chars": [
          "妖",
          "兵",
          "沙"
        ],
        "symbol": "经",
        "talker": {
          "glyph": "马",
          "name": "牵马人",
          "lines": [
            "我替师徒牵过一程马，记得白马最怕风声。",
            "沙里埋着一页经，不必挖得太深，听风就知道在哪。",
            "带着同伴一起走，路就不会太长。"
          ]
        },
        "id": "westward-journey-main",
        "module": "ruins",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "desert-stone"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "scroll-stone"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "scroll-stone"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "desert-stone"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "prosperity",
        "amount": 1,
        "glyph": "经",
        "name": "残页经卷"
      }
    ]
  },
  {
    "id": "dragon-palace",
    "chapter": "第10章",
    "title": "龙宫借宝",
    "region": "东海水府",
    "theme": "ocean",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "海底龙宫的定海针失去光芒，虾兵蟹将误把来客当成盗宝者。龟丞相愿意说明旧约。",
    "objective": "穿过水府，击退守卫并取回定海针，送回海眼。",
    "victory": "定海针归位，潮汐慢慢平稳。龙宫把一枚海贝交给岸边的渔村。",
    "route": [
      "wide",
      "fork",
      "basin",
      "gourd",
      "ruins",
      "wide"
    ],
    "biomes": [
      "ocean",
      "ocean",
      "ocean",
      "ocean",
      "cavern",
      "ocean"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "dragon-palace-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "珊瑚廊的龟丞相",
        "desc": "左廊听听龙宫旧约，右侧珊瑚下藏着一枚海贝。",
        "speaker": {
          "glyph": "龟",
          "name": "龟丞相",
          "side": "left",
          "lines": [
            "定海针原是为了压住海眼，不是龙宫的战利品。",
            "渔村修堤时借走了针上的铜环，后来一直不敢送回来。",
            "守卫不知道这件事，他们只是奉命守着空座。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "龙宫守卫",
        "desc": "虾兵蟹将守着海眼入口。说明误会并击退守卫，取回失光的定海针。",
        "chars": [
          "虾",
          "蟹",
          "兵"
        ],
        "symbol": "潮",
        "talker": {
          "glyph": "贝",
          "name": "拾贝少女",
          "lines": [
            "爷爷说海边每年都会退潮一次，好让村民修堤。",
            "那时海水从来没有怪罪过岸上的人。",
            "请把定海针带回去，别让两边继续互相害怕。"
          ]
        },
        "id": "dragon-palace-main",
        "module": "gourd",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "dragon-pillar"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "coral-arch"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "coral-arch"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "dragon-pillar"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "prosperity",
        "amount": 1,
        "glyph": "贝",
        "name": "东海明珠"
      }
    ]
  },
  {
    "id": "moon-rabbit",
    "chapter": "第11章",
    "title": "月宫寻兔",
    "region": "桂影长阶",
    "theme": "moon",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "月宫桂树的影子落在古道上，一只受惊的玉兔躲进药圃石笼。嫦娥留下的话，藏在两条月阶之间。",
    "objective": "打开药圃石笼，让玉兔愿意同行，再登上月宫长阶。",
    "victory": "玉兔把一撮桂花放进你的行囊。嫦娥终于听见月宫外的人间歌声。",
    "route": [
      "wide",
      "fork",
      "grove",
      "ruins",
      "narrow",
      "wide"
    ],
    "biomes": [
      "moon",
      "moon",
      "moon",
      "moon",
      "heaven",
      "moon"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "moon-rabbit-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "桂树下的旧歌",
        "desc": "左边石阶可以听嫦娥的故事，右侧月桂树下有一包桂花。",
        "speaker": {
          "glyph": "桂",
          "name": "月宫药童",
          "side": "left",
          "lines": [
            "她每天都望着人间，却从不问谁欠了谁。",
            "玉兔把药分给了月门外迷路的行者。",
            "若它愿意跟你走，就替它留一小枝桂花。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "cage",
        "title": "玉兔药圃",
        "desc": "走到药圃旁的月石机关，打开笼门并邀请玉兔同行。",
        "captive": "兔",
        "capture": true,
        "symbol": "兔",
        "finishMessage": "玉兔自愿加入旅程",
        "talker": {
          "glyph": "月",
          "name": "月门守望者",
          "lines": [
            "月宫的门没有锁，锁住的是我们以为回不去的心。",
            "玉兔一直在替迷路的人指路。",
            "带它去看一眼人间的桂花吧。"
          ]
        },
        "id": "moon-rabbit-main",
        "module": "ruins",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "moon-gate"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "peach-tree"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "peach-tree"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "moon-gate"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "energy",
        "amount": 5,
        "glyph": "桂",
        "name": "月桂花"
      }
    ]
  },
  {
    "id": "herbal-valley",
    "chapter": "第12章",
    "title": "草木医心",
    "region": "百草回廊",
    "theme": "herbal",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "采药人留下的草药图被虫群撕碎，两个受伤的字兵守着药篓。山谷没有恶人，只有一场来不及的雨。",
    "objective": "击退围住伤员的毒虫，救下采药字兵并护送他们到药庐。",
    "victory": "药庐的门重新打开。伤员把药方抄了两份，一份留给下一位路过的人。",
    "route": [
      "wide",
      "fork",
      "grove",
      "basin",
      "ruins",
      "wide"
    ],
    "biomes": [
      "forest",
      "forest",
      "forest",
      "swamp",
      "forest",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "herbal-valley-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "采药人的草图",
        "desc": "左侧林缘听药童讲采药路线，右侧石阶旁有一包止血草。",
        "speaker": {
          "glyph": "药",
          "name": "小药童",
          "side": "left",
          "lines": [
            "止血草叶背有一条银线，认错了就会越敷越疼。",
            "姐姐总把药先分给陌生人，自己最后才包扎。",
            "我把草图画在树皮上，盼着有人送到药庐。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "rescue",
        "title": "百草圃救伤员",
        "desc": "毒虫围住两名负伤采药字兵。清开虫群后靠近并救援。",
        "guards": [
          "毒",
          "虫"
        ],
        "targets": [
          "药",
          "草"
        ],
        "targetNames": [
          "负伤采药人",
          "采药学徒"
        ],
        "targetHpRatio": 0.3,
        "symbol": "药",
        "finishMessage": "采药人带回完整草药图",
        "id": "herbal-valley-main",
        "module": "basin",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "herb-mortar"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "animal-den"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "animal-den"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "herb-mortar"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "energy",
        "amount": 5,
        "glyph": "草",
        "name": "止血草"
      }
    ]
  },
  {
    "id": "chess-trial",
    "chapter": "第13章",
    "title": "机关棋阵",
    "region": "黑白石盘",
    "theme": "machine",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "古阵把每一条路都变成棋步。守阵人并不想伤人，只想知道来者是否看见了阵中被困的棋童。",
    "objective": "破解棋阵、救下棋童，再沿石盘边缘离开。",
    "victory": "棋阵自行收拢，棋童把最后一颗白子送给你，说它属于下一盘棋。",
    "route": [
      "wide",
      "fork",
      "narrow",
      "obstacle",
      "basin",
      "ruins"
    ],
    "biomes": [
      "cavern",
      "cavern",
      "cavern",
      "moon",
      "cavern",
      "cavern"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "chess-trial-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "黑白两枚棋子",
        "desc": "左侧棋台有守阵人的留言，右侧石格里留有一枚白棋。",
        "speaker": {
          "glyph": "棋",
          "name": "阵中棋童",
          "side": "left",
          "lines": [
            "我不是被关起来的，是忘记了怎样从棋盘上走下来。",
            "左边的黑子每回都挡路，右边的白子却给我留空位。",
            "你可以救我出去，也可以陪我走完最后三步。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "rescue",
        "title": "棋阵困字",
        "desc": "守阵棋子封住出口。击退黑棋后，靠近被困棋童并把它带出阵盘。",
        "guards": [
          "车",
          "卒",
          "炮"
        ],
        "targets": [
          "童"
        ],
        "targetNames": [
          "棋童"
        ],
        "symbol": "棋",
        "finishMessage": "棋童找到了阵外的路",
        "id": "chess-trial-main",
        "module": "obstacle",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "chess-seal"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "stone-tablet"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "stone-tablet"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "chess-seal"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "prosperity",
        "amount": 1,
        "glyph": "白",
        "name": "白玉棋子"
      }
    ]
  },
  {
    "id": "flame-mountain",
    "chapter": "第14章",
    "title": "火焰山行旅",
    "region": "芭蕉余风",
    "theme": "ember",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "火山口的热浪吹散了商队的水囊。铁扇公主留下芭蕉扇，但借扇之前得先听听她为何不肯离开山口。",
    "objective": "穿过火焰山，击退失控火灵并找到熄火的风口。",
    "victory": "火焰收成一圈暖光。商队把最后一壶水留给了山脚的庄稼。",
    "route": [
      "wide",
      "fork",
      "gourd",
      "basin",
      "ruins",
      "wide"
    ],
    "biomes": [
      "desert",
      "ember",
      "ember",
      "ember",
      "cavern",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "flame-mountain-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "山脚的借扇人",
        "desc": "左边听铁扇公主说旧约，右侧背阴处藏着清凉泉水。",
        "speaker": {
          "glyph": "扇",
          "name": "铁扇公主",
          "side": "left",
          "lines": [
            "这把扇子不是宝物，是山脚人每年借来救庄稼的风。",
            "我不愿交给只想赶路的人，他们总忘了把它送回来。",
            "先替山下的田引一次风，我就告诉你风口在哪。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "火灵失控",
        "desc": "火灵被岩浆喷涌惊醒，清出路口后将芭蕉扇送到熄火风口。",
        "chars": [
          "火",
          "灵",
          "焰"
        ],
        "symbol": "风",
        "talker": {
          "glyph": "农",
          "name": "山脚老农",
          "lines": [
            "火山醒来时，第一缕风要吹向田地。",
            "大家怕热，却更怕明年没有种子。",
            "扇子上的裂纹，是风替人挡过的伤。"
          ]
        },
        "id": "flame-mountain-main",
        "module": "basin",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "fire-brazier"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "volcanic-rock"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "volcanic-rock"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "fire-brazier"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "energy",
        "amount": 5,
        "glyph": "泉",
        "name": "清凉泉水"
      }
    ]
  },
  {
    "id": "nether-ferry",
    "chapter": "第15章",
    "title": "幽冥渡口",
    "region": "忘川灯影",
    "theme": "underworld",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "忘川边没有追兵，只有一条船和许多不肯被遗忘的名字。摆渡人请你替他找回河灯上的字。",
    "objective": "听完摆渡人的故事，点亮河灯，再走上彼岸。",
    "victory": "河灯一盏盏漂远。那些名字终于越过忘川，去往有人等候的地方。",
    "route": [
      "wide",
      "fork",
      "narrow",
      "ruins",
      "basin",
      "wide"
    ],
    "biomes": [
      "mist",
      "underworld",
      "underworld",
      "underworld",
      "moon",
      "mist"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": true,
    "events": {
      "1": {
        "id": "nether-ferry-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "不渡人的小路",
        "desc": "左边岸上有无名者留下的字，右边芦苇里藏着一盏河灯。",
        "speaker": {
          "glyph": "渡",
          "name": "忘川摆渡人",
          "side": "left",
          "lines": [
            "我不问亡者从哪里来，只问他们还记不记得谁。",
            "河灯上写名字，不能写官职，也不能写战功。",
            "有些人走到岸边才想起，自己很久没被人叫过名字。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "dialogue",
        "title": "河灯名册",
        "desc": "摆渡人手里的名册被水浸透。逐句听完他的故事，替河灯找回名字。",
        "speaker": {
          "glyph": "灯",
          "name": "忘川摆渡人",
          "side": "right",
          "lines": [
            "第一盏灯上写着“等你回家”。",
            "第二盏灯上写着“我没有怪你”。",
            "第三盏灯没有字，只剩一滴没有落下来的泪。",
            "把你记得的名字说给我听，河水会替他们记住。"
          ]
        },
        "finishMessage": "河灯重新写上了名字",
        "symbol": "灯",
        "id": "nether-ferry-main",
        "module": "ruins",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "ferry-boat"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "ghost-lantern"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "ghost-lantern"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "ferry-boat"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "prosperity",
        "amount": 1,
        "glyph": "灯",
        "name": "渡河灯芯"
      }
    ]
  },
  {
    "id": "star-river",
    "chapter": "第16章",
    "title": "星河归舟",
    "region": "银河渡口",
    "theme": "starlit",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "流星雨把一艘小舟冲离了星河航道。船上的孩子们正等着天文官把每颗星星叫回原来的位置。",
    "objective": "找齐星图上的名字，听完天文官的指引并登上归舟。",
    "victory": "星图重新连成河。小舟驶向人间时，船上的孩子都记住了自己的那颗星。",
    "route": [
      "wide",
      "fork",
      "grove",
      "ruins",
      "narrow",
      "wide"
    ],
    "biomes": [
      "starlit",
      "starlit",
      "heaven",
      "starlit",
      "moon",
      "starlit"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": true,
    "events": {
      "1": {
        "id": "star-river-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "星图抄写员",
        "desc": "左侧听孩子说星星的名字，右侧星石下有一枚星砂。",
        "speaker": {
          "glyph": "星",
          "name": "小小抄星员",
          "side": "left",
          "lines": [
            "我给星星取名：回家、等你、没关系。",
            "天文官说这些名字不在旧星图里。",
            "可只要有人叫它们，它们就会亮起来。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "dialogue",
        "title": "归舟星图",
        "desc": "在星图台前与天文官交谈，记下三颗迷航星的名字。",
        "speaker": {
          "glyph": "官",
          "name": "守星天文官",
          "side": "right",
          "lines": [
            "第一颗星叫“别怕”，它照着最远的水面。",
            "第二颗星叫“有人同行”，它落在小舟前方。",
            "最后一颗星没有名字，等你替它写下归途。",
            "名字记好了吗？我们启航，让星河也有岸。"
          ]
        },
        "finishMessage": "归舟找到了回家的星路",
        "symbol": "星",
        "id": "star-river-main",
        "module": "ruins",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "star-obelisk"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "ferry-boat"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "ferry-boat"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "star-obelisk"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "energy",
        "amount": 5,
        "glyph": "砂",
        "name": "星砂"
      }
    ]
  },
  {
    "id": "mist-village",
    "chapter": "第17章",
    "title": "迷雾村夜",
    "region": "纸灯巷陌",
    "theme": "mist",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "雾里传来敲门声，村民却不敢开门。一个受伤的字兵守着最后一盏纸灯，说雾中有人在找自己的家。",
    "objective": "驱散村口的迷雾敌兵，救下受伤字兵并把纸灯送到巷尾。",
    "victory": "雾散时，家家门前都亮起纸灯。受伤的字兵终于认出了自己的巷子。",
    "route": [
      "wide",
      "fork",
      "grove",
      "narrow",
      "ruins",
      "wide"
    ],
    "biomes": [
      "mist",
      "mist",
      "forest",
      "mist",
      "cavern",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "mist-village-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "巷口的纸灯婆婆",
        "desc": "左巷听一段村庄旧事，右巷门槛上留着一张回家的字条。",
        "speaker": {
          "glyph": "灯",
          "name": "纸灯婆婆",
          "side": "left",
          "lines": [
            "雾不是从山里来的，是大家都忘了给谁留一盏灯。",
            "我家的灯罩上写着邻居的名字，不怕认错门。",
            "巷尾那位伤兵一直问，灯还亮着吗。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "rescue",
        "title": "灯下的伤兵",
        "desc": "雾兵围住了负伤的守巷字兵。击退雾兵后靠近救援，护送纸灯前行。",
        "guards": [
          "雾",
          "兵"
        ],
        "targets": [
          "灯"
        ],
        "targetNames": [
          "负伤守巷人"
        ],
        "targetHpRatio": 0.24,
        "symbol": "灯",
        "finishMessage": "守巷人重新认出了回家路",
        "id": "mist-village-main",
        "module": "narrow",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "paper-lantern"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "village-well"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "village-well"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "paper-lantern"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "prosperity",
        "amount": 1,
        "glyph": "灯",
        "name": "纸灯字条"
      }
    ]
  },
  {
    "id": "beast-valley",
    "chapter": "第18章",
    "title": "百兽山谷",
    "region": "兽语回响",
    "theme": "beast",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "山谷的猎网困住了狐、鹿与鹤。山神没有命令你带走它们，只请你先听懂每一种求救声。",
    "objective": "击退猎人，解开兽网，让三只小动物自由选择是否同行。",
    "victory": "狐、鹿与鹤沿山脊跑远，又在队伍前方停下等你。山谷重新有了兽鸣。",
    "route": [
      "wide",
      "fork",
      "grove",
      "basin",
      "ruins",
      "wide"
    ],
    "biomes": [
      "forest",
      "forest",
      "forest",
      "forest",
      "mist",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "beast-valley-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "兽医的木哨",
        "desc": "左边有兽医吹奏的安抚曲，右侧树洞里藏着一把剪网小刀。",
        "speaker": {
          "glyph": "哨",
          "name": "山谷兽医",
          "side": "left",
          "lines": [
            "别追它们，先把网剪开，手放低一点。",
            "狐会先看你的眼睛，鹿会先闻你的手。",
            "鹤不怕高，只怕翅膀上有缠住的线。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "rescue",
        "title": "百兽脱网",
        "desc": "猎人守着三只受困的小动物。清开猎人，再逐一靠近，邀请它们同行。",
        "guards": [
          "猎",
          "网"
        ],
        "targets": [
          "狐",
          "鹿",
          "鹤"
        ],
        "targetNames": [
          "灵狐",
          "山鹿",
          "白鹤"
        ],
        "capture": true,
        "symbol": "兽",
        "finishMessage": "三只小动物选择与你同行",
        "id": "beast-valley-main",
        "module": "basin",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "animal-den"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "cage-net"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "cage-net"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "animal-den"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "energy",
        "amount": 5,
        "glyph": "哨",
        "name": "安抚木哨"
      }
    ]
  },
  {
    "id": "mirror-lake",
    "chapter": "第19章",
    "title": "镜湖幻境",
    "region": "水月回廊",
    "theme": "ocean",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "镜湖把岸边的路映成了两条。湖心的幻鲤叼走一面旧镜，渔女说它只是在寻找失散的鱼群。",
    "objective": "打开莲台石门，收服幻鲤并把旧镜送回湖岸。",
    "victory": "湖面不再分出真假。幻鲤把镜子推回岸边，鱼群沿着月光游向深水。",
    "route": [
      "wide",
      "fork",
      "basin",
      "grove",
      "ruins",
      "wide"
    ],
    "biomes": [
      "ocean",
      "ocean",
      "ocean",
      "forest",
      "moon",
      "ocean"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "mirror-lake-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "渔女的双桨",
        "desc": "左岸听渔女解释镜湖传说，右侧芦苇间藏有一枚鱼鳞信物。",
        "speaker": {
          "glyph": "渔",
          "name": "镜湖渔女",
          "side": "left",
          "lines": [
            "镜子照出两条路，不代表其中一条是假的。",
            "幻鲤只是想找到鱼群，别把它当成偷镜子的贼。",
            "让它自己决定，是留在湖里还是跟你走。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "cage",
        "title": "莲台幻鲤",
        "desc": "启动莲台边的水纹机关，打开石门；幻鲤愿意时可以加入队伍。",
        "captive": "鲤",
        "capture": true,
        "symbol": "鲤",
        "finishMessage": "幻鲤选择与你同行",
        "talker": {
          "glyph": "莲",
          "name": "莲台守护者",
          "lines": [
            "鱼群迁徙时，总会留一条最亮的鳞片给落单者。",
            "这面镜子是渔女家传的，别让它沉进湖底。",
            "你们听懂了湖水，就已经找到出口。"
          ]
        },
        "id": "mirror-lake-main",
        "module": "grove",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "lotus-stone"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "coral-arch"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "coral-arch"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "lotus-stone"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "prosperity",
        "amount": 1,
        "glyph": "鳞",
        "name": "鱼鳞信物"
      }
    ]
  },
  {
    "id": "old-city-watch",
    "chapter": "第20章",
    "title": "守望旧城",
    "region": "残墙灯火",
    "theme": "wall",
    "sceneGlow": "rgba(239,208,133,.2)",
    "sceneAccent": "rgba(131,184,192,.16)",
    "description": "旧城最后一截城墙塌了，守城字兵与逃来的村民互不信任。你要替他们守住夜里，也替他们说开误会。",
    "objective": "击退城外匪兵，救下伤员，让旧城门前重新亮起灯火。",
    "victory": "村民和守军一起搬开城门碎石。城里有人第一次叫出了对方的名字。",
    "route": [
      "wide",
      "fork",
      "narrow",
      "ruins",
      "gate",
      "wide"
    ],
    "biomes": [
      "grass",
      "mist",
      "cavern",
      "cavern",
      "wall",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "old-city-watch-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "墙根下的刻字",
        "desc": "左侧墙根留着旧城孩子的刻字，右边旗架旁有一枚招募令。",
        "speaker": {
          "glyph": "刻",
          "name": "城中刻字匠",
          "side": "left",
          "lines": [
            "这面墙上刻过敌人的名字，也刻过邻居的名字。",
            "后来我把两种名字都磨掉了，因为他们开始互相害怕。",
            "现在城墙又塌了，也许可以重新刻一次。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "残墙夜袭",
        "desc": "匪兵趁乱冲向城门。击退他们并打开通道，让村民与守军一起修墙。",
        "chars": [
          "匪",
          "兵",
          "卒"
        ],
        "symbol": "守",
        "talker": {
          "glyph": "旗",
          "name": "断旗守卒",
          "lines": [
            "城门不是为了把人关在外面，是为了让里面的人睡个安稳觉。",
            "可我们守太久了，忘了自己也要走出去。",
            "天亮后，请帮我把这面旗插到村口，不插在城头。"
          ]
        },
        "id": "old-city-watch-main",
        "module": "ruins",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "stone-tablet"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "banner-torn"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "banner-torn"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "stone-tablet"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "row": 4,
        "kind": "glory",
        "amount": 1,
        "glyph": "令",
        "name": "旧城招募令"
      }
    ]
  },
  {
    "id": "peach-garden-oath",
    "chapter": "第21章",
    "title": "桃园结义",
    "region": "春雨桃林",
    "theme": "bond",
    "sceneGlow": "rgba(246,164,168,.25)",
    "sceneAccent": "rgba(255,220,157,.18)",
    "description": "桃林里三位旧友为一封未送出的家书争执。村民说，誓言不是要他们永远意见相同，而是别把彼此的名字忘掉。",
    "objective": "走过桃林，听完三位旧友的心事，在结义石前写下新的约定。",
    "victory": "雨停了。三人把家书交给你带去城中，也各自写下了愿意重新开始的名字。",
    "route": [
      "wide",
      "fork",
      "grove",
      "wide",
      "fork",
      "ruins",
      "wide"
    ],
    "biomes": [
      "forest",
      "forest",
      "forest",
      "grass",
      "forest",
      "grass",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": true,
    "events": {
      "1": {
        "id": "peach-garden-oath-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "桃花渡口的老船夫",
        "desc": "左侧船夫记得三人第一次相逢；右侧桃树下压着一封没有寄出的信。",
        "speaker": {
          "glyph": "舟",
          "name": "桃花船夫",
          "side": "left",
          "lines": [
            "那年他们都说要护天下人，后来却忘了先回信给家里。",
            "桃花每年都会落，不代表树不想再开一次。",
            "信封里没有胜负，只有一个孩子写的“都要平安”。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "dialogue",
        "title": "三封家书",
        "desc": "在结义石旁听三位旧友逐句读完家书，替他们把争执落在纸上。",
        "speaker": {
          "glyph": "义",
          "name": "桃园守碑人",
          "side": "right",
          "lines": [
            "第一封写着：路再远，也要记得给家里报平安。",
            "第二封写着：若意见不同，先坐下来听完。",
            "最后一封只写了三个名字，后面留着空白。",
            "把你们的约定写上去吧。石碑不替人许愿，只替人记得。"
          ]
        },
        "finishMessage": "三位旧友把新的约定刻在结义石上",
        "symbol": "义",
        "id": "peach-garden-oath-main",
        "module": "wide",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "peach-oath-stone"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "peach-rain-tree"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "peach-rain-tree"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "peach-oath-stone"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "桃",
        "name": "春桃蜜饯",
        "amount": 5
      },
      {
        "module": 5,
        "side": "left",
        "kind": "prosperity",
        "glyph": "盟",
        "name": "旧誓盟书",
        "amount": 1
      }
    ]
  },
  {
    "id": "borrow-arrows",
    "chapter": "第22章",
    "title": "草船借箭",
    "region": "江雾连营",
    "theme": "river-mist",
    "sceneGlow": "rgba(157,205,218,.22)",
    "sceneAccent": "rgba(230,228,196,.17)",
    "description": "大雾封住江面，粮船迟迟不敢靠岸。两边守军都把对方当成来犯之敌，船工只求先把落水的人救上来。",
    "objective": "穿过江雾连营，听清船工的请求，解除江心误会后抵达南岸。",
    "victory": "天亮时箭矢插满了草船，也照亮了船上那几名被救起的水手。两岸终于放下弓弩。",
    "route": [
      "wide",
      "fork",
      "basin",
      "gourd",
      "fork",
      "wide"
    ],
    "biomes": [
      "ocean",
      "mist",
      "ocean",
      "ocean",
      "mist",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "borrow-arrows-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "芦苇荡里的船工",
        "desc": "左侧有渔家讲述江雾旧事，右侧草船旁放着一捆备用缆绳。",
        "speaker": {
          "glyph": "舟",
          "name": "江边船工",
          "side": "left",
          "lines": [
            "雾里看不清旗号，先喊名字，别先放箭。",
            "我家小船载过两边的伤员，船底也有两边的补丁。",
            "落水的人都怕冷，没人问他穿的是哪一边的衣裳。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "江心误射",
        "desc": "连营守军误认草船为敌船。击退最前方的拦截者，也可先与船工交谈弄清情况。",
        "chars": [
          "弓",
          "弩",
          "守"
        ],
        "symbol": "雾",
        "talker": {
          "glyph": "旗",
          "name": "连营小校",
          "lines": [
            "旗子被雾水浸透了，我看不清上面的字。",
            "船上有落水的人，我听见他们一直在喊救命。",
            "先把弓放低吧。等他们靠岸，再问是谁派来的。"
          ]
        },
        "id": "borrow-arrows-main",
        "module": "gourd",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "reed-boat"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "arrow-rack"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "arrow-rack"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "reed-boat"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "缆",
        "name": "备用缆绳",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "glory",
        "glyph": "箭",
        "name": "借来的羽箭",
        "amount": 1
      }
    ]
  },
  {
    "id": "changban-lanterns",
    "chapter": "第23章",
    "title": "长坂护幼",
    "region": "长坂坡灯阵",
    "theme": "rescue",
    "sceneGlow": "rgba(248,164,112,.23)",
    "sceneAccent": "rgba(242,215,156,.18)",
    "description": "长坂坡的队伍被冲散，几名孩子躲在翻倒的粮车后。受伤的护送人仍守着路标，不肯丢下最后一辆车。",
    "objective": "打通粮车旁的道路，救出孩子与护送人，再把他们带到村口。",
    "victory": "孩子们把一盏盏路灯接成了线。最后一辆粮车也安全进村，坡下的人终于等来了家人。",
    "route": [
      "wide",
      "fork",
      "narrow",
      "obstacle",
      "gate",
      "wide"
    ],
    "biomes": [
      "grass",
      "mist",
      "mist",
      "wall",
      "wall",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "changban-lanterns-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "倒车旁的老妇人",
        "desc": "老妇人记得每个孩子的名字；另一侧车辙里散落着没有被雨淋湿的干粮。",
        "speaker": {
          "glyph": "粮",
          "name": "送粮婆婆",
          "side": "left",
          "lines": [
            "孩子都认识这盏灯，灯上写着他们家的门牌。",
            "我先把干粮分给小的，护卫们说自己还能撑一撑。",
            "别追远处的火把，那是人家用来找同伴的信号。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "rescue",
        "title": "粮车后的孩子",
        "desc": "拦路者围住了护送队。清出道路后，逐一靠近孩子和负伤的护送人并救援。",
        "guards": [
          "拦",
          "兵"
        ],
        "targets": [
          "童",
          "护"
        ],
        "targetNames": [
          "迷路孩子",
          "负伤护送人"
        ],
        "targetHpRatio": 0.3,
        "symbol": "护",
        "finishMessage": "孩子们跟着灯火回到了村口",
        "talker": {
          "glyph": "车",
          "name": "粮车护送人",
          "lines": [
            "我答应过他们的家人，一定把人和粮都送到。",
            "车轮坏了不要紧，记住村口那棵歪树就不会走错。",
            "能不能帮我把最小的孩子抱下车？他一直在找姐姐。"
          ]
        },
        "id": "changban-lanterns-main",
        "module": "obstacle",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "child-lantern-cart"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "roadside-banner"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "roadside-banner"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "child-lantern-cart"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "饼",
        "name": "干粮包",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "glory",
        "glyph": "护",
        "name": "护送木牌",
        "amount": 1
      }
    ]
  },
  {
    "id": "empty-fort-melody",
    "chapter": "第24章",
    "title": "空城琴声",
    "region": "西城月门",
    "theme": "quiet",
    "sceneGlow": "rgba(191,177,235,.22)",
    "sceneAccent": "rgba(245,205,142,.15)",
    "description": "城门大开，街上却空无一人。守城人没有摆下陷阱，只在城楼弹琴；琴声里藏着一封请来客帮忙转交的信。",
    "objective": "绕过空城街巷，与城楼守琴人交谈，听懂曲中暗号后点亮城门灯。",
    "victory": "来客听完琴曲，没有下令攻城。守城人把城门钥匙交给邻居，整座城在月色里重新有了人声。",
    "route": [
      "wide",
      "fork",
      "ruins",
      "narrow",
      "fork",
      "wide"
    ],
    "biomes": [
      "moon",
      "mist",
      "wall",
      "moon",
      "wall",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": true,
    "events": {
      "1": {
        "id": "empty-fort-melody-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "空巷里的卖灯人",
        "desc": "左侧灯铺老板留着一盏没卖出的灯；右侧石阶上有守城人的琴谱。",
        "speaker": {
          "glyph": "灯",
          "name": "空城灯铺老板",
          "side": "left",
          "lines": [
            "今天没有人买灯，可我还是把门开着。",
            "城楼上的琴声弹到第三遍，城里人才敢出来。",
            "若你听见错的音，就停下来等一等。急着猜，会把好事猜成坏事。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "dialogue",
        "title": "城楼三段琴声",
        "desc": "与守琴人逐句交谈，分清三段琴声各自代表的意思，再替城门点亮引路灯。",
        "speaker": {
          "glyph": "琴",
          "name": "西城守琴人",
          "side": "right",
          "lines": [
            "第一段是空街：我不设伏，只请你听我说完。",
            "第二段是旧井：城里人都躲在那里，没有人想打仗。",
            "最后一段是开门：若你愿意放下刀，灯就会亮起来。"
          ]
        },
        "finishMessage": "守城人与来客在城门下交换了姓名",
        "symbol": "琴",
        "id": "empty-fort-melody-main",
        "module": "narrow",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "moon-zither-stand"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "empty-city-gate"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "empty-city-gate"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "moon-zither-stand"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "谱",
        "name": "残缺琴谱",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "prosperity",
        "glyph": "灯",
        "name": "西城灯契",
        "amount": 1
      }
    ]
  },
  {
    "id": "white-bone-truth",
    "chapter": "第25章",
    "title": "白骨山辨真",
    "region": "三叠白骨岭",
    "theme": "spirit",
    "sceneGlow": "rgba(207,214,222,.22)",
    "sceneAccent": "rgba(160,137,211,.19)",
    "description": "山路上三次遇见同一位卖菜人：一次求水，一次找女儿，一次拦路。悟空说那是妖，村童却记得他曾给自己留过一袋米。",
    "objective": "穿过三叠山，听完村童与守山人的证词，击退拦路妖影并找出卖菜人的去向。",
    "victory": "妖影散去，真正的卖菜人从石洞里走出来。大家没有追问他为何失踪，只先把那袋米送回了村里。",
    "route": [
      "wide",
      "fork",
      "grove",
      "ruins",
      "fork",
      "narrow",
      "wide"
    ],
    "biomes": [
      "mist",
      "forest",
      "forest",
      "cavern",
      "mist",
      "cavern",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "white-bone-truth-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "石洞前的村童",
        "desc": "左侧村童说见过卖菜人，右侧石缝中留着一只被打翻的菜篮。",
        "speaker": {
          "glyph": "篮",
          "name": "山路村童",
          "side": "left",
          "lines": [
            "他每次出现都戴着不一样的草帽，可篮子底下的补丁一样。",
            "他说想去山外找女儿，我就把家里的干粮分给他。",
            "要是大家都只记得他像谁，就没人记得他做过什么。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "三叠山妖影",
        "desc": "妖影挡在山洞前。击退它们并与守山人核对线索，辨清眼前人究竟是谁。",
        "chars": [
          "白",
          "骨",
          "魅"
        ],
        "symbol": "辨",
        "talker": {
          "glyph": "悟",
          "name": "守山行者",
          "lines": [
            "我看见的是妖气，孩子记住的是一袋米。",
            "山里有东西能学会别人的模样，却学不会替人担心。",
            "等妖影散去，看看谁还记得那篮菜放在哪里。"
          ]
        },
        "id": "white-bone-truth-main",
        "module": "ruins",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "white-bone-sign"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "mountain-cave-seal"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "mountain-cave-seal"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "white-bone-sign"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "菜",
        "name": "山野菜篮",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "glory",
        "glyph": "骨",
        "name": "白骨岭路引",
        "amount": 1
      }
    ]
  },
  {
    "id": "gao-village-night",
    "chapter": "第26章",
    "title": "高老庄夜话",
    "region": "月下猪圈村",
    "theme": "beast",
    "sceneGlow": "rgba(194,207,141,.2)",
    "sceneAccent": "rgba(235,191,132,.18)",
    "description": "庄里闹鬼的传闻传了三晚，丢掉的却只是几袋粮。村口的新住客把自己关进旧猪圈，不敢承认曾化作野兽吓到孩子。",
    "objective": "查明庄里夜惊的缘由，打开旧圈门，让新住客自己决定是否留下帮忙。",
    "victory": "孩子们给新住客送来一串谷穗。夜里再没有怪声，猪圈门也被改成了敞开的仓门。",
    "route": [
      "wide",
      "fork",
      "grove",
      "gourd",
      "fork",
      "wide"
    ],
    "biomes": [
      "forest",
      "forest",
      "mist",
      "forest",
      "grass",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "gao-village-night-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "被吓醒的庄稼孩子",
        "desc": "孩子愿意说清夜里的脚步声；谷仓旁还剩一袋被咬开的粮食。",
        "speaker": {
          "glyph": "粮",
          "name": "庄稼小满",
          "side": "left",
          "lines": [
            "我看见一个很大的影子，可它把倒下的粮袋扶起来了。",
            "它走路时一直回头，像怕有人追上来。",
            "我把谷穗放在圈门边，它闻了闻，没有拿走。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "cage",
        "title": "旧圈门开锁",
        "desc": "循着谷粒找到机关，打开旧圈门；请先听住客解释，再让它自愿同行或回到村里。",
        "captive": "猪",
        "capture": true,
        "symbol": "庄",
        "finishMessage": "新住客与庄里人互相道歉",
        "id": "gao-village-night-main",
        "module": "gourd",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "grain-pen-gate"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "wild-boar-stone"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "wild-boar-stone"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "grain-pen-gate"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "穗",
        "name": "金黄谷穗",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "prosperity",
        "glyph": "门",
        "name": "庄门通行牌",
        "amount": 1
      }
    ]
  },
  {
    "id": "daughter-kingdom-crossing",
    "chapter": "第27章",
    "title": "女儿国渡河",
    "region": "子母河畔",
    "theme": "river-mist",
    "sceneGlow": "rgba(223,157,177,.2)",
    "sceneAccent": "rgba(123,196,198,.2)",
    "description": "河水涨过石桥，送亲队伍和过路商旅被困在两岸。王城使者不愿借船，船娘却说两边都在等同一封信。",
    "objective": "探访两岸居民，找回被水冲走的和解信，在退潮前帮助双方安全过河。",
    "victory": "河船来回摆渡了一整夜。使者与商旅一起抬船上岸，王城把渡口留给所有过路人。",
    "route": [
      "wide",
      "fork",
      "basin",
      "gourd",
      "fork",
      "wide"
    ],
    "biomes": [
      "ocean",
      "ocean",
      "mist",
      "ocean",
      "forest",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": true,
    "events": {
      "1": {
        "id": "daughter-kingdom-crossing-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "河心小船上的船娘",
        "desc": "左岸船娘愿意借船，右岸岸亭石下压着一封被水浸湿的信。",
        "speaker": {
          "glyph": "舟",
          "name": "子母河船娘",
          "side": "left",
          "lines": [
            "河水不认国界，船也不该认。",
            "那封信写给两岸的人，不是写给王宫里的一个人。",
            "你先把信递给对岸，我就把船划回来接剩下的人。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "dialogue",
        "title": "两岸借船书",
        "desc": "与使者和船娘交谈，听完两边的顾虑，再把和解信交到渡口石碑前。",
        "speaker": {
          "glyph": "使",
          "name": "王城渡河使者",
          "side": "right",
          "lines": [
            "王城担心船不够，才让守卫把桥封住。",
            "船娘担心一边先过，另一边会永远等下去。",
            "信上写着：先让伤者、老人和孩子上船。",
            "这次我亲自留下，直到最后一人也过河。"
          ]
        },
        "finishMessage": "王城与船娘约定共守渡口",
        "symbol": "渡",
        "id": "daughter-kingdom-crossing-main",
        "module": "gourd",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "river-ferry-arch"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "letter-in-bottle"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "letter-in-bottle"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "river-ferry-arch"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "信",
        "name": "防水家书",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "prosperity",
        "glyph": "舟",
        "name": "渡口船券",
        "amount": 1
      }
    ]
  },
  {
    "id": "lion-ridge-lamps",
    "chapter": "第28章",
    "title": "狮驼岭灯火",
    "region": "三妖石寨",
    "theme": "spirit",
    "sceneGlow": "rgba(176,146,205,.2)",
    "sceneAccent": "rgba(231,165,111,.2)",
    "description": "山寨门口挂着三盏灯：一盏为妖王照路，一盏为被困村民留门，一盏被小妖偷偷藏进了粮仓。",
    "objective": "穿过狮驼岭，击退石寨守卫，救出粮仓里的村民并点亮三盏灯。",
    "victory": "村民把三盏灯摆在同一张桌上。妖王没有回来，寨里的小妖却留下来帮忙修路。",
    "route": [
      "wide",
      "fork",
      "grove",
      "ruins",
      "fork",
      "gate",
      "wide"
    ],
    "biomes": [
      "cavern",
      "mist",
      "cavern",
      "ember",
      "cavern",
      "wall",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "lion-ridge-lamps-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "寨门下的小妖兵",
        "desc": "左侧小妖兵藏着灯芯，右侧石栏后有村民留下的粮袋。",
        "speaker": {
          "glyph": "灯",
          "name": "守寨小妖",
          "side": "left",
          "lines": [
            "我把灯藏起来，是怕大王看见村民家里还有亮光。",
            "村民每天把粮袋分我一半，我却不敢去敲门。",
            "你们若把守卫引开，我就带大家从后门出去。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "rescue",
        "title": "粮仓暗门",
        "desc": "清理寨门守卫后找到暗门开关，救出被困的村民并点亮粮仓灯。",
        "guards": [
          "狮",
          "象",
          "鹏"
        ],
        "targets": [
          "民"
        ],
        "targetNames": [
          "被困村民"
        ],
        "targetHpRatio": 0.28,
        "symbol": "寨",
        "finishMessage": "村民与小妖一起点亮了寨门灯",
        "talker": {
          "glyph": "粮",
          "name": "粮仓看守",
          "lines": [
            "我听到外面有人敲门，可守卫不让我开。",
            "粮食是大家一起种的，不能只给站在门里的人。",
            "那盏藏起来的灯在最里边，给我一点光，我就能看清锁眼。"
          ]
        },
        "id": "lion-ridge-lamps-main",
        "module": "ruins",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "lion-carved-gate"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "three-watch-lamps"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "three-watch-lamps"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "lion-carved-gate"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "芯",
        "name": "旧灯灯芯",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "glory",
        "glyph": "寨",
        "name": "狮驼路引",
        "amount": 1
      }
    ]
  },
  {
    "id": "fish-lantern-tide",
    "chapter": "第29章",
    "title": "鱼灯归潮",
    "region": "月湾渔市",
    "theme": "ocean",
    "sceneGlow": "rgba(91,195,204,.24)",
    "sceneAccent": "rgba(199,174,240,.18)",
    "description": "渔市的鱼灯一夜之间游出了港湾。孩子说灯里住着迷路的小鱼，老渔翁却担心它们会把涨潮的方向带错。",
    "objective": "穿过潮汐鱼市，打开水门，让迷路的灯鱼回到外海鱼群。",
    "victory": "鱼灯游回海面，整片湾口亮成一条路。渔市今年不卖灯鱼，只教孩子们认潮汐。",
    "route": [
      "wide",
      "fork",
      "basin",
      "gourd",
      "fork",
      "wide"
    ],
    "biomes": [
      "ocean",
      "ocean",
      "ocean",
      "moon",
      "ocean",
      "ocean"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "fish-lantern-tide-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "潮市卖鱼灯的孩子",
        "desc": "左岸孩子愿意带路，右侧水沟里有一枚会发光的鱼鳞。",
        "speaker": {
          "glyph": "鱼",
          "name": "小渔灯",
          "side": "left",
          "lines": [
            "灯鱼跟着鱼群走，只是忘了潮水向哪边退。",
            "爷爷说，海面亮起来时不能把船开出港。",
            "我把灯举高一点，它们就看得见家的方向。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "cage",
        "title": "潮门放鱼",
        "desc": "找到潮门机关，打开水闸后放出灯鱼；若鱼群仍害怕，可用鱼鳞信物慢慢引路。",
        "captive": "鱼",
        "capture": true,
        "symbol": "潮",
        "finishMessage": "灯鱼顺着潮线回到外海",
        "id": "fish-lantern-tide-main",
        "module": "gourd",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "fish-lantern-pole"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "tide-gate-stone"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "tide-gate-stone"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "fish-lantern-pole"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "鳞",
        "name": "引潮鱼鳞",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "prosperity",
        "glyph": "潮",
        "name": "渔市潮牌",
        "amount": 1
      }
    ]
  },
  {
    "id": "crane-marsh-return",
    "chapter": "第30章",
    "title": "候鸟归林",
    "region": "芦洲湿地",
    "theme": "beast",
    "sceneGlow": "rgba(148,201,148,.21)",
    "sceneAccent": "rgba(220,225,157,.17)",
    "description": "寒潮提前到来，受伤的白鹤落在芦洲。巡林人不敢靠近，怕惊散剩下的鸟群；小孩却听见鹤群在回应一声旧笛。",
    "objective": "安抚湿地鸟群，救治受伤白鹤，并带它们找到南迁的安全方向。",
    "victory": "天边排开一道人字雁阵。白鹤没有被关进笼子，而是在晨光里带着队伍绕开了风暴。",
    "route": [
      "wide",
      "fork",
      "grove",
      "basin",
      "fork",
      "wide"
    ],
    "biomes": [
      "swamp",
      "forest",
      "swamp",
      "mist",
      "forest",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "crane-marsh-return-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "湿地巡林人的芦笛",
        "desc": "左边巡林人愿意吹奏引路曲，右侧草窝里藏着没有受潮的止血草。",
        "speaker": {
          "glyph": "笛",
          "name": "巡林人小芦",
          "side": "left",
          "lines": [
            "吹得太响，它们会以为又有猎人来了。",
            "先听它们叫几声，再用最轻的音回答。",
            "南边的山口塌了，我们得带它们绕过风口。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "rescue",
        "title": "白鹤疗伤",
        "desc": "驱开惊扰鸟群的猎网匪徒，救治落单的白鹤；受惊的鸟群会自行选择是否跟随。",
        "guards": [
          "猎",
          "网"
        ],
        "targets": [
          "鹤",
          "雁"
        ],
        "targetNames": [
          "受伤白鹤",
          "迷路雁"
        ],
        "targetHpRatio": 0.35,
        "capture": true,
        "symbol": "鹤",
        "finishMessage": "白鹤康复，鸟群找到了迁徙方向",
        "id": "crane-marsh-return-main",
        "module": "basin",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "reed-crane-nest"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "migration-marker"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "migration-marker"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "reed-crane-nest"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "笛",
        "name": "芦苇短笛",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "glory",
        "glyph": "羽",
        "name": "湿地巡护牌",
        "amount": 1
      }
    ]
  },
  {
    "id": "camel-bell-caravan",
    "chapter": "第31章",
    "title": "驼铃护商",
    "region": "鸣沙绿洲",
    "theme": "desert",
    "sceneGlow": "rgba(238,180,105,.22)",
    "sceneAccent": "rgba(229,218,161,.17)",
    "description": "商队在绿洲边停了下来，驼铃却还在沙丘后响。丢失的不是宝箱，而是一名替大家带路的年迈向导。",
    "objective": "沿驼铃声穿越沙丘，击退劫路者，找回向导与整支商队。",
    "victory": "向导把水囊交给最渴的人，商队重新排成队伍。没有一只骆驼被落在沙海里。",
    "route": [
      "wide",
      "fork",
      "gourd",
      "basin",
      "fork",
      "wide"
    ],
    "biomes": [
      "desert",
      "desert",
      "desert",
      "ember",
      "desert",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "camel-bell-caravan-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "绿洲边的补水摊",
        "desc": "左边泉眼旁有旅商讲述沙暴路线，右侧棕榈根下留着一只备用水壶。",
        "speaker": {
          "glyph": "壶",
          "name": "绿洲旅商",
          "side": "left",
          "lines": [
            "沙丘会把脚印抹掉，但铃声能绕过风。",
            "水壶先递给向导，他记得每个人该往哪边走。",
            "商队里最慢的那头骆驼，反而最认得回绿洲的路。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "沙丘劫路者",
        "desc": "劫路者堵在绿洲与商队之间。击退他们，循驼铃找到失踪向导。",
        "chars": [
          "盗",
          "匪",
          "沙"
        ],
        "symbol": "铃",
        "talker": {
          "glyph": "驼",
          "name": "商队小掌柜",
          "lines": [
            "货物可以丢，带路的人不能丢。",
            "向导的驼铃缺了一颗铜珠，听起来会少一声。",
            "你听见那声空响了吗？他一定就在沙丘后面。"
          ]
        },
        "id": "camel-bell-caravan-main",
        "module": "basin",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "camel-bell-post"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "oasis-water-vase"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "oasis-water-vase"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "camel-bell-post"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "水",
        "name": "绿洲水囊",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "prosperity",
        "glyph": "铃",
        "name": "商队通行牌",
        "amount": 1
      }
    ]
  },
  {
    "id": "classic-beasts-map",
    "chapter": "第32章",
    "title": "山海异兽图",
    "region": "古卷万灵坡",
    "theme": "beast",
    "sceneGlow": "rgba(126,186,157,.21)",
    "sceneAccent": "rgba(196,167,222,.18)",
    "description": "一卷旧地图上的异兽从墨迹里走了出来，山民把它们当成灾兆。画师说它们只是在寻找卷轴被撕下的另一半。",
    "objective": "循着墨迹修复异兽图，帮助走失的灵兽回到山林或自愿加入队伍。",
    "victory": "最后一笔落下，异兽没有被封进图里，而是在纸边画出了一条通往山林的路。",
    "route": [
      "wide",
      "fork",
      "grove",
      "basin",
      "fork",
      "ruins",
      "wide"
    ],
    "biomes": [
      "forest",
      "mist",
      "forest",
      "cavern",
      "forest",
      "moon",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "classic-beasts-map-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "画师的落墨砚台",
        "desc": "左边画师能辨出兽爪墨迹，右侧石台上留着一块未干的灵墨。",
        "speaker": {
          "glyph": "墨",
          "name": "山海图画师",
          "side": "left",
          "lines": [
            "我没有把它们画出来，是纸上的墨自己长了脚。",
            "一只灵兽的名字写错了，它就找不到回山的路。",
            "你把它叫成什么并不重要，重要的是它愿意回应。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "cage",
        "title": "灵兽回图",
        "desc": "打开古卷石台的墨印机关，让迷路的灵兽自由离开；愿意同行的伙伴可以加入队伍。",
        "captive": "鹿",
        "capture": true,
        "symbol": "兽",
        "finishMessage": "灵兽重新认出了自己的山林",
        "id": "classic-beasts-map-main",
        "module": "basin",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "beast-scroll-stand"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "inkstone-paw"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "inkstone-paw"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "beast-scroll-stand"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "墨",
        "name": "灵兽墨锭",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "glory",
        "glyph": "图",
        "name": "山海异兽图",
        "amount": 1
      }
    ]
  },
  {
    "id": "dragonboat-race",
    "chapter": "第33章",
    "title": "端午龙舟",
    "region": "鼓声竞渡湾",
    "theme": "river-mist",
    "sceneGlow": "rgba(112,199,193,.23)",
    "sceneAccent": "rgba(233,177,116,.2)",
    "description": "龙舟赛前，鼓手不肯敲鼓：他的搭档还在对岸照看一位落水的孩子。船队都等着开赛，河岸却先安静了下来。",
    "objective": "沿河找到鼓手搭档和落水孩子，帮船队重新排好座次后鸣鼓出发。",
    "victory": "龙舟没有分出输赢。几支船队一起把人送上岸，又在终点为最慢的船敲响了鼓。",
    "route": [
      "wide",
      "fork",
      "basin",
      "wide",
      "fork",
      "wide"
    ],
    "biomes": [
      "ocean",
      "ocean",
      "ocean",
      "grass",
      "ocean",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": true,
    "events": {
      "1": {
        "id": "dragonboat-race-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "岸边包粽子的婆婆",
        "desc": "左侧能听到旧时的渡河故事，右侧箬叶篮里留着几只给孩子的粽子。",
        "speaker": {
          "glyph": "粽",
          "name": "河岸婆婆",
          "side": "left",
          "lines": [
            "鼓点不用催船，先数岸上还有几个人。",
            "每年我都包两份，一份给赢的人，一份给留下来帮忙的人。",
            "河水会记住谁划得最快，也会记住谁回头救了人。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "dialogue",
        "title": "龙舟出发前",
        "desc": "与鼓手和船队交谈，安排救援与竞渡的先后，再敲响开赛鼓。",
        "speaker": {
          "glyph": "鼓",
          "name": "龙舟鼓手阿舟",
          "side": "right",
          "lines": [
            "我听见对岸有人喊救命，不能装作只听见鼓声。",
            "船队说愿意一起去，但要有人看住岸边的老人孩子。",
            "先把人接回来，再决定谁先冲过终点。",
            "鼓敲响时，所有船都朝着同一个方向。"
          ]
        },
        "finishMessage": "船队约好先救援，再并肩出发",
        "symbol": "鼓",
        "id": "dragonboat-race-main",
        "module": "wide",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "dragonboat-drum"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "festival-ribbon-pole"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "festival-ribbon-pole"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "dragonboat-drum"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "粽",
        "name": "箬叶粽子",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "prosperity",
        "glyph": "鼓",
        "name": "竞渡鼓谱",
        "amount": 1
      }
    ]
  },
  {
    "id": "snow-mountain-fire",
    "chapter": "第34章",
    "title": "雪山送炭",
    "region": "风雪栈道",
    "theme": "survival",
    "sceneGlow": "rgba(193,221,237,.22)",
    "sceneAccent": "rgba(236,175,125,.16)",
    "description": "雪线上的驿站熄了火，守站人把最后的炭留给一队迷路的旅客。山神庙的铜铃还在响，说明有人困在背风坡。",
    "objective": "穿过风雪栈道，救起背风坡的旅客，带着火种抵达山顶驿站。",
    "victory": "驿站重新升起炊烟。旅客把干粮分给守站人，谁也没有先问这一路是谁救了谁。",
    "route": [
      "wide",
      "fork",
      "narrow",
      "obstacle",
      "fork",
      "wide"
    ],
    "biomes": [
      "snow",
      "snow",
      "mist",
      "snow",
      "cavern",
      "snow"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "snow-mountain-fire-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "山神庙的守铃人",
        "desc": "左侧守铃人知道背风坡的位置，右边石龛里有一枚防潮火石。",
        "speaker": {
          "glyph": "铃",
          "name": "雪庙守铃人",
          "side": "left",
          "lines": [
            "铃声每隔一刻响一次，断了就说明风把路埋住了。",
            "火石只够点一处火，先给手冻僵的人。",
            "有人刚从背风坡经过，拖着一条很长的行李痕。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "rescue",
        "title": "背风坡旅客",
        "desc": "击退雪路上的拦截者，找到冻伤的旅客并护送他们到驿站。",
        "guards": [
          "雪",
          "匪"
        ],
        "targets": [
          "旅",
          "童"
        ],
        "targetNames": [
          "冻伤行脚客",
          "迷路孩子"
        ],
        "targetHpRatio": 0.24,
        "symbol": "暖",
        "finishMessage": "旅客和火种平安抵达驿站",
        "id": "snow-mountain-fire-main",
        "module": "obstacle",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "snowbound-brazier"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "mountain-bell-post"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "mountain-bell-post"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "snowbound-brazier"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "火",
        "name": "防潮火石",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "glory",
        "glyph": "炭",
        "name": "驿站守望牌",
        "amount": 1
      }
    ]
  },
  {
    "id": "cape-lighthouse",
    "chapter": "第35章",
    "title": "海角灯塔",
    "region": "孤崖望潮",
    "theme": "ocean",
    "sceneGlow": "rgba(128,203,215,.22)",
    "sceneAccent": "rgba(253,211,138,.2)",
    "description": "海角灯塔连续三夜没有亮起，渔船以为港口已经废弃。守塔人没有失踪，只是把灯芯拆下来给一艘破船补了帆。",
    "objective": "沿崖路找到破船与守塔人，修好灯塔，让出海的渔船看见回港信号。",
    "victory": "灯塔亮起后，海面上的船一艘接一艘回应。守塔人把备用灯芯留给了村里，准备走下山看看。",
    "route": [
      "wide",
      "fork",
      "basin",
      "ruins",
      "fork",
      "wide"
    ],
    "biomes": [
      "ocean",
      "mist",
      "ocean",
      "cavern",
      "ocean",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "cape-lighthouse-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "礁石边的渔家少年",
        "desc": "左岸少年记得灯塔的旧号灯，右侧礁石旁藏着一枚备用灯芯。",
        "speaker": {
          "glyph": "灯",
          "name": "礁石少年阿潮",
          "side": "left",
          "lines": [
            "三短一长是回港，长长的一声是风浪要来了。",
            "爷爷说灯塔不是给船看的，是给船上的人看的。",
            "你帮守塔人把灯点亮，我就去敲响港口的钟。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "风暴礁石",
        "desc": "风暴把礁石上的路障推倒，海盗趁乱靠近。清出道路后与守塔人一起修复引航灯。",
        "chars": [
          "盗",
          "浪",
          "匪"
        ],
        "symbol": "灯",
        "talker": {
          "glyph": "帆",
          "name": "破船水手",
          "lines": [
            "守塔人把最后一截灯芯给了我们补帆。",
            "他说帆能救一条船，灯能救很多条船。",
            "我们把备用木板留在礁边，先让灯塔亮起来吧。"
          ]
        },
        "id": "cape-lighthouse-main",
        "module": "ruins",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "cliff-lighthouse-model"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "storm-sail-rock"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "storm-sail-rock"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "cliff-lighthouse-model"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "芯",
        "name": "海雾灯芯",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "prosperity",
        "glyph": "帆",
        "name": "归港航牌",
        "amount": 1
      }
    ]
  },
  {
    "id": "element-workshop",
    "chapter": "第36章",
    "title": "元素工坊",
    "region": "四象炼字室",
    "theme": "machine",
    "sceneGlow": "rgba(104,201,188,.22)",
    "sceneAccent": "rgba(228,171,96,.2)",
    "description": "工坊里的风、水、土、火四枚字印被机关吹散，炉火因此只剩微光。年轻学徒没有按下总闸，正等导师回来一起修复。",
    "objective": "在四象工坊找到散落字印，与学徒听完安全记要，按正确次序恢复机关。",
    "victory": "四枚字印重新围成圆环。炉火温和地亮起来，工坊决定把这次修复过程写成给新学徒的故事。",
    "route": [
      "wide",
      "fork",
      "ruins",
      "basin",
      "fork",
      "wide"
    ],
    "biomes": [
      "cavern",
      "moon",
      "cavern",
      "ember",
      "cavern",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "element-workshop-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "工坊学徒的值日簿",
        "desc": "左侧学徒记下了机关顺序，右侧试验台边放着一枚冷却石。",
        "speaker": {
          "glyph": "簿",
          "name": "工坊学徒小陶",
          "side": "left",
          "lines": [
            "导师说，先看清标记，再动手；不知道就先停下来。",
            "风字印落在梁上，水字印卡在排水槽，土字印压住了火门。",
            "我把总闸留在关闭状态，等大家都到齐再一起修。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "dialogue",
        "title": "四象字印复位",
        "desc": "听完导师留下的安全记要，逐个确认风、水、土、火字印的位置，再复位机关。",
        "speaker": {
          "glyph": "工",
          "name": "工坊导师",
          "side": "right",
          "lines": [
            "风字印回到高架，水字印归入槽中。",
            "土字印要放在底座，火字印最后才靠近炉门。",
            "任何一步看不清，就停下问同伴。",
            "工坊的第一条规矩：先保护人，再保护作品。"
          ]
        },
        "finishMessage": "四象字印安全归位",
        "symbol": "印",
        "id": "element-workshop-main",
        "module": "basin",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "four-element-seal"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "letter-forge-brazier"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "letter-forge-brazier"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "four-element-seal"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "石",
        "name": "冷却石",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "prosperity",
        "glyph": "印",
        "name": "工坊纪念印",
        "amount": 1
      }
    ]
  },
  {
    "id": "night-court-records",
    "chapter": "第37章",
    "title": "百官夜议",
    "region": "长安灯下档",
    "theme": "wall",
    "sceneGlow": "rgba(216,183,127,.2)",
    "sceneAccent": "rgba(137,191,182,.16)",
    "description": "夜议时少了一册百姓迁居名簿，几位官员互相怀疑有人藏起证据。抄书吏说，名簿最后出现的地方是城外的临时粥棚。",
    "objective": "走访夜议官员与粥棚居民，找回迁居名簿并让百姓亲自确认记录。",
    "victory": "名簿上的空白被一户户补全。官员把灯移到粥棚，不再隔着高墙讨论谁该被记住。",
    "route": [
      "wide",
      "fork",
      "ruins",
      "wide",
      "fork",
      "wide"
    ],
    "biomes": [
      "wall",
      "mist",
      "wall",
      "grass",
      "wall",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": true,
    "events": {
      "1": {
        "id": "night-court-records-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "城墙根的抄书吏",
        "desc": "左侧抄书吏保留着一张旧副本，右侧粥棚的米桶下压着迁居字条。",
        "speaker": {
          "glyph": "册",
          "name": "抄书吏小简",
          "side": "left",
          "lines": [
            "名簿不是官员的，是每个搬家的人自己的。",
            "有人害怕被追问，就把名字写成了一个圆点。",
            "把原件找回来以后，先让他们自己读一遍。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "dialogue",
        "title": "粥棚里的迁居名册",
        "desc": "与官员和百姓逐句对照名册；只在当事人确认后，才补回他们的名字。",
        "speaker": {
          "glyph": "档",
          "name": "夜议主簿",
          "side": "right",
          "lines": [
            "第一户要迁到河西，门口有一棵歪柳。",
            "第二户不愿留下姓名，只请我们记下孩子读书的地方。",
            "最后一页空着，不要替任何人写。",
            "等他们自己说出名字，我们再把灯点亮。"
          ]
        },
        "finishMessage": "百姓确认了迁居名册上的记录",
        "symbol": "册",
        "id": "night-court-records-main",
        "module": "wide",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "court-record-tablet"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "night-court-lantern"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "night-court-lantern"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "court-record-tablet"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "纸",
        "name": "迁居字条",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "glory",
        "glyph": "档",
        "name": "夜议抄档",
        "amount": 1
      }
    ]
  },
  {
    "id": "seal-of-the-realm",
    "chapter": "第38章",
    "title": "王侯将相印",
    "region": "四方印台",
    "theme": "machine",
    "sceneGlow": "rgba(222,193,124,.22)",
    "sceneAccent": "rgba(147,179,205,.17)",
    "description": "一枚旧印被送到四方关口，几位守将都说自己曾奉命保管。印底刻着的不是封号，而是各地修桥、开仓的日期。",
    "objective": "寻访四方守将，核对旧印上的民生记录，击退趁乱夺印的盗兵后归还印台。",
    "victory": "旧印被放回公用印台，供各地轮流借用。守将们在新契约上留下名字，承诺先办好百姓的事。",
    "route": [
      "wide",
      "fork",
      "narrow",
      "ruins",
      "fork",
      "gate",
      "wide"
    ],
    "biomes": [
      "wall",
      "grass",
      "cavern",
      "wall",
      "grass",
      "wall",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "seal-of-the-realm-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "印台旁的刻石人",
        "desc": "左侧刻石人记得四方旧约，右侧石盘下藏着被撕开的契书。",
        "speaker": {
          "glyph": "契",
          "name": "印台刻石人",
          "side": "left",
          "lines": [
            "这不是谁家的私印，最早是四座城轮流用的。",
            "北边用它开过粮仓，南边用它修过桥。",
            "若只记得拿印的人，就会忘了印替谁办过事。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "夺印盗兵",
        "desc": "盗兵趁守将争执时闯入印台。击退他们，按石刻上的日期把旧印归还四方公用。",
        "chars": [
          "盗",
          "兵",
          "将"
        ],
        "symbol": "印",
        "talker": {
          "glyph": "守",
          "name": "四方守将",
          "lines": [
            "我奉命守印，却不知道印曾经救过哪些人。",
            "石刻上的日期都对得上，说明四位前任守将没有撒谎。",
            "先把盗兵挡住，再一起把印放回正中。"
          ]
        },
        "id": "seal-of-the-realm-main",
        "module": "ruins",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "four-rulers-seal"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "realm-map-pillar"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "realm-map-pillar"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "four-rulers-seal"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "约",
        "name": "四方旧约",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "glory",
        "glyph": "印",
        "name": "公用印契",
        "amount": 1
      }
    ]
  },
  {
    "id": "canal-grain-fleet",
    "chapter": "第39章",
    "title": "运河粮船",
    "region": "南北漕渠",
    "theme": "river-mist",
    "sceneGlow": "rgba(127,194,205,.2)",
    "sceneAccent": "rgba(228,184,125,.18)",
    "description": "运河粮船在弯道搁浅，岸边的村民以为官船要把粮全部运走。船头押粮人却把账册摊开，请大家先核对沿途各村的份额。",
    "objective": "沿运河查清粮船账目，击退趁乱劫粮的匪徒，让粮食按约送到各村。",
    "victory": "粮船重新起航，第一袋粮留给了最早来帮忙推船的村民。账册上多了一列：共同守船的人。",
    "route": [
      "wide",
      "fork",
      "basin",
      "gourd",
      "fork",
      "wide"
    ],
    "biomes": [
      "ocean",
      "grass",
      "swamp",
      "ocean",
      "grass",
      "wall"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "canal-grain-fleet-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "弯道边的摆渡叔",
        "desc": "左侧摆渡人知道哪处水浅，右侧木桩上挂着村民的分粮清单。",
        "speaker": {
          "glyph": "粮",
          "name": "运河摆渡人",
          "side": "left",
          "lines": [
            "每个村的份额都写在木牌上，没人该靠抢来拿粮。",
            "船底撞上石头时，附近村民先下水帮忙。",
            "你去船头看看账册，我来把缆绳重新系好。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "clear",
        "title": "弯道劫粮匪",
        "desc": "一伙匪徒趁粮船搁浅抢夺粮袋。击退匪徒后，与押粮人和村民共同核对分粮清单。",
        "chars": [
          "匪",
          "劫",
          "粮"
        ],
        "symbol": "粮",
        "talker": {
          "glyph": "账",
          "name": "押粮小吏",
          "lines": [
            "账册上每个名字都对应一村的口粮。",
            "若账目不清，村民会以为我们想把粮藏起来。",
            "把册子摊开吧，让每个人都能看见自己的那一份。"
          ]
        },
        "id": "canal-grain-fleet-main",
        "module": "gourd",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "canal-grain-boat"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "grain-ledger-stone"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "grain-ledger-stone"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "canal-grain-boat"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "粮",
        "name": "漕船干粮",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "prosperity",
        "glyph": "账",
        "name": "漕运凭牌",
        "amount": 1
      }
    ]
  },
  {
    "id": "kiln-village-medicine",
    "chapter": "第40章",
    "title": "窑村送药",
    "region": "青瓦窑巷",
    "theme": "herbal",
    "sceneGlow": "rgba(163,198,157,.2)",
    "sceneAccent": "rgba(216,149,128,.17)",
    "description": "窑火停了，村里几名烧伤工人还没等到药。采药人背着药箱被倒塌的窑门挡住，工头和学徒争论该先救谁。",
    "objective": "清出窑门通路，救助负伤窑工与采药人，让村里重新点起安全的药炉。",
    "victory": "药炉重新点亮，窑工把第一批新瓦送去修补村口的诊棚。争论停了下来，轮值表上写满了愿意帮忙的名字。",
    "route": [
      "wide",
      "fork",
      "grove",
      "obstacle",
      "fork",
      "ruins",
      "wide"
    ],
    "biomes": [
      "wall",
      "forest",
      "ember",
      "cavern",
      "forest",
      "wall",
      "grass"
    ],
    "checkpoints": [
      1,
      2,
      4
    ],
    "checkpointName": "行旅",
    "peaceful": false,
    "events": {
      "1": {
        "id": "kiln-village-medicine-branch",
        "kind": "dialogue",
        "module": "fork",
        "title": "窑门边的学徒",
        "desc": "左边学徒找到窑门的安全支点，右边草药架上放着分好的药包。",
        "speaker": {
          "glyph": "瓦",
          "name": "窑村学徒小青",
          "side": "left",
          "lines": [
            "我师父说先救离火最近的人，可里头还有采药人。",
            "我们争了半天，谁也没去搬第一块砖。",
            "支点在右下角，三个人一起抬就能把门顶起来。"
          ]
        },
        "finishMessage": "听完岔路边的一段故事",
        "symbol": "闻"
      },
      "3": {
        "kind": "rescue",
        "title": "塌窑救人",
        "desc": "击退趁乱靠近的匪徒，协力打开窑门，救下受伤窑工和负伤采药人。",
        "guards": [
          "匪",
          "徒"
        ],
        "targets": [
          "窑",
          "药"
        ],
        "targetNames": [
          "受伤窑工",
          "负伤采药人"
        ],
        "targetHpRatio": 0.25,
        "symbol": "药",
        "finishMessage": "窑工和采药人一起送回了药箱",
        "id": "kiln-village-medicine-main",
        "module": "obstacle",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "kiln-medicine-stove"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "blue-tile-stack"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "blue-tile-stack"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "kiln-medicine-stove"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "glyph": "药",
        "name": "草药药包",
        "amount": 5
      },
      {
        "module": 4,
        "side": "left",
        "kind": "prosperity",
        "glyph": "瓦",
        "name": "青瓦工牌",
        "amount": 1
      }
    ]
  },
  {
    "id": "snow-mirror-and-seven",
    "chapter": "第41章",
    "title": "白雪与七个小矮人",
    "region": "镜林木屋",
    "theme": "snow",
    "sceneGlow": "rgba(174,211,229,.24)",
    "sceneAccent": "rgba(255,223,159,.2)",
    "description": "雪字在寒林中迷路，被七个以矿、灯、斧、锄、石、炉、泉为名的字兵带回木屋。魔镜映出王后心里的孤独，一篮苹果让误会越滚越大。",
    "objective": "走访木屋与镜台，听完雪字和七个小矮人的故事，再把魔镜送回王后手中。",
    "victory": "雪字和七个小矮人把镜子放回宫门。王后终于听见别人叫她的名字，木屋里也添了一张留给客人的椅子。",
    "route": [
      "wide",
      "grove",
      "fork",
      "narrow",
      "ruins",
      "grove",
      "wide"
    ],
    "biomes": [
      "snow",
      "forest",
      "snow",
      "cavern",
      "snow",
      "forest",
      "snow"
    ],
    "checkpoints": [
      1,
      3,
      5
    ],
    "checkpointName": "雪林路标",
    "peaceful": true,
    "events": {
      "1": {
        "id": "snow-mirror-and-seven-branch",
        "kind": "dialogue",
        "module": "grove",
        "title": "木屋里的七个小矮人",
        "desc": "七个字兵轮流守着木屋：矿看路、灯照窗、斧劈柴、锄种菜、石修墙、炉煮汤、泉存水。",
        "speaker": {
          "glyph": "矿",
          "name": "矿工小七",
          "side": "left",
          "lines": [
            "我们不是王宫的护卫，只是林子里的邻居。",
            "雪字进门时没有问我们住在哪座山。",
            "她把每个人的名字都记下了，所以我们也愿意记住她。",
            "窗边留了一盏灯；谁晚归，灯就为谁亮着。"
          ]
        },
        "finishMessage": "木屋的七盏小灯一起亮起",
        "symbol": "灯"
      },
      "3": {
        "kind": "dialogue",
        "title": "魔镜前的苹果",
        "desc": "王后戴上卖果人的兜帽，把一篮苹果放在镜台前。听雪字和魔镜把误会说清，再决定如何归还镜子。",
        "speaker": {
          "glyph": "雪",
          "name": "雪字",
          "side": "right",
          "lines": [
            "我吃下苹果后，听见七盏灯一盏接一盏地叫我的名字。",
            "矿和炉把我带到月泉边；泉没有魔法，只是凉得让我醒来。",
            "魔镜告诉王后，大家说雪字善良，并不是说王后不重要。",
            "王后低下头，说她已经很久没有听见别人叫自己的名字。",
            "我们把镜子送回宫里，也请王后来木屋喝一碗热汤。"
          ]
        },
        "finishMessage": "雪字、七个小矮人与王后约好再见",
        "symbol": "雪",
        "id": "snow-mirror-and-seven-main",
        "module": "narrow",
        "levelObjective": true
      }
    },
    "decorations": {
      "1": [
        {
          "side": "left",
          "row": 4,
          "kind": "dwarfs-lantern-hut"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "moon-apple-basket"
        }
      ],
      "3": [
        {
          "side": "left",
          "row": 4,
          "kind": "snow-magic-mirror"
        },
        {
          "side": "right",
          "row": 4,
          "kind": "dwarfs-lantern-hut"
        }
      ],
      "5": [
        {
          "side": "left",
          "row": 4,
          "kind": "moon-apple-basket"
        },
        {
          "side": "right",
          "row": 5,
          "kind": "snow-magic-mirror"
        }
      ]
    },
    "items": [
      {
        "module": 1,
        "side": "right",
        "kind": "energy",
        "glyph": "蘑",
        "name": "雪林蘑菇汤",
        "amount": 4
      },
      {
        "module": 4,
        "side": "left",
        "kind": "prosperity",
        "glyph": "镜",
        "name": "归还魔镜的谢礼",
        "amount": 1
      }
    ]
  }
];

export const STORIES = [
  {
    "id": "block-tiger",
    "kind": "clear",
    "module": "narrow",
    "title": "拦路虎",
    "desc": "单字窄道上，“拦”“路”“虎”三个字兵排成一线。",
    "chars": [
      "拦",
      "路",
      "虎"
    ],
    "symbol": "拦"
  },
  {
    "id": "block-old-tiger",
    "kind": "clear",
    "module": "wide",
    "title": "老虎下山",
    "desc": "“老”“虎”两个敌字挡住宽路前方。",
    "chars": [
      "老",
      "虎"
    ],
    "symbol": "虎"
  },
  {
    "id": "block-kings",
    "kind": "clear",
    "module": "wide",
    "title": "国王巡行",
    "desc": "“国”“王”两名敌兵以同一节奏移动，靠近后会一起出手。",
    "chars": [
      "国",
      "王"
    ],
    "symbol": "王",
    "lockAction": "together"
  },
  {
    "id": "block-sword",
    "kind": "clear",
    "module": "wide",
    "title": "刀剑封道",
    "desc": "“刀”“剑”两个敌字守在宽路前方。",
    "chars": [
      "刀",
      "剑"
    ],
    "symbol": "剑"
  },
  {
    "id": "block-wolves",
    "kind": "clear",
    "module": "narrow",
    "title": "狼群压道",
    "desc": "三名“狼”字兵沿单字窄道排开。",
    "chars": [
      "狼",
      "狼",
      "狼"
    ],
    "symbol": "狼"
  },
  {
    "id": "block-gourd",
    "kind": "clear",
    "module": "gourd",
    "title": "葫芦口伏击队",
    "desc": "“伏击队”三名敌字兵守住葫芦口最窄处。",
    "chars": [
      "伏",
      "击",
      "队"
    ],
    "symbol": "伏"
  },
  {
    "id": "block-stone",
    "kind": "clear",
    "module": "obstacle",
    "title": "石阵守军",
    "desc": "敌兵守在障碍绕行路段。",
    "chars": [
      "石",
      "兵"
    ],
    "symbol": "石"
  },
  {
    "id": "block-loop",
    "kind": "clear",
    "module": "circle",
    "title": "弓弩兵伏击",
    "desc": "“弓”“弩”“兵”三名敌字在环形小路上埋伏。",
    "chars": [
      "弓",
      "弩",
      "兵"
    ],
    "symbol": "弓"
  },
  {
    "id": "block-four",
    "kind": "clear",
    "module": "narrow",
    "title": "草木皆兵",
    "desc": "单字窄道上，“草”“木”“皆”“兵”四个字兵依次堵路。",
    "chars": [
      "草",
      "木",
      "皆",
      "兵"
    ],
    "symbol": "草"
  },
  {
    "id": "block-front",
    "kind": "clear",
    "module": "zigzag",
    "title": "弯道封锁",
    "desc": "S形弯道上，“封”“锁”两字兵挡住前路。",
    "chars": [
      "封",
      "锁"
    ],
    "symbol": "封"
  },
  {
    "id": "block-chase",
    "kind": "clear",
    "module": "narrow",
    "title": "后方追兵",
    "desc": "两个字兵从队伍后方追来，回身清除后继续前进。",
    "chars": [
      "追",
      "兵"
    ],
    "behind": true,
    "symbol": "追"
  },
  {
    "id": "rescue-beauty",
    "kind": "rescue",
    "module": "gourd",
    "title": "美人被围",
    "desc": "“美”“人”被两名敌兵拦住，清出空隙后靠近救援。",
    "targets": [
      "美",
      "人"
    ],
    "guards": [
      "狼",
      "兵"
    ],
    "symbol": "美"
  },
  {
    "id": "rescue-land",
    "kind": "rescue",
    "module": "wide",
    "title": "山河被困",
    "desc": "“山”“河”在宽路旁等待救援，敌兵守在前方。",
    "targets": [
      "山",
      "河"
    ],
    "guards": [
      "追",
      "兵"
    ],
    "symbol": "山"
  },
  {
    "id": "rescue-siblings",
    "kind": "rescue",
    "module": "circle",
    "title": "兄弟求援",
    "desc": "“兄”“弟”在环形小路旁等待救援。",
    "targets": [
      "兄",
      "弟"
    ],
    "guards": [
      "狼",
      "兵"
    ],
    "symbol": "兄"
  },
  {
    "id": "rescue-flora",
    "kind": "rescue",
    "module": "obstacle",
    "title": "花草困路",
    "desc": "“花”“草”在障碍绕行路段等待救援。",
    "targets": [
      "花",
      "草"
    ],
    "guards": [
      "石",
      "兵"
    ],
    "symbol": "花"
  },
  {
    "id": "rescue-veteran",
    "kind": "rescue",
    "module": "narrow",
    "title": "老兵守桥",
    "desc": "“老”“兵”守在窄路尽头，敌人已经逼近。",
    "targets": [
      "老",
      "兵"
    ],
    "guards": [
      "追",
      "追"
    ],
    "symbol": "老",
    "talker": {
      "glyph": "桥",
      "name": "守桥人",
      "lines": [
        "这座桥是村里人一块木板一块木板搭起来的。",
        "我年轻时只想着守住它，后来才明白，桥是给人走的。",
        "敌我都从桥上经过，留下的脚印没有哪一种更轻。",
        "若你救下他们，就让他们先把桥修好吧。"
      ]
    }
  },
  {
    "id": "rescue-wounded-scout",
    "kind": "rescue",
    "module": "ruins",
    "title": "断戟旁的伤兵",
    "desc": "破损的祭坛旁躺着一名负伤斥候，断戟上还沾着敌军的旗布。击退追兵后，救他加入护卫队。",
    "targets": [
      "斥"
    ],
    "targetNames": [
      "负伤斥候"
    ],
    "targetHpRatio": 0.22,
    "guards": [
      "匪",
      "追"
    ],
    "finishMessage": "斥候带回关口密道的情报",
    "symbol": "伤",
    "talker": {
      "glyph": "药",
      "name": "采药人",
      "lines": [
        "他不是第一个倒在这条路上的人。",
        "我替两边的伤者包扎，从不问他们先前站在哪一面。",
        "那截断戟原本插在村口，孩子们把它当成路标。",
        "他醒来后想回村里看看药圃还在不在。"
      ]
    }
  },
  {
    "id": "rescue-wounded-soldier",
    "kind": "rescue",
    "module": "obstacle",
    "title": "石阵里的伤兵",
    "desc": "伤兵“兵”被压在碎石旁，仍紧握着护队旗。清开石阵伏兵，靠近后即可救下。",
    "targets": [
      "兵"
    ],
    "targetNames": [
      "负伤字兵"
    ],
    "targetHpRatio": 0.28,
    "guards": [
      "石",
      "伏"
    ],
    "finishMessage": "伤兵重新握紧护队旗",
    "symbol": "兵",
    "talker": {
      "glyph": "石",
      "name": "刻碑匠",
      "lines": [
        "这些石头原来不是城墙，是书院的地基。",
        "孩子们在这里学写自己的名字，也学写邻人的名字。",
        "战火过后，墙塌了，刻痕倒还留着。",
        "那名伤兵一直护着旗，也护着一块刻有同伴名字的石头。"
      ]
    }
  },
  {
    "id": "dialogue-altar-keeper",
    "kind": "dialogue",
    "module": "ruins",
    "title": "祭坛守名人",
    "desc": "残破祭坛前没有敌兵。守坛人愿意说说那些被遗忘的名字。",
    "speaker": {
      "glyph": "守",
      "name": "守坛人",
      "lines": [
        "别碰火盆，火里记着名字。",
        "这座祭坛不祭神，只替走失的字留一盏灯。",
        "每次有人忘记自己的名字，灯就暗一分。",
        "有人把它当成庇护所，有人把它当成归家的灯。",
        "我守了很久，久到已经想不起自己的字。",
        "可昨夜我梦见有人喊我“安”。",
        "你若还记得同伴的名字，就替我念一遍吧。"
      ]
    },
    "finishMessage": "守坛人把失名录交给了你",
    "reward": 1,
    "symbol": "名"
  },
  {
    "id": "dialogue-grove-storyteller",
    "kind": "dialogue",
    "module": "grove",
    "title": "林间说书人",
    "desc": "林间歇脚处遇见一名说书人。他讲的不是战事，而是字兵们还没上路的日子。",
    "speaker": {
      "glyph": "说",
      "name": "林间说书人",
      "lines": [
        "今天不讲谁赢了仗。",
        "从前，“木”在山脚种下一颗种子，“春”每天替它挡风。",
        "后来“鸟”把第一片叶子衔去送给远方的“家”。",
        "这一年没有谁赢得战功，却有人第一次有了屋檐。",
        "几个字没有并肩作战，却一起留下了一片林子。",
        "第二年，林边开了小小的学堂。",
        "故事讲完了。要是你愿意，也可以坐一会儿再走。"
      ]
    },
    "finishMessage": "听完一段不属于战场的往事",
    "symbol": "说"
  },
  {
    "id": "rescue-messenger",
    "kind": "rescue",
    "module": "wide",
    "title": "信使被围",
    "desc": "“信”被两名敌兵拦在宽路前方。",
    "targets": [
      "信"
    ],
    "guards": [
      "狼",
      "兵"
    ],
    "symbol": "信"
  },
  {
    "id": "cage-switch",
    "kind": "cage",
    "module": "basin",
    "title": "石林机关笼",
    "desc": "“勇”被困在笼中。走到笼旁的开关格，打开笼子并选择队伍位置。",
    "captive": "勇",
    "symbol": "笼"
  },
  {
    "id": "rescue-stone",
    "kind": "rescue",
    "module": "obstacle",
    "title": "石阵困字",
    "desc": "一名字兵在石阵绕行路段旁等待救援。",
    "targets": [
      "木"
    ],
    "guards": [
      "石",
      "兵"
    ],
    "symbol": "石"
  },
  {
    "id": "rescue-loop",
    "kind": "rescue",
    "module": "circle",
    "title": "小圈救援",
    "desc": "一名字兵在环形小路旁等待救援。",
    "targets": [
      "花"
    ],
    "guards": [
      "追",
      "兵"
    ],
    "symbol": "救"
  },
  {
    "id": "rescue-gourd",
    "kind": "rescue",
    "module": "gourd",
    "title": "葫芦口救字",
    "desc": "一个字兵在葫芦口另一侧等候。",
    "targets": [
      "水"
    ],
    "guards": [
      "虎",
      "兵"
    ],
    "symbol": "救"
  },
  {
    "id": "energy-road",
    "kind": "energy",
    "module": "wide",
    "title": "路边散能",
    "desc": "几缕能量落在前方路格上。",
    "amount": 2,
    "symbol": "能"
  },
  {
    "id": "energy-narrow",
    "kind": "energy",
    "module": "narrow",
    "title": "窄道补给",
    "desc": "窄道沿途留有能量。",
    "amount": 2,
    "symbol": "能"
  },
  {
    "id": "energy-loop",
    "kind": "energy",
    "module": "circle",
    "title": "小圈藏能",
    "desc": "环形小路内闪着能量微光。",
    "amount": 3,
    "symbol": "圈"
  },
  {
    "id": "energy-stone",
    "kind": "energy",
    "module": "obstacle",
    "title": "石阵余能",
    "desc": "能量藏在障碍旁的可达格上。",
    "amount": 2,
    "symbol": "石"
  },
  {
    "id": "energy-camp",
    "kind": "energy",
    "module": "wide",
    "title": "旧路余能",
    "desc": "宽路旁还留着能量。",
    "amount": 2,
    "symbol": "营"
  },
  {
    "id": "energy-supply",
    "kind": "energy",
    "module": "wide",
    "title": "路边补给",
    "desc": "宽路上还保存着一份补给。",
    "amount": 3,
    "symbol": "补"
  },
  {
    "id": "energy-fork",
    "kind": "energy",
    "module": "circle",
    "layout": "sides",
    "title": "岔路能量",
    "desc": "环形小路两侧各有一份能量。",
    "amount": 2,
    "symbol": "路"
  },
  {
    "id": "energy-gourd",
    "kind": "energy",
    "module": "gourd",
    "title": "葫芦口余能",
    "desc": "葫芦口宽区的路边有能量闪动。",
    "amount": 2,
    "symbol": "能"
  },
  {
    "id": "energy-chase",
    "kind": "energy",
    "module": "narrow",
    "title": "追击路上的能量",
    "desc": "追击路上有能量闪动。",
    "amount": 2,
    "symbol": "追"
  },
  {
    "id": "energy-party",
    "kind": "energy",
    "module": "wide",
    "title": "前路补给",
    "desc": "前方宽路上发现一份补给。",
    "amount": 3,
    "symbol": "补"
  }
];

export const ORIGINAL_POOLS = {
  "glory": {
    "name": "荣耀·常备池",
    "category": "glory",
    "kicker": "行伍常备",
    "emblem": "荣",
    "description": "从基础字兵阵容中招募，适合逐步扩充护卫队。",
    "cost": {
      "glory": 1
    },
    "rates": [
      64,
      26,
      8,
      2
    ],
    "source": "roster",
    "accent": "#e8c66e"
  },
  "scenery": {
    "name": "草木池",
    "category": "glory",
    "kicker": "草木生灵",
    "emblem": "木",
    "description": "花木、谷物、药草与林间植物，按常规荣耀品质概率招募。",
    "cost": {
      "glory": 1
    },
    "glyphs": [
      "花",
      "草",
      "木",
      "林",
      "松",
      "竹",
      "梅",
      "兰",
      "菊",
      "荷",
      "莲",
      "柳",
      "枫",
      "柏",
      "桐",
      "杉",
      "桂",
      "樟",
      "榕",
      "槐",
      "榆",
      "桑",
      "梧",
      "棠",
      "桃",
      "杏",
      "梨",
      "李",
      "柿",
      "柚",
      "橘",
      "橙",
      "梅",
      "葡",
      "萄",
      "藤",
      "苔",
      "芦",
      "苇",
      "蒲",
      "菖",
      "蒲",
      "薇",
      "芹",
      "葱",
      "蒜",
      "姜",
      "茶",
      "稻",
      "麦",
      "禾",
      "苗",
      "穗",
      "黍",
      "粟",
      "麻",
      "棉",
      "桑",
      "竹",
      "蕨",
      "藓",
      "藻",
      "菇",
      "菌",
      "苹",
      "蕉",
      "椰",
      "榴",
      "枣",
      "棕",
      "荫"
    ],
    "rates": [
      64,
      26,
      8,
      2
    ],
    "accent": "#85c879"
  },
  "animals": {
    "name": "动物池",
    "category": "glory",
    "kicker": "百兽同行",
    "emblem": "兽",
    "description": "山林走兽与飞禽字兵，组成常规百兽行伍。",
    "cost": {
      "glory": 1
    },
    "glyphs": [
      "虎",
      "豹",
      "狼",
      "熊",
      "狮",
      "鹿",
      "马",
      "牛",
      "羊",
      "象",
      "猴",
      "猿",
      "狐",
      "兔",
      "鼠",
      "猫",
      "犬",
      "猪",
      "骆",
      "驼",
      "驴",
      "獐",
      "麋",
      "麂",
      "貂",
      "鼬",
      "獭",
      "獾",
      "狸",
      "猩",
      "猕",
      "猞",
      "猁",
      "犀",
      "獏",
      "獭",
      "獒",
      "骡",
      "羚",
      "獭",
      "貘",
      "猬",
      "蝠",
      "蛇",
      "龙",
      "鸟",
      "鹰",
      "雕",
      "鹤",
      "鹊",
      "鸦",
      "燕",
      "雁",
      "鸥",
      "鸽",
      "鸡",
      "鸭",
      "鹅",
      "雀",
      "鸢",
      "鹃",
      "鹭",
      "鸳",
      "鸯",
      "鹦",
      "鹉",
      "鸵",
      "鸮",
      "鲲"
    ],
    "rates": [
      64,
      26,
      8,
      2
    ],
    "accent": "#d2a76a"
  },
  "fish": {
    "name": "鱼类池",
    "category": "glory",
    "kicker": "江海万鳞",
    "emblem": "鱼",
    "description": "江河湖海中的鱼类与水族主题字兵。",
    "cost": {
      "glory": 1
    },
    "glyphs": [
      "鱼",
      "鲤",
      "鲫",
      "鲈",
      "鲑",
      "鲟",
      "鲨",
      "鲸",
      "鲛",
      "鲲",
      "鲧",
      "鳗",
      "鲇",
      "鲶",
      "鲳",
      "鲆",
      "鳕",
      "鳐",
      "鱿",
      "鳝",
      "鲢",
      "鳙",
      "鲷",
      "鲮",
      "鲭",
      "鲱",
      "鲂",
      "鲐",
      "鲅",
      "鲋",
      "鳜",
      "鳊",
      "鲣",
      "鲽",
      "鲻",
      "鳅",
      "鲴",
      "鲥",
      "鲎",
      "鳄",
      "龟",
      "虾",
      "蟹",
      "蚌",
      "蚝",
      "蛤",
      "蚶",
      "螺",
      "螃",
      "鳍",
      "鳞",
      "鳃",
      "沫",
      "潮",
      "涡"
    ],
    "rates": [
      64,
      26,
      8,
      2
    ],
    "accent": "#63b9d4"
  },
  "roles": {
    "name": "职务池",
    "category": "glory",
    "kicker": "百业群像",
    "emblem": "职",
    "description": "军职、官职与各行各业的常规字兵。",
    "cost": {
      "glory": 1
    },
    "glyphs": [
      "士",
      "卒",
      "兵",
      "将",
      "帅",
      "军",
      "师",
      "尉",
      "官",
      "吏",
      "令",
      "相",
      "卿",
      "侯",
      "伯",
      "子",
      "男",
      "公",
      "王",
      "帝",
      "君",
      "臣",
      "民",
      "医",
      "农",
      "工",
      "商",
      "渔",
      "樵",
      "猎",
      "捕",
      "巡",
      "守",
      "卫",
      "使",
      "丞",
      "司",
      "祭",
      "厨",
      "匠",
      "僧",
      "道",
      "侠",
      "客",
      "卒",
      "卒",
      "吏",
      "役",
      "卒",
      "斥",
      "候",
      "探",
      "驿",
      "卒",
      "农",
      "牧"
    ],
    "rates": [
      64,
      26,
      8,
      2
    ],
    "accent": "#d2b875"
  },
  "insects": {
    "name": "虫类池",
    "category": "glory",
    "kicker": "百虫夜语",
    "emblem": "虫",
    "description": "蝶蜂、鸣蝉、甲虫与林间小生灵。",
    "cost": {
      "glory": 1
    },
    "glyphs": [
      "虫",
      "蝶",
      "蛾",
      "蜂",
      "蚁",
      "蚕",
      "蛹",
      "蛐",
      "蟋",
      "蟀",
      "蝉",
      "螳",
      "螂",
      "蜻",
      "蜓",
      "蝴",
      "蛛",
      "蜘",
      "蝎",
      "蜈",
      "蚣",
      "蚊",
      "蝇",
      "蚤",
      "虱",
      "螟",
      "蛾",
      "蛉",
      "蠓",
      "蝼",
      "蛄",
      "蛙",
      "蠕",
      "螺",
      "蜗",
      "蚯",
      "蚓",
      "蝗",
      "蠹",
      "螫",
      "蠊",
      "蠕",
      "蜥",
      "蜕",
      "茧",
      "翅",
      "须",
      "足",
      "壳",
      "鸣"
    ],
    "rates": [
      64,
      26,
      8,
      2
    ],
    "accent": "#9ab96c"
  },
  "chemistry": {
    "name": "化学池",
    "category": "glory",
    "kicker": "元素字典",
    "emblem": "素",
    "description": "元素名称中的汉字组成主题字兵，品质遵循常规荣耀池。",
    "cost": {
      "glory": 1
    },
    "glyphs": [
      "氢",
      "氦",
      "锂",
      "铍",
      "硼",
      "碳",
      "氮",
      "氧",
      "氟",
      "氖",
      "钠",
      "镁",
      "铝",
      "硅",
      "磷",
      "硫",
      "氯",
      "氩",
      "钾",
      "钙",
      "钛",
      "铬",
      "锰",
      "铁",
      "钴",
      "镍",
      "铜",
      "锌",
      "镓",
      "锗",
      "砷",
      "硒",
      "溴",
      "氪",
      "铷",
      "锶",
      "银",
      "锡",
      "碘",
      "氙",
      "铯",
      "钡",
      "钨",
      "铂",
      "金",
      "汞",
      "铅",
      "氡",
      "镭",
      "铀",
      "钍",
      "钼",
      "钒",
      "铌",
      "钯",
      "镉",
      "铟",
      "锑",
      "碲",
      "铱",
      "锇",
      "铬",
      "钪",
      "钇"
    ],
    "rates": [
      64,
      26,
      8,
      2
    ],
    "accent": "#74bad0"
  },
  "lords": {
    "name": "王侯将相池",
    "category": "glory",
    "kicker": "庙堂风云",
    "emblem": "王",
    "description": "王侯、将相与朝堂职衔主题字兵。",
    "cost": {
      "glory": 1
    },
    "glyphs": [
      "王",
      "侯",
      "将",
      "相",
      "帝",
      "皇",
      "君",
      "后",
      "妃",
      "公",
      "卿",
      "伯",
      "子",
      "男",
      "主",
      "爵",
      "封",
      "藩",
      "王",
      "储",
      "太",
      "子",
      "宗",
      "室",
      "胄",
      "鼎",
      "冠",
      "纶",
      "玺",
      "印",
      "朝",
      "廷",
      "殿",
      "阙",
      "府",
      "相",
      "丞",
      "太",
      "傅",
      "师",
      "尉",
      "将",
      "帅",
      "策",
      "谋",
      "功",
      "勋",
      "爵",
      "镇",
      "国",
      "安",
      "邦",
      "侯",
      "王",
      "臣",
      "君",
      "帝",
      "王"
    ],
    "rates": [
      64,
      26,
      8,
      2
    ],
    "accent": "#df9f66"
  },
  "weapons": {
    "name": "兵器池",
    "category": "glory",
    "kicker": "百炼兵锋",
    "emblem": "戟",
    "description": "刀剑甲胄、弓弩旗鼓与军阵器械。",
    "cost": {
      "glory": 1
    },
    "glyphs": [
      "刀",
      "剑",
      "枪",
      "戟",
      "斧",
      "钺",
      "弓",
      "弩",
      "矛",
      "盾",
      "甲",
      "盔",
      "鞭",
      "锏",
      "锤",
      "棍",
      "棒",
      "戈",
      "矢",
      "箭",
      "镖",
      "刃",
      "锋",
      "铠",
      "胄",
      "旗",
      "鼓",
      "烽",
      "哨",
      "阵",
      "兵",
      "锋",
      "铁",
      "铜",
      "钢",
      "刃",
      "鞘",
      "匣",
      "弦",
      "羽",
      "骑",
      "卒",
      "盾",
      "城",
      "楼",
      "垒",
      "关",
      "寨",
      "炬",
      "火"
    ],
    "rates": [
      64,
      26,
      8,
      2
    ],
    "accent": "#bd8373"
  },
  "landscapes": {
    "name": "山川池",
    "category": "glory",
    "kicker": "山河行记",
    "emblem": "山",
    "description": "山川河海、风霜云雨与道路地貌字兵。",
    "cost": {
      "glory": 1
    },
    "glyphs": [
      "山",
      "川",
      "河",
      "湖",
      "海",
      "岛",
      "谷",
      "峰",
      "岭",
      "崖",
      "林",
      "原",
      "野",
      "泽",
      "泉",
      "溪",
      "瀑",
      "潭",
      "云",
      "雾",
      "雨",
      "雪",
      "霜",
      "风",
      "雷",
      "虹",
      "星",
      "月",
      "日",
      "潮",
      "沙",
      "漠",
      "洲",
      "岸",
      "港",
      "桥",
      "渡",
      "津",
      "泉",
      "洞",
      "窟",
      "石",
      "滩",
      "坡",
      "径",
      "路",
      "关",
      "城",
      "野"
    ],
    "rates": [
      64,
      26,
      8,
      2
    ],
    "accent": "#70a8a0"
  },
  "threeKingdoms": {
    "name": "三国池",
    "category": "prosperity",
    "kicker": "名将结义",
    "emblem": "将",
    "description": "抽取一组三国人物与阵营组合；每个字各自入库并逐张揭晓。",
    "cost": {
      "prosperity": 3
    },
    "groups": [
      {
        "name": "夏侯渊",
        "glyphs": [
          "夏",
          "侯",
          "渊"
        ],
        "ranks": [
          "精",
          "凡",
          "头领"
        ]
      },
      {
        "name": "诸葛亮",
        "glyphs": [
          "诸",
          "葛",
          "亮"
        ],
        "ranks": [
          "精",
          "精",
          "域主"
        ]
      },
      {
        "name": "司马懿",
        "glyphs": [
          "司",
          "马",
          "懿"
        ],
        "ranks": [
          "精",
          "头领",
          "域主"
        ]
      },
      {
        "name": "吕布",
        "glyphs": [
          "吕",
          "布"
        ],
        "ranks": [
          "头领",
          "域主"
        ]
      },
      {
        "name": "赵云",
        "glyphs": [
          "赵",
          "云"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "周瑜",
        "glyphs": [
          "周",
          "瑜"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "关羽",
        "glyphs": [
          "关",
          "羽"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "张飞",
        "glyphs": [
          "张",
          "飞"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "曹操",
        "glyphs": [
          "曹",
          "操"
        ],
        "ranks": [
          "头领",
          "域主"
        ]
      },
      {
        "name": "孙权",
        "glyphs": [
          "孙",
          "权"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "刘备",
        "glyphs": [
          "刘",
          "备"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "马超",
        "glyphs": [
          "马",
          "超"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "黄忠",
        "glyphs": [
          "黄",
          "忠"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "张辽",
        "glyphs": [
          "张",
          "辽"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "陆逊",
        "glyphs": [
          "陆",
          "逊"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "庞统",
        "glyphs": [
          "庞",
          "统"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "甘宁",
        "glyphs": [
          "甘",
          "宁"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "许褚",
        "glyphs": [
          "许",
          "褚"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "典韦",
        "glyphs": [
          "典",
          "韦"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      },
      {
        "name": "貂蝉",
        "glyphs": [
          "貂",
          "蝉"
        ],
        "ranks": [
          "头领",
          "域主"
        ]
      }
    ],
    "accent": "#e98d7c"
  },
  "journeyWest": {
    "name": "西游池",
    "category": "prosperity",
    "kicker": "西行取经",
    "emblem": "游",
    "description": "抽取一组西游人物字兵；组内角色独立收入字兵库。",
    "cost": {
      "prosperity": 3
    },
    "groups": [
      {
        "name": "孙悟空",
        "glyphs": [
          "孙",
          "悟",
          "空"
        ],
        "ranks": [
          "精",
          "头领",
          "域主"
        ]
      },
      {
        "name": "唐三藏",
        "glyphs": [
          "唐",
          "三",
          "藏"
        ],
        "ranks": [
          "精",
          "凡",
          "头领"
        ]
      },
      {
        "name": "猪八戒",
        "glyphs": [
          "猪",
          "八",
          "戒"
        ],
        "ranks": [
          "精",
          "凡",
          "头领"
        ]
      },
      {
        "name": "沙悟净",
        "glyphs": [
          "沙",
          "悟",
          "净"
        ],
        "ranks": [
          "精",
          "精",
          "头领"
        ]
      },
      {
        "name": "白龙马",
        "glyphs": [
          "白",
          "龙",
          "马"
        ],
        "ranks": [
          "精",
          "头领",
          "头领"
        ]
      },
      {
        "name": "牛魔王",
        "glyphs": [
          "牛",
          "魔",
          "王"
        ],
        "ranks": [
          "头领",
          "头领",
          "域主"
        ]
      },
      {
        "name": "铁扇公主",
        "glyphs": [
          "铁",
          "扇",
          "公"
        ],
        "ranks": [
          "精",
          "头领",
          "域主"
        ]
      },
      {
        "name": "红孩儿",
        "glyphs": [
          "红",
          "孩",
          "儿"
        ],
        "ranks": [
          "精",
          "精",
          "头领"
        ]
      },
      {
        "name": "二郎神",
        "glyphs": [
          "二",
          "郎",
          "神"
        ],
        "ranks": [
          "精",
          "头领",
          "域主"
        ]
      },
      {
        "name": "哪吒",
        "glyphs": [
          "哪",
          "吒"
        ],
        "ranks": [
          "头领",
          "域主"
        ]
      },
      {
        "name": "观音",
        "glyphs": [
          "观",
          "音"
        ],
        "ranks": [
          "头领",
          "域主"
        ]
      },
      {
        "name": "白骨精",
        "glyphs": [
          "白",
          "骨",
          "精"
        ],
        "ranks": [
          "精",
          "头领",
          "域主"
        ]
      },
      {
        "name": "金角大王",
        "glyphs": [
          "金",
          "角",
          "王"
        ],
        "ranks": [
          "精",
          "头领",
          "域主"
        ]
      },
      {
        "name": "银角大王",
        "glyphs": [
          "银",
          "角",
          "王"
        ],
        "ranks": [
          "精",
          "头领",
          "域主"
        ]
      },
      {
        "name": "蜘蛛精",
        "glyphs": [
          "蜘",
          "蛛",
          "精"
        ],
        "ranks": [
          "精",
          "头领",
          "域主"
        ]
      },
      {
        "name": "玉兔",
        "glyphs": [
          "玉",
          "兔"
        ],
        "ranks": [
          "精",
          "头领"
        ]
      }
    ],
    "accent": "#e6a958"
  },
  "genshin": {
    "name": "原神·七国池",
    "category": "prosperity",
    "kicker": "七国奇旅",
    "emblem": "原",
    "description": "围绕七国、元素、秘境与旅行器物展开的联动主题池。",
    "cost": {
      "prosperity": 2
    },
    "glyphs": [
      "原",
      "神",
      "蒙",
      "德",
      "璃",
      "月",
      "稻",
      "妻",
      "须",
      "弥",
      "枫",
      "丹",
      "纳",
      "塔",
      "至",
      "冬",
      "尘",
      "歌",
      "壶",
      "渊",
      "星",
      "海",
      "风",
      "岩",
      "雷",
      "草",
      "水",
      "火",
      "冰",
      "七",
      "天",
      "岛",
      "港",
      "城",
      "骑",
      "士",
      "教",
      "令",
      "团",
      "书",
      "琴",
      "弓",
      "剑",
      "枪",
      "法",
      "器",
      "遗",
      "物",
      "秘",
      "境",
      "灵"
    ],
    "rates": [
      18,
      37,
      32,
      13
    ],
    "accent": "#82c8b3"
  },
  "fanren": {
    "name": "凡人修仙传池",
    "category": "prosperity",
    "kicker": "灵根问道",
    "emblem": "仙",
    "description": "灵根、丹药、法宝、宗门与修行境界主题。",
    "cost": {
      "prosperity": 3
    },
    "glyphs": [
      "凡",
      "人",
      "修",
      "仙",
      "传",
      "灵",
      "根",
      "丹",
      "药",
      "符",
      "箓",
      "阵",
      "器",
      "鼎",
      "炉",
      "剑",
      "诀",
      "宗",
      "门",
      "坊",
      "市",
      "禁",
      "地",
      "灵",
      "石",
      "秘",
      "境",
      "洞",
      "府",
      "筑",
      "基",
      "结",
      "丹",
      "元",
      "婴",
      "化",
      "神",
      "雷",
      "劫",
      "仙",
      "缘",
      "草",
      "药",
      "傀",
      "儡",
      "飞",
      "舟",
      "灵",
      "兽",
      "功",
      "法"
    ],
    "rates": [
      12,
      30,
      38,
      20
    ],
    "accent": "#75a8d7"
  },
  "redChamber": {
    "name": "红楼梦池",
    "category": "prosperity",
    "kicker": "大观园梦",
    "emblem": "梦",
    "description": "以大观园、诗社、楼馆、花签与书中意象构成主题字库。",
    "cost": {
      "prosperity": 2
    },
    "glyphs": [
      "红",
      "楼",
      "梦",
      "荣",
      "宁",
      "府",
      "大",
      "观",
      "园",
      "怡",
      "红",
      "院",
      "潇",
      "湘",
      "馆",
      "梨",
      "香",
      "院",
      "太",
      "虚",
      "幻",
      "境",
      "金",
      "陵",
      "册",
      "钗",
      "玉",
      "琴",
      "扇",
      "香",
      "炉",
      "花",
      "签",
      "灯",
      "镜",
      "石",
      "榴",
      "簪",
      "黛",
      "玉",
      "宝",
      "玉",
      "凤",
      "姐",
      "诗",
      "社",
      "葬",
      "花",
      "亭",
      "雪"
    ],
    "rates": [
      30,
      42,
      22,
      6
    ],
    "accent": "#d789ad"
  },
  "waterMargin": {
    "name": "水浒传池",
    "category": "prosperity",
    "kicker": "梁山聚义",
    "emblem": "义",
    "description": "梁山水泊、忠义堂、兵器酒旗与江湖地名主题。",
    "cost": {
      "prosperity": 2
    },
    "glyphs": [
      "水",
      "浒",
      "传",
      "梁",
      "山",
      "泊",
      "忠",
      "义",
      "堂",
      "聚",
      "贤",
      "庄",
      "景",
      "阳",
      "冈",
      "浔",
      "阳",
      "江",
      "野",
      "猪",
      "林",
      "冲",
      "鲁",
      "达",
      "武",
      "松",
      "石",
      "宝",
      "刀",
      "枪",
      "棍",
      "棒",
      "酒",
      "旗",
      "寨",
      "船",
      "桥",
      "扈",
      "三",
      "娘",
      "义",
      "士",
      "好",
      "汉",
      "镖",
      "局",
      "仓",
      "粮",
      "泊",
      "岸"
    ],
    "rates": [
      20,
      40,
      30,
      10
    ],
    "accent": "#cf9b6c"
  },
  "demon": {
    "name": "妖魔池",
    "category": "prosperity",
    "kicker": "幽冥异类",
    "emblem": "魇",
    "description": "山精、鬼怪与幽冥异类组成的特色主题字兵。",
    "cost": {
      "prosperity": 3
    },
    "glyphs": [
      "妖",
      "魔",
      "鬼",
      "怪",
      "魑",
      "魅",
      "魍",
      "魉",
      "魃",
      "魈",
      "魋",
      "魌",
      "魊",
      "魆",
      "魇",
      "魄",
      "魑",
      "煞",
      "邪",
      "祟",
      "孽",
      "祸",
      "蛊",
      "魅",
      "狐",
      "精",
      "魍",
      "獠",
      "猖",
      "狞",
      "魈",
      "夜",
      "叉",
      "罗",
      "刹",
      "尸",
      "僵",
      "魁",
      "魑",
      "魉",
      "魍",
      "魇",
      "魃",
      "魍",
      "魉",
      "獠",
      "魍",
      "怨",
      "厉",
      "煞",
      "魑",
      "魅",
      "魍",
      "魉"
    ],
    "rates": [
      12,
      32,
      36,
      20
    ],
    "accent": "#b779d2"
  },
  "mythic": {
    "name": "神话池",
    "category": "prosperity",
    "kicker": "上古传说",
    "emblem": "神",
    "description": "神兽、星宿与上古异闻主题，域主品质更常现世。",
    "cost": {
      "prosperity": 4
    },
    "glyphs": [
      "龙",
      "凤",
      "凰",
      "仙",
      "妖",
      "神",
      "鬼",
      "灵",
      "玄",
      "麒",
      "麟",
      "天",
      "地",
      "雷",
      "虎",
      "烛",
      "蛟",
      "鲸",
      "帝",
      "虹",
      "极",
      "曜",
      "曦",
      "昊",
      "苍",
      "穹",
      "宙",
      "沧",
      "溟",
      "烬",
      "夔",
      "魇",
      "魄",
      "螭",
      "鲲",
      "鹏",
      "娲",
      "羲",
      "嫦",
      "羿",
      "魑",
      "魅",
      "魍",
      "魉",
      "狻",
      "猊",
      "貔",
      "貅",
      "饕",
      "餮",
      "璇",
      "鵺",
      "鲛",
      "霄",
      "禹"
    ],
    "rates": [
      2,
      16,
      42,
      40
    ],
    "accent": "#b19aff"
  },
  "shanhai": {
    "name": "山海经池",
    "category": "prosperity",
    "kicker": "异兽图卷",
    "emblem": "海",
    "description": "奇山异水、古国秘境与传说异兽主题字库。",
    "cost": {
      "prosperity": 3
    },
    "glyphs": [
      "山",
      "海",
      "经",
      "昆",
      "仑",
      "弱",
      "水",
      "青",
      "丘",
      "归",
      "墟",
      "扶",
      "桑",
      "烛",
      "龙",
      "应",
      "龙",
      "白",
      "泽",
      "毕",
      "方",
      "九",
      "尾",
      "穷",
      "奇",
      "梼",
      "杌",
      "混",
      "沌",
      "精",
      "卫",
      "夸",
      "父",
      "刑",
      "天",
      "鲲",
      "鹏",
      "玄",
      "龟",
      "朱",
      "雀",
      "青",
      "龙",
      "白",
      "虎",
      "麒",
      "麟",
      "异",
      "兽",
      "图"
    ],
    "rates": [
      8,
      30,
      38,
      24
    ],
    "accent": "#63b9a6"
  },
  "fengshen": {
    "name": "封神榜池",
    "category": "prosperity",
    "kicker": "天命封神",
    "emblem": "封",
    "description": "朝歌、西岐、仙门法器与封神故事意象主题池。",
    "cost": {
      "prosperity": 3
    },
    "glyphs": [
      "封",
      "神",
      "榜",
      "朝",
      "歌",
      "西",
      "岐",
      "昆",
      "仑",
      "神",
      "台",
      "镜",
      "鞭",
      "乾",
      "坤",
      "圈",
      "玲",
      "珑",
      "塔",
      "风",
      "火",
      "轮",
      "杏",
      "黄",
      "旗",
      "宝",
      "莲",
      "灯",
      "雷",
      "震",
      "子",
      "哪",
      "吒",
      "杨",
      "戬",
      "妲",
      "己",
      "姜",
      "尚",
      "玉",
      "虚",
      "宫",
      "金",
      "鳌",
      "岛",
      "天",
      "命",
      "劫",
      "阵",
      "法"
    ],
    "rates": [
      10,
      32,
      36,
      22
    ],
    "accent": "#d4aa64"
  }
};

export const THEMED_STAT_PROFILES = {
  "凡": [
    {
      "hp": 19,
      "atk": 1,
      "range": 1,
      "speed": 3
    },
    {
      "hp": 12,
      "atk": 2,
      "range": 1,
      "speed": 3
    },
    {
      "hp": 22,
      "atk": 1,
      "range": 2,
      "speed": 2
    }
  ],
  "精": [
    {
      "hp": 34,
      "atk": 3,
      "range": 2,
      "speed": 3
    },
    {
      "hp": 27,
      "atk": 4,
      "range": 2,
      "speed": 4
    },
    {
      "hp": 39,
      "atk": 2,
      "range": 3,
      "speed": 3
    }
  ],
  "头领": [
    {
      "hp": 50,
      "atk": 5,
      "range": 3,
      "speed": 4
    },
    {
      "hp": 64,
      "atk": 4,
      "range": 3,
      "speed": 3
    },
    {
      "hp": 48,
      "atk": 6,
      "range": 4,
      "speed": 4
    }
  ],
  "域主": [
    {
      "hp": 70,
      "atk": 7,
      "range": 5,
      "speed": 5
    },
    {
      "hp": 63,
      "atk": 8,
      "range": 8,
      "speed": 5
    },
    {
      "hp": 68,
      "atk": 6,
      "range": 7,
      "speed": 6
    }
  ]
};

export const NPC_STORIES = {
  "grass": {
    "glyph": "牧",
    "name": "牧路人",
    "lines": [
      "这是一条没有希望的路。",
      "你终于来了。",
      "别往前了，前面只剩风声。",
      "这里曾经有一片很绿的草原。",
      "我记得汉字国还没有变成这样。",
      "那时每个字都有自己的家。",
      "后来天上落下了无数空白。",
      "如果你听见牧笛，别回头。",
      "我把最后一粒种子埋在路边。",
      "等它发芽，也许路就有尽头。",
      "可我等了很久很久。",
      "你还愿意替我看看前面吗？",
      "昨夜星星落在了旧井里。",
      "路边的石头记得每一个名字。",
      "等风停了，我想再唱一支歌。",
      "你走过的地方会留下新的字。"
    ]
  },
  "snow": {
    "glyph": "雪",
    "name": "雪地老人",
    "lines": [
      "这里好冷。",
      "你终于来了，我等到眉毛都结冰了。",
      "别往前了，雪会把脚印也吃掉。",
      "这条路没有尽头，只有越来越厚的雪。",
      "我以前守着汉字国北边的城门。",
      "城门上刻着一个没人读得出的字。",
      "大雪封住了钟声，也封住了回家的路。",
      "每到夜里，我都听见城里有人喊我。",
      "火种就在废墟下面，可我挖不动了。",
      "你看见那道蓝光了吗？它不是鬼火。",
      "它是最后一盏还没熄灭的灯。",
      "如果你找到城门，请替我敲三下。",
      "雪落下来时，所有人都变得安静。",
      "我的同伴把围巾留在了路标旁。",
      "别忘了，冷的时候要彼此靠近。",
      "春天会来吗？我已经记不清了。"
    ]
  },
  "desert": {
    "glyph": "沙",
    "name": "沙海旅者",
    "lines": [
      "别往前了，沙海会吞掉方向。",
      "你终于来了，我的水只够讲一个故事。",
      "这里曾经是汉字国最热闹的集市。",
      "商队带着诗和粮食，从这里经过。",
      "后来河流改了名字，也忘了回头。",
      "我的骆驼还在等一个早已失约的人。",
      "看见远处的城了吗？那是海市蜃楼。",
      "不，那座城是真的，只是走不到了。",
      "我把最后一张地图藏进了陶罐。",
      "罐子埋在三块红石头之间。",
      "沙子底下有水，别只看地面。",
      "天黑以后，星星会替你指路。",
      "太阳落山时，影子会说真话。",
      "这枚旧钱币是我家最后的遗物。",
      "若你找到绿洲，请替我留下一粒种子。",
      "路尽头或许有一场迟来的雨。"
    ]
  },
  "swamp": {
    "glyph": "泽",
    "name": "沼泽守灯人",
    "lines": [
      "小心脚下，泥地会记住你的重量。",
      "你终于来了，我的灯快要熄灭了。",
      "这里好安静，安静得不像活人的地方。",
      "汉字国的废墟就在这片雾后面。",
      "我曾经替城里的人守夜。",
      "雾里传来的脚步声，不一定是敌人。",
      "那座断桥下面压着一封信。",
      "信里写着他们没有抛下彼此。",
      "沼泽会吞掉铁器，却留住旧故事。",
      "不要追那盏飘远的绿灯。",
      "我在这里等过一个不会回来的朋友。",
      "如果你听到水面敲击，就回答一声。",
      "看见芦苇弯下去，就绕到左边走。",
      "很多年前，这里也有明亮的街道。",
      "我把城门钥匙交给了一个孩子。",
      "等雾散了，我想再看一眼故乡。"
    ]
  }
};

export const RANKS = [
  "凡",
  "精",
  "头领",
  "域主"
];


// Expanded single characters, curated whole words and new mixed theme volumes.
const lexicon = buildLexicon(ORIGINAL_ROSTER, ORIGINAL_POOLS, THEMED_STAT_PROFILES, RANKS);
export const ROSTER = lexicon.roster;
export const WORDS = lexicon.words;
export const UNIT_CATALOG = Object.freeze([...ROSTER, ...WORDS]);
export const POOLS = Object.freeze({...ORIGINAL_POOLS, ...lexicon.pools});
export const NEW_POOL_IDS = Object.freeze(Object.keys(lexicon.pools));
export const getUnit = lexicon.getUnit;
export const wordCharacter = lexicon.wordCharacter;
