import Phaser from 'phaser';
import { BootScene } from '../scenes/BootScene.ts';
import { MainMenuScene } from '../scenes/MainMenuScene.ts';
import { GameScene } from '../scenes/GameScene.ts';
import { WordLibScene } from '../scenes/WordLibScene.ts';
import { BackpackScene } from '../scenes/BackpackScene.ts';
import { EnhanceScene } from '../scenes/EnhanceScene.ts';

export const GameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 750,
  height: 1334,
  parent: 'game-container',
  backgroundColor: '#d4c4a8',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, MainMenuScene, GameScene, WordLibScene, BackpackScene, EnhanceScene],
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 },
      debug: false,
    },
  },
};
