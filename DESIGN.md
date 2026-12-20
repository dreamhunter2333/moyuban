---
name: "摸鱼办 · 抹茶拿铁护眼工作台"
description: "微暖淡茶基底、温润橄榄抹茶强调色、顶部半透明导航栏与全无衬线排版构成的护眼日常工具界面。"
colors:
  background: "#f3f3ea"
  foreground: "#252920"
  card: "#fbfbf5"
  card-foreground: "#252920"
  popover: "#fbfbf5"
  popover-foreground: "#252920"
  primary: "#566d3c"
  primary-foreground: "#fbfbf5"
  secondary: "#e9eadc"
  secondary-foreground: "#32382a"
  muted: "#e9eadc"
  muted-foreground: "#5e6553"
  accent: "#e6ecd9"
  accent-foreground: "#374824"
  destructive: "#b93838"
  destructive-foreground: "#fbfbf5"
  border: "#dfe1d1"
  input: "#c9ccb7"
  ring: "#566d3c"
  success: "#446b39"
  warning: "#9a6b25"
  link: "#4c6334"
  dark-background: "#161813"
  dark-foreground: "#e6e9de"
  dark-card: "#1e211a"
  dark-card-foreground: "#e6e9de"
  dark-popover: "#24281f"
  dark-popover-foreground: "#e6e9de"
  dark-primary: "#9cb87b"
  dark-primary-foreground: "#161f0d"
  dark-secondary: "#262a21"
  dark-secondary-foreground: "#dce0d2"
  dark-muted: "#262a21"
  dark-muted-foreground: "#a0a894"
  dark-accent: "#293320"
  dark-accent-foreground: "#c7dca9"
  dark-destructive: "#e07b7b"
  dark-destructive-foreground: "#261010"
  dark-border: "#303629"
  dark-input: "#414a38"
  dark-ring: "#9cb87b"
  dark-success: "#8fbe7a"
  dark-warning: "#d9b56c"
  dark-link: "#a9c489"
typography:
  sans: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif'
  mono: '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace'
---

# 摸鱼办 · 抹茶拿铁护眼工作台设计规范

## 视觉方向

面向中文日常提醒与轻量实用工具的护眼现代工作台界面（POC 4 · 抹茶拿铁）：

- **色彩策略**：兼具暖纸低蓝光与绿植护眼的低眩光色系。浅色以微暖淡茶底（`#f3f3ea`）和乳白卡片（`#fbfbf5`）降低屏幕刺眼感，搭配温润橄榄抹茶绿（`#566d3c`）；深色采用低反差暖苔深灰（`#161813` / `#1e211a`）与柔和芽绿（`#9cb87b`），长时间盯屏松弛护眼，正文与控件边界满足 WCAG AA 对比度标准。
- **排版体系**：全站统一现代无衬线字体，移除宋体标题；数字与时间进度启用 `tabular-nums`，代码与密码等数据使用等宽字体。
- **布局骨架**：顶部半透明毛玻璃导航栏（`max-width: 72rem`）+ 居中工作区；移除与顶部导航重复的一级页面大字标题，首屏内容直达；首页桌面端采用「左侧 Markdown 摸鱼日历阅读面板 + 右侧 Sticky 随手工具面板」双栏结构，移动端保持工具快捷入口常驻可见。
- **表面与层级**：统一采用 1px 细腻边框、`16px` 卡片圆角与极轻环境阴影；支持深浅双主题与高对比度模式（`forced-colors`）。
