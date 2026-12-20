import { FileCode, Link2, Lock, Share2 } from 'lucide-react';

export const TOOLS = [
  { id: 'share-tool', title: '分享工具', description: '链接与二维码分享', icon: Share2, path: '/tools/share-tool' },
  { id: 'password', title: '密码生成', description: '随机安全密码', icon: Lock, path: '/tools/password' },
  { id: 'url-encoder', title: 'URL 编解码', description: '参数与链接转码', icon: Link2, path: '/tools/url-encoder' },
  { id: 'base64', title: 'Base64 编解码', description: '文本与 Base64 互转', icon: FileCode, path: '/tools/base64' },
];
