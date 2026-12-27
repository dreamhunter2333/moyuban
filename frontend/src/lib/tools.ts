import { FileCode, Link2, KeyRound, Share } from 'lucide-react';

export const TOOLS = [
  { id: 'share-tool', title: '分享工具', description: '生成链接与二维码', icon: Share, path: '/tools/share-tool' },
  { id: 'password', title: '密码生成', description: '自定义随机密码长度', icon: KeyRound, path: '/tools/password' },
  { id: 'url-encoder', title: 'URL 编解码', description: '转换参数值或完整链接', icon: Link2, path: '/tools/url-encoder' },
  { id: 'base64', title: 'Base64 编解码', description: '文本与 Base64 互转', icon: FileCode, path: '/tools/base64' },
];
