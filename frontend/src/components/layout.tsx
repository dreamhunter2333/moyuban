import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './header';
import { Suspense, useLayoutEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export function Layout() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">跳到主要内容</a>
      <Header />
      <main id="main-content" tabIndex={-1} className="workspace-main">
        <Suspense fallback={
          <div role="status" aria-label="正在加载页面" className="space-y-4">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-64 w-full" />
          </div>
        }>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
