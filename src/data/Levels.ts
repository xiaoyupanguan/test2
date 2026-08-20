export interface LevelConfig {
  id: number;
  category: string;
  wordCount: number;
  monsterHp: number;
  timeLimit: number;
  isBoss: boolean;
  maxErrors: number;
}

export const Levels: LevelConfig[] = [
  { id: 1, category: '通用词库', wordCount: 5, monsterHp: 100, timeLimit: 60, isBoss: false, maxErrors: 3 },
  { id: 2, category: '通用词库', wordCount: 7, monsterHp: 150, timeLimit: 60, isBoss: false, maxErrors: 3 },
  { id: 3, category: '通用词库', wordCount: 10, monsterHp: 200, timeLimit: 90, isBoss: false, maxErrors: 3 },
  { id: 4, category: '通用词库', wordCount: 12, monsterHp: 300, timeLimit: 90, isBoss: true, maxErrors: 5 },
  { id: 5, category: '成语词库', wordCount: 5, monsterHp: 200, timeLimit: 90, isBoss: false, maxErrors: 3 },
  { id: 6, category: '成语词库', wordCount: 7, monsterHp: 250, timeLimit: 90, isBoss: false, maxErrors: 3 },
  { id: 7, category: '成语词库', wordCount: 10, monsterHp: 300, timeLimit: 120, isBoss: false, maxErrors: 3 },
  { id: 8, category: '成语词库', wordCount: 12, monsterHp: 400, timeLimit: 120, isBoss: true, maxErrors: 5 },
  { id: 9, category: '动物词库', wordCount: 5, monsterHp: 250, timeLimit: 90, isBoss: false, maxErrors: 3 },
  { id: 10, category: '动物词库', wordCount: 7, monsterHp: 300, timeLimit: 90, isBoss: false, maxErrors: 3 },
  { id: 11, category: '动物词库', wordCount: 10, monsterHp: 350, timeLimit: 120, isBoss: false, maxErrors: 3 },
  { id: 12, category: '动物词库', wordCount: 12, monsterHp: 500, timeLimit: 120, isBoss: true, maxErrors: 5 },
];

export function getLevelById(id: number): LevelConfig | undefined {
  return Levels.find((l) => l.id === id);
}
