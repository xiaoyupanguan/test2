import Phaser from 'phaser';
import { PlayerData } from '../systems/PlayerData.ts';

export class EnhanceScene extends Phaser.Scene {
  constructor() {
    super({ key: 'EnhanceScene' });
  }

  create(): void {
    this.addBackground();
    this.addHeader();
    this.addEnhanceList();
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

    this.add.text(375, 60, '强化', {
      fontSize: '40px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    // 金币显示
    this.add.image(650, 60, 'coin').setScale(1);
    this.add.text(620, 60, `${PlayerData.coins}`, {
      fontSize: '28px',
      fontFamily: 'Arial, sans-serif',
      color: '#5c4033',
      fontStyle: 'bold',
    }).setOrigin(1, 0.5);
  }

  private addEnhanceList(): void {
    const enhancements = [
      { key: 'damage', name: '攻击强化', desc: '提升炸弹伤害', baseCost: 50 },
      { key: 'coinBonus', name: '金币加成', desc: '过关获得金币增加', baseCost: 50 },
      { key: 'timeBonus', name: '时间延长', desc: '增加关卡可用时间', baseCost: 50 },
    ];

    const startY = 180;
    const itemHeight = 140;

    enhancements.forEach((enh, index) => {
      const level = PlayerData.getEnhancementLevel(enh.key);
      const cost = enh.baseCost + level * 20;
      const y = startY + index * itemHeight;

      const container = this.add.container(375, y);

      const bg = this.add.graphics();
      bg.fillStyle(0xffffff, 0.6);
      bg.fillRoundedRect(-320, -55, 640, 110, 15);
      container.add(bg);

      const nameText = this.add.text(-280, -20, enh.name, {
        fontSize: '30px',
        fontFamily: 'Arial, sans-serif',
        color: '#5c4033',
        fontStyle: 'bold',
      }).setOrigin(0, 0.5);

      const descText = this.add.text(-280, 20, `${enh.desc} (Lv.${level})`, {
        fontSize: '22px',
        fontFamily: 'Arial, sans-serif',
        color: '#888888',
      }).setOrigin(0, 0.5);

      const upgradeBtn = this.add.container(200, 0);
      const btnBg = this.add.graphics();
      const canAfford = PlayerData.coins >= cost;
      btnBg.fillStyle(canAfford ? 0xffaa00 : 0xaaaaaa, 1);
      btnBg.fillRoundedRect(-70, -30, 140, 60, 12);
      const btnText = this.add.text(0, 0, `${cost}💰`, {
        fontSize: '24px',
        fontFamily: 'Arial, sans-serif',
        color: '#5c2e00',
        fontStyle: 'bold',
      }).setOrigin(0.5);
      upgradeBtn.add([btnBg, btnText]);
      upgradeBtn.setSize(140, 60);
      upgradeBtn.setInteractive();

      if (canAfford) {
        upgradeBtn.on('pointerdown', () => {
          if (PlayerData.spendCoins(cost)) {
            PlayerData.upgradeEnhancement(enh.key);
            this.scene.restart();
          }
        });
      }

      container.add([nameText, descText, upgradeBtn]);
      container.setSize(640, 110);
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
      { key: '背包', scene: 'BackpackScene', icon: '🎒' },
      { key: '强化', scene: 'EnhanceScene', icon: '🔨', active: true },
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
