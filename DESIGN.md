---
name: "摸鱼办 · 日历与工具"
description: "采用 Apple 平台的导航、分组列表与系统排版，支持深浅外观和移动端安全区域。"
colors:
  background: "#f5f5f7"
  foreground: "#1d1d1f"
  card: "#ffffff"
  card-foreground: "#1d1d1f"
  popover: "#ffffff"
  popover-foreground: "#1d1d1f"
  primary: "#0068d7"
  primary-foreground: "#ffffff"
  secondary: "#ecedf2"
  secondary-foreground: "#262629"
  muted: "#ecedf2"
  muted-foreground: "#63636c"
  accent: "#e6f1ff"
  accent-foreground: "#0058ba"
  destructive: "#c62428"
  destructive-foreground: "#ffffff"
  border: "#e3e4e9"
  input: "#c9cbd3"
  ring: "#007aff"
  success: "#188348"
  warning: "#9b5c00"
  link: "#0066cc"
  dark-background: "#101013"
  dark-foreground: "#f5f5f7"
  dark-card: "#1c1c1f"
  dark-card-foreground: "#f5f5f7"
  dark-popover: "#29292c"
  dark-popover-foreground: "#f5f5f7"
  dark-primary: "#64aeff"
  dark-primary-foreground: "#051d35"
  dark-secondary: "#303035"
  dark-secondary-foreground: "#f5f5f7"
  dark-muted: "#2b2b30"
  dark-muted-foreground: "#aeafb9"
  dark-accent: "#183755"
  dark-accent-foreground: "#b2d6ff"
  dark-destructive: "#ff726b"
  dark-destructive-foreground: "#20090a"
  dark-border: "#353539"
  dark-input: "#56565b"
  dark-ring: "#64aeff"
  dark-success: "#57d685"
  dark-warning: "#ffb340"
  dark-link: "#72b8ff"
typography:
  sans: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif'
  mono: 'ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace'
---

# 摸鱼办设计规范

- **导航**　桌面使用顶部标签栏，窄屏使用悬浮底部标签栏。日历与工具集始终可直接打开。半透明材质用于导航，正文使用实色背景。参考 Apple 的[材质](https://developer.apple.com/design/human-interface-guidelines/materials)和[标签栏](https://developer.apple.com/design/human-interface-guidelines/tab-bars)指南。
- **首页**　桌面采用日历和随手工具双栏，窄屏按阅读顺序排列。日历标题、复制和设置共用一行工具栏，实时时钟仅在时间进度页显示。正文直接渲染接口 Markdown，标题和列表仅使用通用排版。
- **层级**　使用系统无衬线字体、蓝色操作项和中性灰辅助文字。时间与进度采用等宽数字，密码和编码使用等宽字体。工具图标在不同入口保持一致。
- **交互**　相关选项放入同一个圆角分组，用细线分隔。互斥模式使用分段控件，布尔设置使用开关。主要操作高度为 44px，支持键盘焦点、减少动态效果、降低透明度和强制颜色模式。
