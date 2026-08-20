export interface WordEntry {
  word: string;
  chars: string[];
}

export const WordLibrary: Record<string, WordEntry[]> = {
  通用词库: [
    { word: '天空', chars: ['天', '空'] },
    { word: '大地', chars: ['大', '地'] },
    { word: '白云', chars: ['白', '云'] },
    { word: '青山', chars: ['青', '山'] },
    { word: '绿水', chars: ['绿', '水'] },
    { word: '红花', chars: ['红', '花'] },
    { word: '阳光', chars: ['阳', '光'] },
    { word: '星星', chars: ['星', '星'] },
    { word: '月亮', chars: ['月', '亮'] },
    { word: '风雨', chars: ['风', '雨'] },
    { word: '雷电', chars: ['雷', '电'] },
    { word: '冰雪', chars: ['冰', '雪'] },
    { word: '森林', chars: ['森', '林'] },
    { word: '海洋', chars: ['海', '洋'] },
    { word: '火焰', chars: ['火', '焰'] },
    { word: '金石', chars: ['金', '石'] },
    { word: '玉石', chars: ['玉', '石'] },
    { word: '珍珠', chars: ['珍', '珠'] },
    { word: '宝贝', chars: ['宝', '贝'] },
    { word: '快乐', chars: ['快', '乐'] },
    { word: '幸福', chars: ['幸', '福'] },
    { word: '健康', chars: ['健', '康'] },
    { word: '平安', chars: ['平', '安'] },
    { word: '吉祥', chars: ['吉', '祥'] },
    { word: '如意', chars: ['如', '意'] },
    { word: '美好', chars: ['美', '好'] },
    { word: '智慧', chars: ['智', '慧'] },
    { word: '勇敢', chars: ['勇', '敢'] },
    { word: '坚强', chars: ['坚', '强'] },
    { word: '勤劳', chars: ['勤', '劳'] },
  ],
  成语词库: [
    { word: '一心一意', chars: ['一', '心', '一', '意'] },
    { word: '十全十美', chars: ['十', '全', '十', '美'] },
    { word: '百发百中', chars: ['百', '发', '百', '中'] },
    { word: '千军万马', chars: ['千', '军', '万', '马'] },
    { word: '万里长征', chars: ['万', '里', '长', '征'] },
    { word: '三言两语', chars: ['三', '言', '两', '语'] },
    { word: '四海为家', chars: ['四', '海', '为', '家'] },
    { word: '五光十色', chars: ['五', '光', '十', '色'] },
    { word: '六神无主', chars: ['六', '神', '无', '主'] },
    { word: '七上八下', chars: ['七', '上', '八', '下'] },
    { word: '九牛一毛', chars: ['九', '牛', '一', '毛'] },
    { word: '画龙点睛', chars: ['画', '龙', '点', '睛'] },
    { word: '虎头蛇尾', chars: ['虎', '头', '蛇', '尾'] },
    { word: '守株待兔', chars: ['守', '株', '待', '兔'] },
    { word: '亡羊补牢', chars: ['亡', '羊', '补', '牢'] },
    { word: '掩耳盗铃', chars: ['掩', '耳', '盗', '铃'] },
    { word: '刻舟求剑', chars: ['刻', '舟', '求', '剑'] },
    { word: '井底之蛙', chars: ['井', '底', '之', '蛙'] },
    { word: '狐假虎威', chars: ['狐', '假', '虎', '威'] },
    { word: '画蛇添足', chars: ['画', '蛇', '添', '足'] },
  ],
  动物词库: [
    { word: '龙飞凤舞', chars: ['龙', '飞', '凤', '舞'] },
    { word: '马到成功', chars: ['马', '到', '成', '功'] },
    { word: '鸡犬不宁', chars: ['鸡', '犬', '不', '宁'] },
    { word: '鹤立鸡群', chars: ['鹤', '立', '鸡', '群'] },
    { word: '鱼跃龙门', chars: ['鱼', '跃', '龙', '门'] },
    { word: '狼吞虎咽', chars: ['狼', '吞', '虎', '咽'] },
    { word: '鸟语花香', chars: ['鸟', '语', '花', '香'] },
    { word: '莺歌燕舞', chars: ['莺', '歌', '燕', '舞'] },
    { word: '蜻蜓点水', chars: ['蜻', '蜓', '点', '水'] },
    { word: '螳螂捕蝉', chars: ['螳', '螂', '捕', '蝉'] },
  ],
};

export function getWordsByCategory(category: string): WordEntry[] {
  return WordLibrary[category] || WordLibrary['通用词库'];
}

export function getAllCategories(): string[] {
  return Object.keys(WordLibrary);
}
