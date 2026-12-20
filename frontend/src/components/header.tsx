import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CalendarDays, Clock3, CodeXml, Fish, Info, Menu, Moon, Settings2, Sun, Wrench, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store';
import { useIsMobile } from '@/hooks';

const navItems = [
  { path: '/', label: '摸鱼日历', icon: CalendarDays },
  { path: '/tools', label: '工具集', icon: Wrench },
  { path: '/progress', label: '时间进度', icon: Clock3 },
  { path: '/settings', label: '设置', icon: Settings2 },
  { path: '/about', label: '关于', icon: Info },
];

export function Header() {
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useAppStore();

  const navigation = (
    <nav className="navigation-links" aria-label="主导航">
      {navItems.map(({ path, label, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === '/'}
          onClick={() => setMenuOpen(false)}
          className="navigation-link"
        >
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );

  return (
    <header className="app-navigation">
      <div className="navigation-inner">
        <Link to="/" className="navigation-brand" aria-label="摸鱼办首页" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">
            <Fish className="size-4.5" aria-hidden="true" />
          </span>
          <span>摸鱼办</span>
        </Link>

        {!isMobile && navigation}

        <div className="navigation-actions">
          {isMobile && (
            <Button asChild variant="ghost" size="sm" className="text-foreground">
              <Link to="/tools" onClick={() => setMenuOpen(false)}>工具</Link>
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={isDark ? '切换浅色模式' : '切换深色模式'}
            title={isDark ? '切换浅色模式' : '切换深色模式'}
            className="navigation-action"
          >
            {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
          </Button>
          {!isMobile && (
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="navigation-action"
              title="GitHub 仓库"
            >
              <a
                href="https://github.com/dreamhunter2333/moyuban"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub 仓库（新窗口）"
              >
                <CodeXml className="size-4" aria-hidden="true" />
              </a>
            </Button>
          )}
          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? '收起导航' : '展开导航'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="navigation-action"
            >
              {menuOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            </Button>
          )}
        </div>
      </div>

      {isMobile && menuOpen && <div id="mobile-navigation">{navigation}</div>}
    </header>
  );
}
