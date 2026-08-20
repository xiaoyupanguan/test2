import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload(): void {
    this.createProceduralTextures();
  }

  create(): void {
    this.scene.start('MainMenuScene');
  }

  private createProceduralTextures(): void {
    // 字块底板 - 普通蓝色
    const gBlue = this.make.graphics({ x: 0, y: 0 });
    gBlue.fillStyle(0x4a7c9b, 1);
    this.drawHexagon(gBlue, 60, 60, 55);
    gBlue.fillPath();
    gBlue.lineStyle(4, 0x6ba3c7, 1);
    this.drawHexagon(gBlue, 60, 60, 55);
    gBlue.strokePath();
    gBlue.generateTexture('hex_blue', 120, 120);
    gBlue.destroy();

    // 字块底板 - 激活黄色
    const gYellow = this.make.graphics({ x: 0, y: 0 });
    gYellow.fillStyle(0xe6a822, 1);
    this.drawHexagon(gYellow, 60, 60, 55);
    gYellow.fillPath();
    gYellow.lineStyle(4, 0xffd700, 1);
    this.drawHexagon(gYellow, 60, 60, 55);
    gYellow.strokePath();
    gYellow.generateTexture('hex_yellow', 120, 120);
    gYellow.destroy();

    // 字块底板 - 正确绿色
    const gGreen = this.make.graphics({ x: 0, y: 0 });
    gGreen.fillStyle(0x5da65d, 1);
    this.drawHexagon(gGreen, 60, 60, 55);
    gGreen.fillPath();
    gGreen.lineStyle(4, 0x7dd87d, 1);
    this.drawHexagon(gGreen, 60, 60, 55);
    gGreen.strokePath();
    gGreen.generateTexture('hex_green', 120, 120);
    gGreen.destroy();

    // 字块底板 - 错误红色
    const gRed = this.make.graphics({ x: 0, y: 0 });
    gRed.fillStyle(0xc94c4c, 1);
    this.drawHexagon(gRed, 60, 60, 55);
    gRed.fillPath();
    gRed.lineStyle(4, 0xe87a7a, 1);
    this.drawHexagon(gRed, 60, 60, 55);
    gRed.strokePath();
    gRed.generateTexture('hex_red', 120, 120);
    gRed.destroy();

    // 炸弹
    const gBomb = this.make.graphics({ x: 0, y: 0 });
    gBomb.fillStyle(0x333333, 1);
    gBomb.fillCircle(25, 25, 20);
    gBomb.fillStyle(0xffcc00, 1);
    gBomb.fillRect(22, 0, 6, 10);
    gBomb.fillStyle(0xff6600, 1);
    gBomb.fillCircle(25, 2, 3);
    gBomb.lineStyle(2, 0xffffff, 1);
    gBomb.strokeCircle(25, 25, 20);
    gBomb.generateTexture('bomb', 50, 50);
    gBomb.destroy();

    // 爆炸
    const gExplosion = this.make.graphics({ x: 0, y: 0 });
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const len = 15 + Math.random() * 20;
      gExplosion.fillStyle(0xffaa00, 0.8);
      gExplosion.fillCircle(40 + Math.cos(angle) * len, 40 + Math.sin(angle) * len, 8 + Math.random() * 8);
    }
    gExplosion.fillStyle(0xffff00, 1);
    gExplosion.fillCircle(40, 40, 20);
    gExplosion.generateTexture('explosion', 80, 80);
    gExplosion.destroy();

    // 金币
    const gCoin = this.make.graphics({ x: 0, y: 0 });
    gCoin.fillStyle(0xffd700, 1);
    gCoin.fillCircle(16, 16, 14);
    gCoin.lineStyle(2, 0xffaa00, 1);
    gCoin.strokeCircle(16, 16, 14);
    gCoin.fillStyle(0xffffff, 1);
    this.drawStar(gCoin, 16, 16, 5, 8, 4);
    gCoin.fillPath();
    gCoin.generateTexture('coin', 32, 32);
    gCoin.destroy();

    // 血条背景
    const gHpBg = this.make.graphics({ x: 0, y: 0 });
    gHpBg.fillStyle(0x333333, 0.8);
    gHpBg.fillRoundedRect(0, 0, 200, 16, 8);
    gHpBg.generateTexture('hp_bg', 200, 16);
    gHpBg.destroy();

    // 血条填充
    const gHpFill = this.make.graphics({ x: 0, y: 0 });
    gHpFill.fillStyle(0x44cc44, 1);
    gHpFill.fillRoundedRect(0, 0, 200, 16, 8);
    gHpFill.generateTexture('hp_fill', 200, 16);
    gHpFill.destroy();

    // 关卡节点 - 已完成
    const gNodeClear = this.make.graphics({ x: 0, y: 0 });
    gNodeClear.fillStyle(0x4a7c9b, 1);
    this.drawHexagon(gNodeClear, 40, 40, 36);
    gNodeClear.fillPath();
    gNodeClear.lineStyle(3, 0xffffff, 1);
    this.drawHexagon(gNodeClear, 40, 40, 36);
    gNodeClear.strokePath();
    gNodeClear.fillStyle(0x44cc44, 1);
    gNodeClear.fillCircle(60, 60, 10);
    gNodeClear.generateTexture('node_clear', 80, 80);
    gNodeClear.destroy();

    // 关卡节点 - 当前
    const gNodeCurrent = this.make.graphics({ x: 0, y: 0 });
    gNodeCurrent.fillStyle(0xe6a822, 1);
    this.drawHexagon(gNodeCurrent, 40, 40, 36);
    gNodeCurrent.fillPath();
    gNodeCurrent.lineStyle(3, 0xffffff, 1);
    this.drawHexagon(gNodeCurrent, 40, 40, 36);
    gNodeCurrent.strokePath();
    gNodeCurrent.generateTexture('node_current', 80, 80);
    gNodeCurrent.destroy();

    // 关卡节点 - BOSS
    const gNodeBoss = this.make.graphics({ x: 0, y: 0 });
    gNodeBoss.fillStyle(0xcc3333, 1);
    gNodeBoss.fillRoundedRect(5, 5, 70, 70, 12);
    gNodeBoss.lineStyle(3, 0xffffff, 1);
    gNodeBoss.strokeRoundedRect(5, 5, 70, 70, 12);
    gNodeBoss.fillStyle(0xffffff, 1);
    gNodeBoss.fillTriangle(40, 10, 35, 20, 45, 20);
    gNodeBoss.fillTriangle(25, 10, 20, 20, 30, 20);
    gNodeBoss.fillTriangle(55, 10, 50, 20, 60, 20);
    gNodeBoss.generateTexture('node_boss', 80, 80);
    gNodeBoss.destroy();

    // 星星
    const gStar = this.make.graphics({ x: 0, y: 0 });
    gStar.fillStyle(0xffd700, 1);
    this.drawStar(gStar, 16, 16, 5, 14, 7);
    gStar.fillPath();
    gStar.generateTexture('star', 32, 32);
    gStar.destroy();

    // 按钮底板
    const gBtn = this.make.graphics({ x: 0, y: 0 });
    gBtn.fillStyle(0xffc107, 1);
    gBtn.fillRoundedRect(0, 0, 300, 80, 40);
    gBtn.lineStyle(4, 0xff8f00, 1);
    gBtn.strokeRoundedRect(0, 0, 300, 80, 40);
    gBtn.fillStyle(0xffffff, 0.4);
    gBtn.fillRoundedRect(10, 5, 280, 20, 10);
    gBtn.generateTexture('btn_yellow', 300, 80);
    gBtn.destroy();

    // 弹窗底板
    const gPopup = this.make.graphics({ x: 0, y: 0 });
    gPopup.fillStyle(0xf5f0e1, 1);
    gPopup.fillRoundedRect(0, 0, 500, 400, 20);
    gPopup.lineStyle(4, 0x5c4033, 1);
    gPopup.strokeRoundedRect(0, 0, 500, 400, 20);
    gPopup.generateTexture('popup_bg', 500, 400);
    gPopup.destroy();

    // 小怪物
    const gMonster = this.make.graphics({ x: 0, y: 0 });
    gMonster.fillStyle(0x66cc66, 1);
    gMonster.fillCircle(60, 60, 50);
    gMonster.fillStyle(0xffffff, 1);
    gMonster.fillCircle(45, 50, 12);
    gMonster.fillCircle(75, 50, 12);
    gMonster.fillStyle(0x000000, 1);
    gMonster.fillCircle(45, 50, 6);
    gMonster.fillCircle(75, 50, 6);
    gMonster.fillStyle(0xff4444, 1);
    gMonster.fillTriangle(55, 70, 45, 80, 65, 75);
    gMonster.fillTriangle(65, 75, 75, 80, 55, 70);
    gMonster.fillStyle(0x44aa44, 1);
    gMonster.fillTriangle(20, 30, 10, 50, 25, 40);
    gMonster.fillTriangle(100, 30, 110, 50, 95, 40);
    gMonster.generateTexture('monster_normal', 120, 120);
    gMonster.destroy();

    // BOSS怪物
    const gBoss = this.make.graphics({ x: 0, y: 0 });
    gBoss.fillStyle(0xcc3333, 1);
    gBoss.fillCircle(70, 70, 60);
    gBoss.fillStyle(0xffffff, 1);
    gBoss.fillCircle(50, 60, 15);
    gBoss.fillCircle(90, 60, 15);
    gBoss.fillStyle(0x000000, 1);
    gBoss.fillCircle(50, 60, 7);
    gBoss.fillCircle(90, 60, 7);
    gBoss.fillStyle(0x333333, 1);
    gBoss.fillTriangle(60, 85, 45, 100, 75, 95);
    gBoss.fillTriangle(80, 95, 95, 100, 65, 85);
    gBoss.fillStyle(0x8b0000, 1);
    gBoss.fillTriangle(30, 30, 20, 55, 40, 45);
    gBoss.fillTriangle(110, 30, 120, 55, 100, 45);
    gBoss.generateTexture('monster_boss', 140, 140);
    gBoss.destroy();

    // 主角
    const gHero = this.make.graphics({ x: 0, y: 0 });
    // 身体
    gHero.fillStyle(0xffcc00, 1);
    gHero.fillRoundedRect(35, 50, 50, 55, 10);
    // 头
    gHero.fillStyle(0xffccaa, 1);
    gHero.fillCircle(60, 35, 28);
    // 帽子
    gHero.fillStyle(0x8b5a2b, 1);
    gHero.fillRoundedRect(25, 5, 70, 25, 8);
    gHero.fillRect(20, 25, 80, 8);
    // 眼睛
    gHero.fillStyle(0x3366cc, 1);
    gHero.fillCircle(50, 35, 6);
    gHero.fillCircle(70, 35, 6);
    // 背包
    gHero.fillStyle(0xcc8833, 1);
    gHero.fillRoundedRect(10, 45, 25, 40, 8);
    // 火箭筒
    gHero.fillStyle(0xcc3333, 1);
    gHero.fillRoundedRect(75, 35, 50, 20, 5);
    gHero.fillStyle(0x3366aa, 1);
    gHero.fillRoundedRect(115, 30, 20, 30, 5);
    gHero.generateTexture('hero', 140, 120);
    gHero.destroy();

    // 草地装饰
    const gGrass = this.make.graphics({ x: 0, y: 0 });
    gGrass.fillStyle(0x66aa44, 0.6);
    for (let i = 0; i < 5; i++) {
      const x = 20 + Math.random() * 60;
      const h = 15 + Math.random() * 20;
      gGrass.fillTriangle(x, 80, x - 8, 80 - h, x + 8, 80 - h);
    }
    gGrass.generateTexture('deco_grass', 100, 80);
    gGrass.destroy();

    // 石头装饰
    const gRock = this.make.graphics({ x: 0, y: 0 });
    gRock.fillStyle(0x999999, 0.7);
    gRock.fillEllipse(40, 50, 50, 35);
    gRock.fillStyle(0xaaaaaa, 0.5);
    gRock.fillEllipse(70, 60, 30, 20);
    gRock.generateTexture('deco_rock', 100, 80);
    gRock.destroy();
  }

  private drawHexagon(g: Phaser.GameObjects.Graphics, cx: number, cy: number, r: number): void {
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 - Math.PI / 6;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) {
        g.moveTo(x, y);
      } else {
        g.lineTo(x, y);
      }
    }
    g.closePath();
  }

  private drawStar(g: Phaser.GameObjects.Graphics, cx: number, cy: number, points: number, outerR: number, innerR: number): void {
    for (let i = 0; i < points * 2; i++) {
      const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? outerR : innerR;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) {
        g.moveTo(x, y);
      } else {
        g.lineTo(x, y);
      }
    }
    g.closePath();
  }
}
