import Phaser from 'phaser';
import { Theme, SHADOW } from '../game/Theme.ts';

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
    this.createBackground();
    this.createTiles();
    this.createButtonsAndPanels();
    this.createIcons();
    this.createNodes();
    this.createCharacters();
    this.createDecorations();
  }

  // 渐变主背景
  private createBackground(): void {
    const g = this.make.graphics({ x: 0, y: 0 });
    this.drawVerticalGradient(g, 0, 0, 750, 1334, Theme.bgTop, Theme.bgBottom);
    g.generateTexture('bg_main', 750, 1334);
    g.destroy();
  }

  // 字块：带立体厚度、顶部高光、描边
  private createTiles(): void {
    this.createHexTile('hex_blue', Theme.tileBlue, Theme.tileBlueLight, 0x2f5570, 0xffffff);
    this.createHexTile('hex_yellow', Theme.tileYellow, Theme.tileYellowLight, 0xb87d0a, 0xffffff);
    this.createHexTile('hex_green', Theme.tileGreen, Theme.tileGreenLight, 0x3d743d, 0xffffff);
    this.createHexTile('hex_red', Theme.tileRed, Theme.tileRedLight, 0x8f3535, 0xffffff);

    // 炸弹
    const gBomb = this.make.graphics({ x: 0, y: 0 });
    gBomb.fillStyle(SHADOW, 0.25);
    gBomb.fillCircle(27, 28, 21);
    gBomb.fillStyle(0x3a3a3a, 1);
    gBomb.fillCircle(25, 25, 20);
    gBomb.fillStyle(0x555555, 1);
    gBomb.fillCircle(20, 19, 8);
    gBomb.fillStyle(0xffcc00, 1);
    gBomb.fillRect(22, 0, 6, 12);
    gBomb.fillStyle(0xff6600, 1);
    gBomb.fillCircle(25, 2, 3);
    gBomb.lineStyle(2, 0xffffff, 0.7);
    gBomb.strokeCircle(25, 25, 20);
    gBomb.generateTexture('bomb', 52, 52);
    gBomb.destroy();

    // 爆炸
    const gExplosion = this.make.graphics({ x: 0, y: 0 });
    for (let i = 0; i < 14; i++) {
      const angle = (i / 14) * Math.PI * 2;
      const len = 16 + Math.random() * 22;
      gExplosion.fillStyle(i % 2 === 0 ? 0xffaa00 : 0xff6600, 0.85);
      gExplosion.fillCircle(40 + Math.cos(angle) * len, 40 + Math.sin(angle) * len, 9 + Math.random() * 9);
    }
    gExplosion.fillStyle(0xffdd33, 1);
    gExplosion.fillCircle(40, 40, 18);
    gExplosion.fillStyle(0xffffff, 0.9);
    gExplosion.fillCircle(40, 40, 8);
    gExplosion.generateTexture('explosion', 80, 80);
    gExplosion.destroy();
  }

  private createButtonsAndPanels(): void {
    // 黄色大按钮：投影 + 渐变层次 + 高光 + 描边
    const gBtn = this.make.graphics({ x: 0, y: 0 });
    gBtn.fillStyle(SHADOW, 0.2);
    gBtn.fillRoundedRect(0, 10, 300, 80, 40);
    gBtn.fillStyle(Theme.btnMainDark, 1);
    gBtn.fillRoundedRect(0, 0, 300, 80, 40);
    gBtn.fillStyle(Theme.btnMain, 1);
    gBtn.fillRoundedRect(3, 3, 294, 72, 36);
    gBtn.fillStyle(Theme.btnMainLight, 1);
    gBtn.fillRoundedRect(8, 5, 284, 30, 22);
    gBtn.lineStyle(4, Theme.btnMainDark, 1);
    gBtn.strokeRoundedRect(0, 0, 300, 80, 40);
    gBtn.generateTexture('btn_yellow', 300, 80);
    gBtn.destroy();

    // 弹窗底板：投影 + 顶部高光 + 描边
    const gPopup = this.make.graphics({ x: 0, y: 0 });
    gPopup.fillStyle(SHADOW, 0.25);
    gPopup.fillRoundedRect(8, 12, 500, 400, 24);
    gPopup.fillStyle(Theme.panelLight, 1);
    gPopup.fillRoundedRect(0, 0, 500, 400, 24);
    gPopup.fillStyle(0xffffff, 0.5);
    gPopup.fillRoundedRect(12, 8, 476, 22, 12);
    gPopup.lineStyle(5, Theme.border, 1);
    gPopup.strokeRoundedRect(0, 0, 500, 400, 24);
    gPopup.generateTexture('popup_bg', 500, 400);
    gPopup.destroy();
  }

  private createIcons(): void {
    // 金币
    const gCoin = this.make.graphics({ x: 0, y: 0 });
    gCoin.fillStyle(SHADOW, 0.25);
    gCoin.fillCircle(18, 18, 15);
    gCoin.fillStyle(0xc89000, 1);
    gCoin.fillCircle(16, 16, 15);
    gCoin.fillStyle(Theme.coin, 1);
    gCoin.fillCircle(16, 14, 13);
    gCoin.fillStyle(0xfff0a0, 0.85);
    gCoin.fillCircle(11, 9, 4);
    gCoin.fillStyle(0xffffff, 1);
    this.drawStar(gCoin, 16, 14, 5, 8, 4);
    gCoin.fillPath();
    gCoin.generateTexture('coin', 34, 34);
    gCoin.destroy();

    // 血条背景
    const gHpBg = this.make.graphics({ x: 0, y: 0 });
    gHpBg.fillStyle(0x2b2b2b, 0.9);
    gHpBg.fillRoundedRect(0, 0, 200, 16, 8);
    gHpBg.lineStyle(2, 0xffffff, 0.35);
    gHpBg.strokeRoundedRect(0, 0, 200, 16, 8);
    gHpBg.generateTexture('hp_bg', 200, 16);
    gHpBg.destroy();

    // 血条填充
    const gHpFill = this.make.graphics({ x: 0, y: 0 });
    gHpFill.fillStyle(Theme.hpGreen, 1);
    gHpFill.fillRoundedRect(0, 0, 200, 16, 8);
    gHpFill.fillStyle(0xffffff, 0.35);
    gHpFill.fillRoundedRect(0, 0, 200, 8, 4);
    gHpFill.generateTexture('hp_fill', 200, 16);
    gHpFill.destroy();

    // 星星
    const gStar = this.make.graphics({ x: 0, y: 0 });
    gStar.fillStyle(0xffb300, 1);
    this.drawStar(gStar, 16, 18, 5, 15, 7);
    gStar.fillPath();
    gStar.fillStyle(0xffd700, 1);
    this.drawStar(gStar, 16, 15, 5, 13, 6);
    gStar.fillPath();
    gStar.fillStyle(0xffffff, 0.8);
    gStar.fillCircle(12, 11, 3);
    gStar.generateTexture('star', 32, 32);
    gStar.destroy();
  }

  private createNodes(): void {
    // 已完成节点
    this.createHexNode('node_clear', Theme.tileBlue, 0x44cc44);
    // 当前节点
    this.createHexNode('node_current', Theme.tileYellow, 0xffffff);

    // BOSS 节点
    const gNodeBoss = this.make.graphics({ x: 0, y: 0 });
    gNodeBoss.fillStyle(SHADOW, 0.25);
    gNodeBoss.fillRoundedRect(5, 9, 70, 70, 14);
    gNodeBoss.fillStyle(0x8f1f1f, 1);
    gNodeBoss.fillRoundedRect(5, 5, 70, 70, 14);
    gNodeBoss.fillStyle(0xcc3333, 1);
    gNodeBoss.fillRoundedRect(7, 7, 66, 66, 12);
    gNodeBoss.lineStyle(3, 0xffffff, 0.9);
    gNodeBoss.strokeRoundedRect(5, 5, 70, 70, 14);
    gNodeBoss.fillStyle(0xffffff, 1);
    gNodeBoss.fillTriangle(40, 12, 34, 24, 46, 24);
    gNodeBoss.fillTriangle(24, 12, 18, 24, 30, 24);
    gNodeBoss.fillTriangle(56, 12, 50, 24, 62, 24);
    gNodeBoss.generateTexture('node_boss', 80, 80);
    gNodeBoss.destroy();
  }

  private createCharacters(): void {
    this.createMonster();
    this.createBoss();
    this.createHero();
  }

  private createMonster(): void {
    const g = this.make.graphics({ x: 0, y: 0 });
    // 身体底部阴影
    g.fillStyle(0x2f7a2f, 1);
    g.fillCircle(60, 68, 50);
    // 身体
    g.fillStyle(0x66cc66, 1);
    g.fillCircle(60, 60, 50);
    // 肚皮高光
    g.fillStyle(0xa0e0a0, 1);
    g.fillCircle(60, 72, 30);
    // 眼睛白
    g.fillStyle(0xffffff, 1);
    g.fillCircle(44, 48, 13);
    g.fillCircle(76, 48, 13);
    // 眼睛
    g.fillStyle(0x1a1a1a, 1);
    g.fillCircle(46, 48, 6);
    g.fillCircle(74, 48, 6);
    // 眼睛高光
    g.fillStyle(0xffffff, 1);
    g.fillCircle(48, 46, 2);
    g.fillCircle(72, 46, 2);
    // 嘴巴
    g.fillStyle(0x8f1f1f, 1);
    g.fillTriangle(52, 66, 68, 66, 60, 74);
    // 腮红
    g.fillStyle(0xff9999, 0.6);
    g.fillCircle(36, 60, 6);
    g.fillCircle(84, 60, 6);
    // 角
    g.fillStyle(0x44aa44, 1);
    g.fillTriangle(18, 28, 8, 46, 28, 38);
    g.fillTriangle(102, 28, 112, 46, 92, 38);
    g.generateTexture('monster_normal', 120, 120);
    g.destroy();
  }

  private createBoss(): void {
    const g = this.make.graphics({ x: 0, y: 0 });
    // 身体底部阴影
    g.fillStyle(0x7a1414, 1);
    g.fillCircle(70, 78, 60);
    // 身体
    g.fillStyle(0xcc3333, 1);
    g.fillCircle(70, 70, 60);
    // 肚皮高光
    g.fillStyle(0xe07070, 1);
    g.fillCircle(70, 86, 36);
    // 眼睛白
    g.fillStyle(0xffffff, 1);
    g.fillCircle(50, 58, 16);
    g.fillCircle(90, 58, 16);
    // 眼睛
    g.fillStyle(0x1a1a1a, 1);
    g.fillCircle(52, 58, 7);
    g.fillCircle(88, 58, 7);
    g.fillStyle(0xffffff, 1);
    g.fillCircle(54, 55, 2);
    g.fillCircle(86, 55, 2);
    // 嘴
    g.fillStyle(0x330000, 1);
    g.fillTriangle(58, 84, 82, 84, 70, 96);
    // 角
    g.fillStyle(0x8b0000, 1);
    g.fillTriangle(28, 28, 16, 54, 40, 44);
    g.fillTriangle(112, 28, 124, 54, 100, 44);
    g.generateTexture('monster_boss', 140, 140);
    g.destroy();
  }

  private createHero(): void {
    const g = this.make.graphics({ x: 0, y: 0 });
    // 腿
    g.fillStyle(0x4a6da8, 1);
    g.fillRoundedRect(48, 92, 16, 22, 6);
    g.fillRoundedRect(68, 92, 16, 22, 6);
    // 身体
    g.fillStyle(0xe6a800, 1);
    g.fillRoundedRect(38, 48, 52, 52, 12);
    // 身体高光
    g.fillStyle(0xffd94d, 0.7);
    g.fillRoundedRect(44, 52, 40, 20, 10);
    // 手臂
    g.fillStyle(0xffccaa, 1);
    g.fillCircle(34, 58, 8);
    g.fillCircle(96, 58, 8);
    // 头
    g.fillStyle(0xffd0b0, 1);
    g.fillCircle(64, 34, 27);
    // 腮红
    g.fillStyle(0xff9999, 0.6);
    g.fillCircle(50, 42, 6);
    g.fillCircle(78, 42, 6);
    // 眼睛
    g.fillStyle(0xffffff, 1);
    g.fillCircle(55, 32, 8);
    g.fillCircle(73, 32, 8);
    g.fillStyle(0x1a1a1a, 1);
    g.fillCircle(57, 33, 4);
    g.fillCircle(71, 33, 4);
    // 嘴
    g.fillStyle(0xd9822b, 1);
    g.fillCircle(64, 44, 4);
    // 帽子
    g.fillStyle(0x8b5a2b, 1);
    g.fillRoundedRect(30, 4, 68, 22, 9);
    g.fillStyle(0x6b3f1a, 1);
    g.fillRect(24, 24, 80, 8);
    // 火箭筒
    g.fillStyle(0xcc3333, 1);
    g.fillRoundedRect(88, 40, 52, 20, 6);
    g.fillStyle(0x8f1f1f, 1);
    g.fillRoundedRect(88, 40, 52, 8, 4);
    g.fillStyle(0x3366aa, 1);
    g.fillRoundedRect(128, 34, 18, 32, 6);
    g.generateTexture('hero', 150, 118);
    g.destroy();
  }

  private createDecorations(): void {
    const gGrass = this.make.graphics({ x: 0, y: 0 });
    for (let i = 0; i < 6; i++) {
      const x = 16 + Math.random() * 68;
      const h = 16 + Math.random() * 22;
      gGrass.fillStyle(0x6db84f, 0.55);
      gGrass.fillTriangle(x, 80, x - 9, 80 - h, x + 9, 80 - h);
    }
    gGrass.generateTexture('deco_grass', 100, 80);
    gGrass.destroy();

    const gRock = this.make.graphics({ x: 0, y: 0 });
    gRock.fillStyle(0x8a8a8a, 0.6);
    gRock.fillEllipse(40, 52, 52, 34);
    gRock.fillStyle(0xa8a8a8, 0.5);
    gRock.fillEllipse(34, 44, 24, 14);
    gRock.fillStyle(0x9a9a9a, 0.5);
    gRock.fillEllipse(72, 60, 28, 18);
    gRock.generateTexture('deco_rock', 100, 80);
    gRock.destroy();
  }

  // 立体六边形字块
  private createHexTile(key: string, main: number, light: number, dark: number, border: number): void {
    const g = this.make.graphics({ x: 0, y: 0 });
    // 底部厚度
    g.fillStyle(dark, 1);
    this.drawHexagon(g, 60, 66, 55);
    g.fillPath();
    // 主体
    g.fillStyle(main, 1);
    this.drawHexagon(g, 60, 60, 55);
    g.fillPath();
    // 顶部高光
    g.fillStyle(light, 0.9);
    this.drawHexagon(g, 60, 48, 40);
    g.fillPath();
    // 描边
    g.lineStyle(5, border, 0.9);
    this.drawHexagon(g, 60, 60, 55);
    g.strokePath();
    g.generateTexture(key, 120, 120);
    g.destroy();
  }

  // 立体六边形关卡节点
  private createHexNode(key: string, main: number, checkColor: number): void {
    const g = this.make.graphics({ x: 0, y: 0 });
    g.fillStyle(SHADOW, 0.2);
    this.drawHexagon(g, 40, 45, 36);
    g.fillPath();
    g.fillStyle(main, 1);
    this.drawHexagon(g, 40, 40, 36);
    g.fillPath();
    g.lineStyle(4, 0xffffff, 0.9);
    this.drawHexagon(g, 40, 40, 36);
    g.strokePath();
    if (key === 'node_clear') {
      g.fillStyle(checkColor, 1);
      g.fillCircle(58, 58, 11);
      g.fillStyle(0xffffff, 1);
      g.lineStyle(3, 0xffffff, 1);
      g.lineBetween(53, 58, 57, 62);
      g.lineBetween(57, 62, 63, 54);
    }
    g.generateTexture(key, 80, 80);
    g.destroy();
  }

  // 垂直渐变
  private drawVerticalGradient(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number, h: number, topColor: number, bottomColor: number): void {
    const steps = Math.max(2, Math.floor(h / 4));
    const stepH = h / steps;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      g.fillStyle(this.lerpColor(topColor, bottomColor, t), 1);
      g.fillRect(x, y + i * stepH, w, stepH + 1);
    }
  }

  private lerpColor(c1: number, c2: number, t: number): number {
    const r1 = (c1 >> 16) & 0xff;
    const g1 = (c1 >> 8) & 0xff;
    const b1 = c1 & 0xff;
    const r2 = (c2 >> 16) & 0xff;
    const g2 = (c2 >> 8) & 0xff;
    const b2 = c2 & 0xff;
    const r = Math.round(r1 + (r2 - r1) * t);
    const gg = Math.round(g1 + (g2 - g1) * t);
    const b = Math.round(b1 + (b2 - b1) * t);
    return (r << 16) | (gg << 8) | b;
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
