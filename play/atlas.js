/** Small, deterministic helpers shared by the map browser and its checks. */
export const ATLAS_PAGE_SIZE = 18;
const categoryWords={classic:'山水 山河',modern:'现代 都市 日常',interior:'室内 房间',song:'北宋 宋代 市井',court:'古代 宫廷 王朝',battle:'中外 历史 古战场 战争',japan:'日本 东瀛 幕府',world:'中外 历史 异域 海外',immortal:'修仙 仙侠',demon:'魔界 魔幻',ghost:'妖怪 鬼怪 百鬼',fairy:'生灵 童话',mystery:'悬疑 案件'};

export function filterScenes(scenes, {query='', category='all', visitedOnly=false}={}, records={}) {
  const words = query.trim().toLocaleLowerCase('zh-CN').split(/\s+/).filter(Boolean);
  return scenes.filter(scene => {
    if(category !== 'all' && (scene.category || 'classic') !== category) return false;
    if(visitedOnly && !records[scene.id]) return false;
    const haystack = [scene.name,scene.tag,scene.subtitle,scene.description,scene.landmark,scene.story?.title,scene.story?.summary,categoryWords[scene.category||'classic']].filter(Boolean).join(' ').toLocaleLowerCase('zh-CN');
    return words.every(word => haystack.includes(word));
  });
}

export function scenePage(scenes, requestedPage=1, pageSize=ATLAS_PAGE_SIZE) {
  const size = Math.max(1, Math.floor(Number(pageSize) || ATLAS_PAGE_SIZE));
  const pages = Math.max(1, Math.ceil(scenes.length / size));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(requestedPage) || 1)));
  return {page,pages,total:scenes.length,items:scenes.slice((page-1)*size,page*size)};
}
