import Phaser from 'phaser';
import { PlayerData } from '../systems/PlayerData.ts';
import { Levels } from '../data/Levels.ts';

export class MainMenuScene extends Phaser.Scene {
  private selectedLevel: number = 1;
  private levelNodes: Phaser.GameObjects.Container[] = [];
  private levelText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: 'MainMenuScene' });
  }

  create(): void {
    this.selectedLevel = PlayerData.currentLevel;

    this.addBackground();
    this.addTopBar();
    this.addSideButtons();
    this.addCharacter();
    this.addLevelInfo();
    this.addLevelPath();
    this.addStartButton();
    this.addBottomNav();

    this.checkSignIn();
  }

  private addBackground(): void {
    this.add.image(375, 667, 'bg_main');

    // 装饰性草地和石头
    for (let i = 0; i < 4; i++) {
      this.add.image(100 + i * 180, 250 + Math.random() * 100, 'deco_grass')
        .setAlpha(0.5)
        .setScale(0.6 + Math.random() * 0.4);
    }
    this.add.image(200, 350, 'deco_rock').setAlpha(0.5).setScale(0.8);
    this.add.image(550, 280, 'deco_rock').setAlpha(0.5).setScale(0.6);
  }

  private addTopBar(): void {
    const panel = this.add.graphics();
    panel.fillStyle(0x5c4033, 0.6);
    panel.fillRoundedRect(30, 30, 200, 60, 12);

    this.add.image(60, 60, 'coin').setScale(1.2);
    this.add.text(90, 60, `${PlayerData.coins}`, {
      fontSize: '32px',
      fontFamily: 'Arial, sans-serif',
      color: '#ffffff',
      fontStyle: 'bold',
    }).setOrigin(0, 0.5);

    // 设置按钮
    const settingsBtn = this.add.container(680, 60);
    const settingsBg = this.add.graphics();
    settingsBg.fillStyle(0x5c4033, 0.8);
    settingsBg.fillCircle(0, 0, 30);
    const settingsText = this.add.text(0, 0, '⚙', {
      fontSize: '28px',
      fontFamily: 'Arial, sans-serif',
      color: '#ffffff',
    }).setOrigin(0.5);
    settingsBtn.add([settingsBg, settingsText]);
    settingsBtn.setSize(60, 60);
    settingsBtn.setInteractive();
    settingsBtn.on('pointerdown', () => {
      this.showSettingsPopup();
    });
  }

  private addSideButtons(): void {
    // 皮肤按钮
    const skinBtn = this.add.container(80, 220);
    const skinBg = this.add.graphics();
    skinBg.fillStyle(0xffffff, 0.3);
    skinBg.fillRoundedRect(-40, -50, 80, 100, 15);
    const skinText = this.add.text(0, 0, '👕\n皮肤', {
      fontSize: '24px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      align: 'center',
    }).setOrigin(0.5);
    skinBtn.add([skinBg, skinText]);
    skinBtn.setSize(80, 100);
    skinBtn.setInteractive();
    skinBtn.on('pointerdown', () => {
      this.showSkinPopup();
    });

    // 每日分享按钮
    const shareBtn = this.add.container(670, 220);
    const shareBg = this.add.graphics();
    shareBg.fillStyle(0xffffff, 0.3);
    shareBg.fillRoundedRect(-40, -50, 80, 100, 15);
    const shareText = this.add.text(0, 0, '📤\n分享', {
      fontSize: '24px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      align: 'center',
    }).setOrigin(0.5);
    shareBtn.add([shareBg, shareText]);
    shareBtn.setSize(80, 100);
    shareBtn.setInteractive();
    shareBtn.on('pointerdown', () => {
      this.showSharePopup();
    });

    // 签到按钮
    const signBtn = this.add.container(670, 360);
    const signBg = this.add.graphics();
    signBg.fillStyle(0xffffff, 0.3);
    signBg.fillRoundedRect(-40, -50, 80, 100, 15);
    const signText = this.add.text(0, 0, '📅\n签到', {
      fontSize: '24px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      align: 'center',
    }).setOrigin(0.5);
    signBtn.add([signBg, signText]);
    signBtn.setSize(80, 100);
    signBtn.setInteractive();
    signBtn.on('pointerdown', () => {
      this.showSignInPopup();
    });
  }

  private addCharacter(): void {
    const hero = this.add.image(375, 450, 'hero').setScale(1.5);
    this.tweens.add({
      targets: hero,
      y: 460,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  private addLevelInfo(): void {
    const panel = this.add.graphics();
    panel.fillStyle(0x3a3a3a, 0.9);
    panel.fillRect(0, 560, 750, 120);

    this.add.text(375, 590, `词库:${PlayerData.currentCategory}`, {
      fontSize: '40px',
      fontFamily: 'Arial, sans-serif',
      color: '#ffffff',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.levelText = this.add.text(375, 640, `关卡 ${this.selectedLevel}`, {
      fontSize: '36px',
      fontFamily: 'Arial, sans-serif',
      color: '#ffd700',
    }).setOrigin(0.5);
  }

  private addLevelPath(): void {
    const startX = 150;
    const gap = 150;
    const y = 730;

    this.levelNodes = [];

    for (let i = 0; i < 4; i++) {
      const levelId = i + 1;
      const isUnlocked = PlayerData.unlockedLevels.includes(levelId);
      const isCurrent = levelId === this.selectedLevel;
      const isBoss = i === 3;

      const container = this.add.container(startX + i * gap, y);

      let texture: string;
      if (isBoss) texture = 'node_boss';
      else if (isCurrent) texture = 'node_current';
      else if (isUnlocked) texture = 'node_clear';
      else texture = 'node_current';

      const node = this.add.image(0, 0, texture).setScale(1);
      container.add(node);

      // 入场弹跳动画
      container.setScale(0);
      this.tweens.add({
        targets: container,
        scaleX: 1,
        scaleY: 1,
        duration: 320,
        delay: i * 100,
        ease: 'Back.easeOut',
      });

      if (!isBoss) {
        const numText = this.add.text(0, 5, `${levelId}`, {
          fontSize: '32px',
          fontFamily: 'Arial, sans-serif',
          color: '#ffffff',
          fontStyle: 'bold',
        }).setOrigin(0.5);
        container.add(numText);

        if (isUnlocked && !isCurrent) {
          const check = this.add.text(20, 30, '✓', {
            fontSize: '20px',
            fontFamily: 'Arial, sans-serif',
            color: '#44cc44',
            fontStyle: 'bold',
          }).setOrigin(0.5);
          container.add(check);
        }
      } else {
        const bossText = this.add.text(0, 0, 'BOSS', {
          fontSize: '18px',
          fontFamily: 'Arial, sans-serif',
          color: '#ffffff',
          fontStyle: 'bold',
        }).setOrigin(0.5);
        container.add(bossText);
      }

      if (i > 0) {
        const dotX = startX + (i - 0.5) * gap;
        this.add.circle(dotX, y, 6, 0x888888);
      }

      if (isUnlocked) {
        container.setSize(80, 80);
        container.setInteractive();
        container.on('pointerdown', () => {
          this.selectedLevel = levelId;
          PlayerData.setCurrentLevel(levelId);
          this.updateLevelDisplay();
        });
      } else {
        node.setAlpha(0.4);
      }

      this.levelNodes.push(container);
    }
  }

  private updateLevelDisplay(): void {
    this.levelText.setText(`关卡 ${this.selectedLevel}`);
    this.levelNodes.forEach((container, index) => {
      const levelId = index + 1;
      const isCurrent = levelId === this.selectedLevel;
      const node = container.list[0] as Phaser.GameObjects.Image;

      if (isCurrent && levelId !== 4) {
        node.setTexture('node_current');
        this.tweens.add({
          targets: container,
          scaleX: 1.1,
          scaleY: 1.1,
          duration: 200,
          yoyo: true,
        });
      } else if (PlayerData.unlockedLevels.includes(levelId) && levelId !== 4) {
        node.setTexture('node_clear');
      }
    });
  }

  private addStartButton(): void {
    const btnContainer = this.add.container(375, 880);
    const btnBg = this.add.image(0, 0, 'btn_yellow');
    const btnText = this.add.text(0, 0, '开始', {
      fontSize: '48px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c2e00',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    btnContainer.add([btnBg, btnText]);
    btnContainer.setSize(300, 80);
    btnContainer.setInteractive();

    btnContainer.on('pointerover', () => {
      btnContainer.setScale(1.05);
    });
    btnContainer.on('pointerout', () => {
      btnContainer.setScale(1);
    });
    btnContainer.on('pointerdown', () => {
      this.tweens.add({
        targets: btnContainer,
        scaleX: 0.95,
        scaleY: 0.95,
        duration: 100,
        yoyo: true,
        onComplete: () => {
          const level = Levels.find((l) => l.id === this.selectedLevel);
          if (level) {
            this.scene.start('GameScene', { level });
          }
        },
      });
    });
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

  private checkSignIn(): void {
    const today = new Date().toISOString().split('T')[0];
    if (PlayerData.lastSignIn !== today) {
      // 可以在这里显示签到提示红点
    }
  }

  private showSignInPopup(): void {
    const result = PlayerData.doSignIn();
    this.showPopup(result.success ? `签到成功！\n获得 ${result.reward} 金币` : '今日已签到');
  }

  private showSharePopup(): void {
    this.showPopup('分享功能\n分享给好友获得金币！');
  }

  private showSkinPopup(): void {
    this.showPopup('皮肤系统\n当前皮肤: ' + PlayerData.currentSkin);
  }

  private showSettingsPopup(): void {
    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.5);
    overlay.fillRect(0, 0, 750, 1334);

    const popup = this.add.container(375, 667);
    const bg = this.add.image(0, 0, 'popup_bg');
    const title = this.add.text(0, -120, '设置', {
      fontSize: '40px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    const resetBtn = this.add.container(0, 0);
    const resetBg = this.add.image(0, 0, 'btn_yellow').setScale(0.6);
    const resetText = this.add.text(0, 0, '重置进度', {
      fontSize: '28px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c2e00',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    resetBtn.add([resetBg, resetText]);
    resetBtn.setSize(180, 48);
    resetBtn.setInteractive();
    resetBtn.on('pointerdown', () => {
      PlayerData.reset();
      this.scene.restart();
    });

    const closeBtn = this.add.text(200, -160, '✕', {
      fontSize: '36px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
    }).setOrigin(0.5);
    closeBtn.setInteractive();
    closeBtn.on('pointerdown', () => {
      overlay.destroy();
      popup.destroy();
    });

    popup.add([bg, title, resetBtn, closeBtn]);
    popup.setDepth(1000);
    overlay.setDepth(999);
  }

  private showPopup(text: string): void {
    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.5);
    overlay.fillRect(0, 0, 750, 1334);

    const popup = this.add.container(375, 667);
    const bg = this.add.image(0, 0, 'popup_bg').setScale(0.8);
    const content = this.add.text(0, 0, text, {
      fontSize: '32px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      align: 'center',
    }).setOrigin(0.5);
    popup.add([bg, content]);
    popup.setDepth(1000);
    overlay.setDepth(999);

    this.time.delayedCall(1500, () => {
      overlay.destroy();
      popup.destroy();
    });
  }
}
