// 统一配色系统：暖色糖果风，保证全场景视觉一致
export const Theme = {
  // 背景
  bgTop: 0xfff8e7,
  bgBottom: 0xe8d5b0,
  bgBase: 0xf2e6c8,

  // 面板与描边
  panelDark: 0x5c4033,
  panelLight: 0xf7f1e0,
  border: 0x5c4033,
  borderSoft: 0xa0846b,

  // 按钮
  btnMain: 0xffc107,
  btnMainLight: 0xffe082,
  btnMainDark: 0xff8f00,
  btnText: 0x5c2e00,

  // 字块
  tileBlue: 0x4a7c9b,
  tileBlueLight: 0x7fb3d3,
  tileYellow: 0xf4b41a,
  tileYellowLight: 0xffd94d,
  tileGreen: 0x5da65d,
  tileGreenLight: 0x86cf86,
  tileRed: 0xc94c4c,
  tileRedLight: 0xe88282,

  // 文字
  textDark: 0x5c4033,
  textLight: 0xffffff,
  textMuted: 0x9a8b78,

  // 强调色
  accent: 0xffaa00,
  coin: 0xffd700,
  hpGreen: 0x44cc44,
  hpYellow: 0xffaa00,
  hpRed: 0xff4444,
} as const;

// 通用投影颜色（半透明黑）
export const SHADOW = 0x000000;
