import Phaser from 'phaser';
import { PlayerData } from '../systems/PlayerData.ts';

export class BackpackScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BackpackScene' });
  }

  create(): void {
    this.addBackground();
    this.addHeader();
    this.addItemList();
    this.addBottomNav();
  }

  private addBackground(): void {
    const bg = this.add.graphics();
    bg.fillStyle(0xd4c4a8, 1);
    bg.fillRect(0, 0, 750, 1334);
  }

  private addHeader(): void {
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

    this.add.text(375, 60, '背包', {
      fontSize: '40px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      fontStyle: 'bold',
    }).setOrigin(0.5);
  }

  private addItemList(): void {
    const items = PlayerData.backpack;
    const keys = Object.keys(items).filter((k) => items[k] > 0);

    if (keys.length === 0) {
      this.add.text(375, 400, '背包是空的', {
        fontSize: '28px',
        fontFamily: 'Arial, sans-serif',
        color: '#888888',
      }).setOrigin(0.5);
      return;
    }

    const startY = 180;
    const itemHeight = 90;

    const itemNames: Record<string, string> = {
      hint: '提示卡',
      timeExt: '时间延长',
      bomb: '炸弹',
      shield: '护盾',
    };

    keys.forEach((key, index) => {
      const y = startY + index * itemHeight;
      const container = this.add.container(375, y);

      const bg = this.add.graphics();
      bg.fillStyle(0xffffff, 0.6);
      bg.fillRoundedRect(-300, -35, 600, 70, 12);
      container.add(bg);

      const name = this.add.text(-250, 0, itemNames[key] || key, {
        fontSize: '28px',
        fontFamily: 'Arial, sans-serif',
        color: '#5c4033',
      }).setOrigin(0, 0.5);

      const count = this.add.text(200, 0, `x${items[key]}`, {
        fontSize: '24px',
        fontFamily: 'Arial, sans-serif',
        color: '#ff6600',
        fontStyle: 'bold',
      }).setOrigin(0.5);

      container.add([name, count]);
      container.setSize(600, 70);
      container.setInteractive();
    });
  }

  private addBottomNav(): void {
    const navY = 1250;
    const panel = this.add.graphics();
    panel.fillStyle(0x5c4033, 1);
    panel.fillRect(0, navY - 40, 750, 124);

    const tabs = [
      { key: '词库', scene: 'WordLibScene', icon: '📖' },
      { key: '战斗', scene: 'MainMenuScene', icon: '⚔' },
      { key: '背包', scene: 'BackpackScene', icon: '🎒', active: true },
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
        this.scene.start(tab.scene);
      });
    });
  }
}
