import { Link, NavLink } from 'react-router-dom';
import { CalendarDays, ChartNoAxesColumn, CodeXml, Fish, Info, LayoutGrid, Moon, Settings, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store';

const navItems = [
  { path: '/', label: '摸鱼日历', icon: CalendarDays },
  { path: '/tools', label: '工具集', icon: LayoutGrid },
  { path: '/progress', label: '时间进度', icon: ChartNoAxesColumn },
  { path: '/settings', label: '设置', icon: Settings },
  { path: '/about', label: '关于', icon: Info },
];

export function Header() {
  const { isDark, toggleTheme } = useAppStore();
  const themeLabel = isDark ? '切换浅色模式' : '切换深色模式';

  return (
    <header className="app-navigation">
      <div className="navigation-inner">
        <Link to="/" className="inline-flex items-center gap-2.5 text-xl font-semibold" aria-label="摸鱼办首页">
          <span className="brand-mark"><Fish aria-hidden="true" /></span>
          摸鱼办
        </Link>
        <nav className="navigation-links" aria-label="主导航">
          {navItems.map(({ path, label, icon: Icon }) => (
            <NavLink key={path} to={path} end={path === '/'} className="navigation-link">
              <Icon aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
            {isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </Button>
          <Button asChild variant="ghost" size="icon" title="GitHub 仓库">
            <a href="https://github.com/dreamhunter2333/moyuban" target="_blank" rel="noopener noreferrer" aria-label="GitHub 仓库（新窗口）">
              <CodeXml className="size-5" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
