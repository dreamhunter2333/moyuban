import { useLayoutEffect } from 'react';
import { useAppStore } from '@/store';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const isDark = useAppStore((state) => state.isDark);

  useLayoutEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle('dark', isDark);
    root.classList.toggle('light', !isDark);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#101013' : '#f5f5f7');
    }
  }, [isDark]);

  return <>{children}</>;
}
