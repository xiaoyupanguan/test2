import Phaser from 'phaser';
import { PlayerData } from '../systems/PlayerData.ts';
import { getAllCategories } from '../data/WordLib.ts';

export class WordLibScene extends Phaser.Scene {
  constructor() {
    super({ key: 'WordLibScene' });
  }

  create(): void {
    this.addBackground();
    this.addHeader();
    this.addCategoryList();
    this.addBottomNav();
  }

  private addBackground(): void {
    const bg = this.add.graphics();
    bg.fillStyle(0xd4c4a8, 1);
    bg.fillRect(0, 0, 750, 1334);
  }

  private addHeader(): void {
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

    // 标题
    this.add.text(375, 60, '词库', {
      fontSize: '40px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      fontStyle: 'bold',
    }).setOrigin(0.5);
  }

  private addCategoryList(): void {
    const categories = getAllCategories();
    const startY = 180;
    const itemHeight = 100;

    categories.forEach((category, index) => {
      const y = startY + index * itemHeight;
      const container = this.add.container(375, y);

      const bg = this.add.graphics();
      bg.fillStyle(0xffffff, 0.6);
      bg.fillRoundedRect(-300, -40, 600, 80, 15);
      if (category === PlayerData.currentCategory) {
        bg.lineStyle(3, 0xffaa00, 1);
        bg.strokeRoundedRect(-300, -40, 600, 80, 15);
      }
      container.add(bg);

      const label = this.add.text(-250, 0, category, {
        fontSize: '32px',
        fontFamily: 'Arial, sans-serif',
        color: '#5c4033',
        fontStyle: 'bold',
      }).setOrigin(0, 0.5);

      const status = this.add.text(200, 0, category === PlayerData.currentCategory ? '使用中' : '选择', {
        fontSize: '24px',
        fontFamily: 'Arial, sans-serif',
        color: category === PlayerData.currentCategory ? '#ffaa00' : '#888888',
      }).setOrigin(0.5);

      container.add([label, status]);
      container.setSize(600, 80);
      container.setInteractive();

      container.on('pointerover', () => {
        container.setScale(1.02);
      });
      container.on('pointerout', () => {
        container.setScale(1);
      });
      container.on('pointerdown', () => {
        PlayerData.setCurrentCategory(category);
        this.scene.restart();
      });
    });
  }

  private addBottomNav(): void {
    const navY = 1250;
    const panel = this.add.graphics();
    panel.fillStyle(0x5c4033, 1);
    panel.fillRect(0, navY - 40, 750, 124);

    const tabs = [
      { key: '词库', scene: 'WordLibScene', icon: '📖', active: true },
      { key: '战斗', scene: 'MainMenuScene', icon: '⚔' },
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
        this.scene.start(tab.scene);
      });
    });
  }
}
