interface PlayerDataState {
  coins: number;
  unlockedLevels: number[];
  currentLevel: number;
  currentCategory: string;
  skins: string[];
  currentSkin: string;
  backpack: Record<string, number>;
  enhancements: Record<string, number>;
  lastSignIn: string;
  signInStreak: number;
}

const DEFAULT_STATE: PlayerDataState = {
  coins: 75,
  unlockedLevels: [1],
  currentLevel: 1,
  currentCategory: '通用词库',
  skins: ['default'],
  currentSkin: 'default',
  backpack: {},
  enhancements: { damage: 0, coinBonus: 0, timeBonus: 0 },
  lastSignIn: '',
  signInStreak: 0,
};

const STORAGE_KEY = 'lian_ci_cheng_dan_save';

class PlayerDataManager {
  private state: PlayerDataState;

  constructor() {
    this.state = this.load();
  }

  private load(): PlayerDataState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_STATE, ...JSON.parse(raw) };
      }
    } catch {
      // ignore
    }
    return { ...DEFAULT_STATE };
  }

  private save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
  }

  get coins(): number {
    return this.state.coins;
  }

  addCoins(amount: number): void {
    this.state.coins += amount;
    this.save();
  }

  spendCoins(amount: number): boolean {
    if (this.state.coins >= amount) {
      this.state.coins -= amount;
      this.save();
      return true;
    }
    return false;
  }

  get unlockedLevels(): number[] {
    return [...this.state.unlockedLevels];
  }

  unlockLevel(levelId: number): void {
    if (!this.state.unlockedLevels.includes(levelId)) {
      this.state.unlockedLevels.push(levelId);
      this.save();
    }
  }

  get currentLevel(): number {
    return this.state.currentLevel;
  }

  setCurrentLevel(levelId: number): void {
    this.state.currentLevel = levelId;
    this.save();
  }

  get currentCategory(): string {
    return this.state.currentCategory;
  }

  setCurrentCategory(category: string): void {
    this.state.currentCategory = category;
    this.save();
  }

  get skins(): string[] {
    return [...this.state.skins];
  }

  addSkin(skin: string): void {
    if (!this.state.skins.includes(skin)) {
      this.state.skins.push(skin);
      this.save();
    }
  }

  get currentSkin(): string {
    return this.state.currentSkin;
  }

  setCurrentSkin(skin: string): void {
    this.state.currentSkin = skin;
    this.save();
  }

  get backpack(): Record<string, number> {
    return { ...this.state.backpack };
  }

  addItem(itemId: string, count: number = 1): void {
    this.state.backpack[itemId] = (this.state.backpack[itemId] || 0) + count;
    this.save();
  }

  useItem(itemId: string): boolean {
    if ((this.state.backpack[itemId] || 0) > 0) {
      this.state.backpack[itemId]--;
      this.save();
      return true;
    }
    return false;
  }

  get enhancements(): Record<string, number> {
    return { ...this.state.enhancements };
  }

  upgradeEnhancement(key: string): void {
    this.state.enhancements[key] = (this.state.enhancements[key] || 0) + 1;
    this.save();
  }

  getEnhancementLevel(key: string): number {
    return this.state.enhancements[key] || 0;
  }

  get lastSignIn(): string {
    return this.state.lastSignIn;
  }

  get signInStreak(): number {
    return this.state.signInStreak;
  }

  doSignIn(): { success: boolean; reward: number } {
    const today = new Date().toISOString().split('T')[0];
    if (this.state.lastSignIn === today) {
      return { success: false, reward: 0 };
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (this.state.lastSignIn === yesterdayStr) {
      this.state.signInStreak++;
    } else {
      this.state.signInStreak = 1;
    }

    this.state.lastSignIn = today;
    const reward = Math.min(10 + this.state.signInStreak * 5, 50);
    this.state.coins += reward;
    this.save();
    return { success: true, reward };
  }

  reset(): void {
    this.state = { ...DEFAULT_STATE };
    this.save();
  }
}

export const PlayerData = new PlayerDataManager();
