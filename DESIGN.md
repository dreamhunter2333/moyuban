---
name: "摸鱼办 · 清爽工作台"
description: "冷锌中性灰阶、深海青绿单强调色、顶部半透明导航栏与全无衬线排版构成的清爽现代日常工具界面。"
colors:
  background: "#fbfbfb"
  foreground: "#111827"
  card: "#ffffff"
  card-foreground: "#111827"
  popover: "#ffffff"
  popover-foreground: "#111827"
  primary: "#0f766e"
  primary-foreground: "#ffffff"
  secondary: "#f4f4f5"
  secondary-foreground: "#27272a"
  muted: "#f4f4f5"
  muted-foreground: "#52525b"
  accent: "#f0fdfa"
  accent-foreground: "#115e59"
  destructive: "#dc2626"
  destructive-foreground: "#ffffff"
  border: "#e4e4e7"
  input: "#d4d4d8"
  ring: "#0f766e"
  success: "#15803d"
  warning: "#b45309"
  link: "#0f766e"
  dark-background: "#09090b"
  dark-foreground: "#f4f4f5"
  dark-card: "#111114"
  dark-card-foreground: "#f4f4f5"
  dark-popover: "#18181b"
  dark-popover-foreground: "#f4f4f5"
  dark-primary: "#2dd4bf"
  dark-primary-foreground: "#042f2e"
  dark-secondary: "#1c1c21"
  dark-secondary-foreground: "#e4e4e7"
  dark-muted: "#18181b"
  dark-muted-foreground: "#a1a1aa"
  dark-accent: "#132a2a"
  dark-accent-foreground: "#99f6e4"
  dark-destructive: "#f87171"
  dark-destructive-foreground: "#2a0a0a"
  dark-border: "#27272a"
  dark-input: "#3f3f46"
  dark-ring: "#2dd4bf"
  dark-success: "#4ade80"
  dark-warning: "#fbbf24"
  dark-link: "#2dd4bf"
typography:
  sans: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif'
  mono: '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace'
---

# 摸鱼办 · 清爽工作台设计规范

## 视觉方向

面向中文日常提醒与轻量实用工具的现代工作台界面：

- **色彩策略**：冷锌中性灰阶（浅色 `#fbfbfb` / `#ffffff`，深色 `#09090b` / `#111114`）搭配克制的深海青绿单强调色（浅色 `#0f766e`、深色 `#2dd4bf`），正文、按钮与交互边界均满足 WCAG AA 对比度标准。
- **排版体系**：全站统一现代无衬线字体，移除宋体标题；数字与时间进度启用 `tabular-nums`，代码与密码等数据使用等宽字体。
- **布局骨架**：顶部半透明毛玻璃导航栏（`max-width: 72rem`）+ 居中工作区；首页桌面端采用「左侧 Markdown 摸鱼日历阅读面板 + 右侧 Sticky 随手工具面板」双栏结构，移动端保持工具快捷入口常驻可见。
- **表面与层级**：统一采用 1px 细腻边框、`16px` 卡片圆角与极轻环境阴影，摒弃粗顶条装饰与套娃卡片；支持深浅双主题与高对比度模式（`forced-colors`）。
