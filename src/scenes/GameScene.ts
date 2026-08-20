import Phaser from 'phaser';
import { PlayerData } from '../systems/PlayerData.ts';
import { getWordsByCategory, type WordEntry } from '../data/WordLib.ts';
import type { LevelConfig } from '../data/Levels.ts';

interface GameSceneData {
  level: LevelConfig;
}

interface WordTile {
  char: string;
  x: number;
  y: number;
  container: Phaser.GameObjects.Container;
  text: Phaser.GameObjects.Text;
  bg: Phaser.GameObjects.Image;
  selected: boolean;
  index: number;
}

export class GameScene extends Phaser.Scene {
  private levelConfig!: LevelConfig;
  private words: WordEntry[] = [];
  private currentWordIndex: number = 0;
  private tiles: WordTile[] = [];
  private selectedTiles: WordTile[] = [];
  private isDrawing: boolean = false;
  private lineGraphics!: Phaser.GameObjects.Graphics;
  private drawLines: Phaser.GameObjects.Graphics[] = [];

  private monsterHp: number = 0;
  private maxMonsterHp: number = 0;
  private hpFill!: Phaser.GameObjects.Image;
  private monster!: Phaser.GameObjects.Image;
  private hero!: Phaser.GameObjects.Image;

  private timeRemaining: number = 0;
  private timerText!: Phaser.GameObjects.Text;
  private timerEvent!: Phaser.Time.TimerEvent;

  private errorCount: number = 0;
  private score: number = 0;

  private gameState: 'playing' | 'won' | 'lost' = 'playing';
  private wordProgressText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: 'GameScene' });
  }

  init(data: GameSceneData): void {
    this.levelConfig = data.level;
    this.timeRemaining = this.levelConfig.timeLimit;
    this.monsterHp = this.levelConfig.monsterHp;
    this.maxMonsterHp = this.levelConfig.monsterHp;
    this.errorCount = 0;
    this.score = 0;
    this.currentWordIndex = 0;
    this.selectedTiles = [];
    this.tiles = [];
    this.drawLines = [];
    this.gameState = 'playing';
  }

  create(): void {
    this.addBackground();
    this.addTopUI();
    this.addMonster();
    this.addHero();
    this.lineGraphics = this.add.graphics();
    this.prepareWords();

    // 全局输入监听（只绑定一次）
    this.input.on('pointerup', () => {
      this.endDrawing();
    });
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.gameState !== 'playing' || !this.isDrawing) return;
      this.updateDrawLine(pointer.x, pointer.y);
    });

    this.spawnWord();
    this.addBottomNav();
    this.startTimer();
  }

  private addBackground(): void {
    this.add.image(375, 667, 'bg_main');

    // 装饰
    this.add.image(150, 300, 'deco_grass').setAlpha(0.4).setScale(0.8);
    this.add.image(600, 320, 'deco_rock').setAlpha(0.4).setScale(0.7);
  }

  private addTopUI(): void {
    // 返回按钮
    const backBtn = this.add.container(60, 60);
    const backBg = this.add.graphics();
    backBg.fillStyle(0x5c4033, 0.8);
    backBg.fillCircle(0, 0, 30);
    const backText = this.add.text(0, 0, '←', {
      fontSize: '28px',
      fontFamily: 'Arial, sans-serif',
      color: '#ffffff',
    }).setOrigin(0.5);
    backBtn.add([backBg, backText]);
    backBtn.setSize(60, 60);
    backBtn.setInteractive();
    backBtn.on('pointerdown', () => {
      this.scene.start('MainMenuScene');
    });

    // 倒计时
    const timerPanel = this.add.graphics();
    timerPanel.fillStyle(0x5c4033, 0.8);
    timerPanel.fillRoundedRect(300, 30, 150, 60, 12);
    this.timerText = this.add.text(375, 60, `${this.timeRemaining}`, {
      fontSize: '36px',
      fontFamily: 'Arial, sans-serif',
      color: '#ffffff',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    // 关卡信息
    this.add.text(375, 110, `关卡 ${this.levelConfig.id}`, {
      fontSize: '28px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    // 金币
    this.add.image(680, 60, 'coin').setScale(1);
    this.add.text(650, 60, `${PlayerData.coins}`, {
      fontSize: '28px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      fontStyle: 'bold',
    }).setOrigin(1, 0.5);

    // 词语进度
    this.wordProgressText = this.add.text(375, 160, '', {
      fontSize: '24px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
    }).setOrigin(0.5);
  }

  private addMonster(): void {
    const monsterY = this.levelConfig.isBoss ? 360 : 380;
    const monsterScale = this.levelConfig.isBoss ? 1.3 : 1.0;

    this.monster = this.add.image(550, monsterY, this.levelConfig.isBoss ? 'monster_boss' : 'monster_normal')
      .setScale(monsterScale);

    // 血条背景
    this.add.image(550, monsterY + (this.levelConfig.isBoss ? 90 : 75), 'hp_bg').setScale(1);
    // 血条填充（使用mask实现动态效果）
    this.hpFill = this.add.image(450, monsterY + (this.levelConfig.isBoss ? 90 : 75), 'hp_fill').setOrigin(0, 0.5);
    this.hpFill.setDisplaySize(200, 16);

    this.updateHpBar();

    // 浮动动画
    this.tweens.add({
      targets: this.monster,
      y: monsterY + 10,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  private addHero(): void {
    this.hero = this.add.image(200, 450, 'hero').setScale(1.2);
    this.tweens.add({
      targets: this.hero,
      y: 460,
      duration: 1800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  private prepareWords(): void {
    // 使用用户当前选择的词库类别，而不是关卡配置里的固定类别
    const allWords = getWordsByCategory(PlayerData.currentCategory);
    // 随机打乱并选取指定数量（词库不足时取全部）
    const shuffled = Phaser.Utils.Array.Shuffle([...allWords]);
    this.words = shuffled.slice(0, Math.min(this.levelConfig.wordCount, shuffled.length));
  }

  private spawnWord(): void {
    if (this.currentWordIndex >= this.words.length) {
      this.checkWin();
      return;
    }

    // 清除旧的字块和连线
    this.tiles.forEach((t) => t.container.destroy());
    this.tiles = [];
    this.drawLines.forEach((g) => g.destroy());
    this.drawLines = [];
    this.selectedTiles = [];
    this.lineGraphics.clear();

    const word = this.words[this.currentWordIndex];
    const chars = [...word.chars];
    const shuffledChars = Phaser.Utils.Array.Shuffle([...chars]);

    // 计算字块位置
    const count = shuffledChars.length;
    const tileSize = 120;
    const gap = 30;
    const totalWidth = count * tileSize + (count - 1) * gap;
    const startX = (750 - totalWidth) / 2 + tileSize / 2;
    const baseY = 950;

    shuffledChars.forEach((char, index) => {
      const x = startX + index * (tileSize + gap);
      const y = baseY + (index % 2 === 0 ? 0 : 40);

      const container = this.add.container(x, y);
      const bg = this.add.image(0, 0, 'hex_blue');
      const text = this.add.text(0, 0, char, {
        fontSize: '56px',
        fontFamily: 'Arial, "Microsoft YaHei", sans-serif',
        color: '#ffffff',
        fontStyle: 'bold',
        stroke: '#5c4033',
        strokeThickness: 4,
      }).setOrigin(0.5);

      container.add([bg, text]);
      container.setSize(tileSize, tileSize);
      container.setInteractive();

      // 入场弹跳动画
      container.setScale(0);
      this.tweens.add({
        targets: container,
        scaleX: 1,
        scaleY: 1,
        duration: 320,
        delay: index * 70,
        ease: 'Back.easeOut',
      });

      const tile: WordTile = {
        char,
        x,
        y,
        container,
        text,
        bg,
        selected: false,
        index,
      };

      // 事件绑定
      container.on('pointerdown', () => {
        if (this.gameState !== 'playing') return;
        this.startDrawing(tile);
      });

      container.on('pointerover', () => {
        if (this.gameState !== 'playing' || !this.isDrawing) return;
        this.onTileHover(tile);
      });

      this.tiles.push(tile);
    });

    this.wordProgressText.setText(`词语 ${this.currentWordIndex + 1} / ${this.words.length}`);
  }

  private startDrawing(tile: WordTile): void {
    this.isDrawing = true;
    this.selectedTiles = [tile];
    this.selectTile(tile);
    this.drawConnections();
  }

  private onTileHover(tile: WordTile): void {
    if (tile.selected) {
      // 已选中的字块不做处理，避免划线经过时误撤销、路径“重新开始”
      return;
    }

    // 未选中的字块直接加入路径，不限制空间距离，允许“隔过”中间字连接后面的字
    this.selectedTiles.push(tile);
    this.selectTile(tile);
    this.drawConnections();
  }

  private selectTile(tile: WordTile): void {
    tile.selected = true;
    tile.bg.setTexture('hex_yellow');
    this.tweens.add({
      targets: tile.container,
      scaleX: 1.08,
      scaleY: 1.08,
      duration: 120,
      yoyo: true,
      ease: 'Quad.easeOut',
    });
  }

  private updateDrawLine(endX: number, endY: number): void {
    this.drawConnections(endX, endY);
  }

  private drawConnections(endX?: number, endY?: number): void {
    this.lineGraphics.clear();

    if (this.selectedTiles.length < 1) return;

    this.lineGraphics.lineStyle(6, 0xffcc00, 0.8);

    for (let i = 0; i < this.selectedTiles.length - 1; i++) {
      const t1 = this.selectedTiles[i];
      const t2 = this.selectedTiles[i + 1];
      this.lineGraphics.lineBetween(t1.x, t1.y, t2.x, t2.y);

      // 节点小圆点
      this.lineGraphics.fillStyle(0xffd700, 1);
      this.lineGraphics.fillCircle(t1.x, t1.y, 8);
    }

    if (endX !== undefined && endY !== undefined) {
      const last = this.selectedTiles[this.selectedTiles.length - 1];
      this.lineGraphics.lineStyle(4, 0xffcc00, 0.5);
      this.lineGraphics.lineBetween(last.x, last.y, endX, endY);
    }
  }

  private endDrawing(): void {
    if (!this.isDrawing) return;
    this.isDrawing = false;

    const word = this.words[this.currentWordIndex];
    const selectedChars = this.selectedTiles.map((t) => t.char).join('');
    const correctWord = word.word;

    if (selectedChars === correctWord) {
      this.onWordCorrect();
    } else {
      this.onWordWrong();
    }
  }

  private onWordCorrect(): void {
    // 标记为绿色
    this.selectedTiles.forEach((t) => {
      t.bg.setTexture('hex_green');
    });
    this.lineGraphics.clear();

    // 计算伤害
    const baseDamage = 25 + PlayerData.getEnhancementLevel('damage') * 5;
    const damage = Math.floor(baseDamage * (1 + (this.selectedTiles.length - 2) * 0.2));

    // 延迟后发射炸弹
    this.time.delayedCall(300, () => {
      this.fireBomb(damage);
    });

    // 延迟后下一题
    this.time.delayedCall(1200, () => {
      this.currentWordIndex++;
      this.score += 10 * this.selectedTiles.length;
      this.spawnWord();
    });
  }

  private onWordWrong(): void {
    // 标记为红色
    this.selectedTiles.forEach((t) => {
      t.bg.setTexture('hex_red');
    });

    this.errorCount++;

    // 抖动效果
    this.tweens.add({
      targets: this.selectedTiles.map((t) => t.container),
      x: '+=10',
      duration: 50,
      yoyo: true,
      repeat: 3,
    });

    this.time.delayedCall(600, () => {
      this.selectedTiles.forEach((t) => {
        t.selected = false;
        t.bg.setTexture('hex_blue');
      });
      this.selectedTiles = [];
      this.lineGraphics.clear();

      if (this.errorCount >= this.levelConfig.maxErrors) {
        this.gameOver(false);
      }
    });
  }

  private fireBomb(damage: number): void {
    const startX = this.hero.x + 60;
    const startY = this.hero.y - 20;
    const endX = this.monster.x;
    const endY = this.monster.y;

    const bomb = this.add.image(startX, startY, 'bomb').setScale(1.5);

    this.tweens.add({
      targets: bomb,
      x: endX,
      y: endY,
      duration: 400,
      ease: 'Quad.easeIn',
      onComplete: () => {
        bomb.destroy();
        this.createExplosion(endX, endY);
        this.damageMonster(damage);
      },
    });

    // 角色后坐力
    this.tweens.add({
      targets: this.hero,
      x: this.hero.x - 15,
      duration: 100,
      yoyo: true,
    });
  }

  private createExplosion(x: number, y: number): void {
    const explosion = this.add.image(x, y, 'explosion').setScale(0.5);
    this.tweens.add({
      targets: explosion,
      scaleX: 2,
      scaleY: 2,
      alpha: 0,
      duration: 500,
      ease: 'Quad.easeOut',
      onComplete: () => explosion.destroy(),
    });

    // 怪物受击抖动
    this.tweens.add({
      targets: this.monster,
      x: this.monster.x + 10,
      duration: 50,
      yoyo: true,
      repeat: 5,
    });
  }

  private damageMonster(damage: number): void {
    this.monsterHp = Math.max(0, this.monsterHp - damage);
    this.updateHpBar();

    // 飘字
    const damageText = this.add.text(this.monster.x, this.monster.y - 60, `-${damage}`, {
      fontSize: '36px',
      fontFamily: 'Arial, sans-serif',
      color: '#ff4444',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.tweens.add({
      targets: damageText,
      y: this.monster.y - 120,
      alpha: 0,
      duration: 800,
      onComplete: () => damageText.destroy(),
    });

    if (this.monsterHp <= 0) {
      this.time.delayedCall(500, () => {
        this.monsterVictory();
      });
    }
  }

  private updateHpBar(): void {
    const ratio = this.monsterHp / this.maxMonsterHp;
    const width = Math.max(0, 200 * ratio);
    this.hpFill.setDisplaySize(width, 16);

    // 颜色变化
    const g = this.make.graphics();
    if (ratio > 0.5) {
      g.fillStyle(0x44cc44, 1);
    } else if (ratio > 0.25) {
      g.fillStyle(0xffaa00, 1);
    } else {
      g.fillStyle(0xff4444, 1);
    }
    g.fillRoundedRect(0, 0, 200, 16, 8);
    g.generateTexture('hp_fill_dynamic', 200, 16);
    g.destroy();
    this.hpFill.setTexture('hp_fill_dynamic');
    this.hpFill.setDisplaySize(width, 16);
  }

  private monsterVictory(): void {
    this.gameState = 'won';
    this.timerEvent.remove();

    // 怪物倒下动画
    this.tweens.add({
      targets: this.monster,
      angle: 90,
      alpha: 0,
      duration: 800,
      ease: 'Bounce.easeOut',
    });

    this.time.delayedCall(1000, () => {
      this.showVictoryPopup();
    });
  }

  private checkWin(): void {
    if (this.monsterHp <= 0) {
      this.monsterVictory();
    } else {
      // 所有词用完了但怪物还没死，给一些额外时间
      this.time.delayedCall(2000, () => {
        if (this.gameState === 'playing' && this.monsterHp > 0) {
          this.prepareWords();
          this.currentWordIndex = 0;
          this.spawnWord();
        }
      });
    }
  }

  private startTimer(): void {
    this.timerEvent = this.time.addEvent({
      delay: 1000,
      callback: () => {
        this.timeRemaining--;
        this.timerText.setText(`${this.timeRemaining}`);

        if (this.timeRemaining <= 10) {
          this.timerText.setColor('#ff4444');
        }

        if (this.timeRemaining <= 0) {
          this.gameOver(false);
        }
      },
      callbackScope: this,
      loop: true,
    });
  }

  private gameOver(won: boolean): void {
    if (this.gameState !== 'playing') return;
    this.gameState = won ? 'won' : 'lost';
    this.timerEvent.remove();

    if (!won) {
      this.time.delayedCall(500, () => {
        this.showDefeatPopup();
      });
    }
  }

  private showVictoryPopup(): void {
    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.5);
    overlay.fillRect(0, 0, 750, 1334);
    overlay.setDepth(900);

    const popup = this.add.container(375, 600);
    const bg = this.add.image(0, 0, 'popup_bg').setScale(0.8);
    popup.add(bg);
    popup.setDepth(1000);

    const title = this.add.text(0, -100, '胜利！', {
      fontSize: '48px',
      fontFamily: 'Arial, sans-serif',
      color: '#ffaa00',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    const coinReward = 20 + this.levelConfig.id * 5;
    PlayerData.addCoins(coinReward);

    const info = this.add.text(0, -20, `获得金币: ${coinReward}\n得分: ${this.score}`, {
      fontSize: '28px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      align: 'center',
    }).setOrigin(0.5);

    // 解锁下一关
    const nextLevel = this.levelConfig.id + 1;
    PlayerData.unlockLevel(nextLevel);

    const nextBtn = this.add.container(0, 80);
    const nextBg = this.add.image(0, 0, 'btn_yellow').setScale(0.6);
    const nextText = this.add.text(0, 0, '下一关', {
      fontSize: '32px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c2e00',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    nextBtn.add([nextBg, nextText]);
    nextBtn.setSize(180, 48);
    nextBtn.setInteractive();
    nextBtn.on('pointerdown', () => {
      // 这里需要导入Levels，但为了简化直接切回菜单
      this.scene.start('MainMenuScene');
    });

    const menuBtn = this.add.container(0, 150);
    const menuBg = this.add.image(0, 0, 'btn_yellow').setScale(0.6);
    const menuText = this.add.text(0, 0, '返回菜单', {
      fontSize: '28px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c2e00',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    menuBtn.add([menuBg, menuText]);
    menuBtn.setSize(180, 48);
    menuBtn.setInteractive();
    menuBtn.on('pointerdown', () => {
      this.scene.start('MainMenuScene');
    });

    popup.add([title, info, nextBtn, menuBtn]);

    // 星星动画
    for (let i = 0; i < 5; i++) {
      const star = this.add.image(-100 + i * 50, -150, 'star').setScale(0.5);
      popup.add(star);
      this.tweens.add({
        targets: star,
        y: -150 + Math.random() * 20,
        rotation: Math.PI * 2,
        duration: 1000 + i * 200,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }
  }

  private showDefeatPopup(): void {
    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.5);
    overlay.fillRect(0, 0, 750, 1334);
    overlay.setDepth(900);

    const popup = this.add.container(375, 600);
    const bg = this.add.image(0, 0, 'popup_bg').setScale(0.8);
    popup.add(bg);
    popup.setDepth(1000);

    const title = this.add.text(0, -80, '挑战失败', {
      fontSize: '44px',
      fontFamily: 'Arial, sans-serif',
      color: '#cc3333',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    const info = this.add.text(0, 0, `剩余血量: ${this.monsterHp}\n错误次数: ${this.errorCount}`, {
      fontSize: '26px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      align: 'center',
    }).setOrigin(0.5);

    const retryBtn = this.add.container(0, 80);
    const retryBg = this.add.image(0, 0, 'btn_yellow').setScale(0.6);
    const retryText = this.add.text(0, 0, '重试', {
      fontSize: '32px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c2e00',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    retryBtn.add([retryBg, retryText]);
    retryBtn.setSize(180, 48);
    retryBtn.setInteractive();
    retryBtn.on('pointerdown', () => {
      this.scene.restart({ level: this.levelConfig });
    });

    const menuBtn = this.add.container(0, 150);
    const menuBg = this.add.image(0, 0, 'btn_yellow').setScale(0.6);
    const menuText = this.add.text(0, 0, '返回菜单', {
      fontSize: '28px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c2e00',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    menuBtn.add([menuBg, menuText]);
    menuBtn.setSize(180, 48);
    menuBtn.setInteractive();
    menuBtn.on('pointerdown', () => {
      this.scene.start('MainMenuScene');
    });

    popup.add([title, info, retryBtn, menuBtn]);
  }

  private addBottomNav(): void {
    const navY = 1250;
    const panel = this.add.graphics();
    panel.fillStyle(0x5c4033, 1);
    panel.fillRect(0, navY - 40, 750, 124);

    const tabs = [
      { key: '词库', scene: 'WordLibScene', icon: '📖' },
      { key: '战斗', scene: 'MainMenuScene', icon: '⚔', active: true },
      { key: '背包', scene: 'BackpackScene', icon: '🎒' },
      { key: '强化', scene: 'EnhanceScene', icon: '🔨' },
    ];

    const tabWidth = 750 / tabs.length;

    tabs.forEach((tab, index) => {
      const x = tabWidth * index + tabWidth / 2;
      const container = this.add.container(x, navY + 20);

      if (tab.active) {
        const activeBg = this.add.graphics();
        activeBg.fillStyle(0xf5f0e1, 1);
        activeBg.fillRoundedRect(-70, -50, 140, 100, 15);
        container.add(activeBg);
      }

      const iconText = this.add.text(0, -15, tab.icon, {
        fontSize: '36px',
        fontFamily: 'Arial, sans-serif',
      }).setOrigin(0.5);
      const labelText = this.add.text(0, 20, tab.key, {
        fontSize: '24px',
        fontFamily: 'Arial, sans-serif',
        color: tab.active ? '#cc6600' : '#d4c4a8',
        fontStyle: 'bold',
      }).setOrigin(0.5);

      container.add([iconText, labelText]);
      container.setSize(tabWidth, 100);
      container.setInteractive();
      container.on('pointerdown', () => {
        if (tab.scene !== 'MainMenuScene') {
          this.scene.start(tab.scene);
        }
      });
    });
  }
}
