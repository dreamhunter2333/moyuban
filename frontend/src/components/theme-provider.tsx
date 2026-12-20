import { useEffect } from 'react';
import { useAppStore } from '@/store';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const isDark = useAppStore((state) => state.isDark);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle('dark', isDark);
    root.classList.toggle('light', !isDark);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#161813' : '#f3f3ea');
    }
  }, [isDark]);

  return <>{children}</>;
}
