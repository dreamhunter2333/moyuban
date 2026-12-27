import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CalendarDays, RefreshCw, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { CopyButton } from '@/components/copy-button';
import { useClipboard } from '@/hooks';
import { ToolLink } from '@/components/tool-link';
import { MarkdownContent } from '@/components/markdown-content';
import { api } from '@/api';
import { useAppStore } from '@/store';
import { TOOLS } from '@/lib/tools';

function CalendarToolbar({ content }: { content: string }) {
  const { copied, copy } = useClipboard();

  return (
    <div className="mb-4 flex items-center gap-1 border-b border-border pb-3 sm:mb-6">
      <span className="me-auto text-lg font-semibold tracking-tight">摸鱼日历</span>
      <CopyButton variant="ghost" copied={copied} onClick={() => copy(content)} disabled={!content} label="复制日历" copiedLabel="日历已复制" />
      <Button asChild variant="ghost" size="icon">
        <Link to="/settings" aria-label="日历设置" title="日历设置"><SlidersHorizontal /></Link>
      </Button>
    </div>
  );
}

export function HomePage() {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const salaryday = useAppStore((state) => state.salaryday);
  const showSalary = useAppStore((state) => state.showSalary);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      setLoading(true);
      setError(false);
      try {
        const data = await api.getMoyuMessage(salaryday || undefined, showSalary);
        if (!cancelled) setContent(data);
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchData();
    return () => { cancelled = true; };
  }, [salaryday, showSalary, retry]);

  return (
    <div className="home-layout">
      <article className="panel min-w-0 overflow-hidden" aria-label="摸鱼日历" aria-busy={loading}>
        <div className="px-5 pt-3 pb-6 sm:px-8 sm:pt-4 sm:pb-8">
          <CalendarToolbar content={loading || error ? '' : content} />
          {loading ? (
            <div className="calendar-loading space-y-5" role="status" aria-label="正在加载摸鱼日历">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-6 w-1/3 mt-10" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ) : error ? (
            <div className="calendar-error" role="alert">
              <CalendarDays className="size-8 text-muted-foreground" aria-hidden="true" />
              <h2>日历加载失败</h2>
              <p>请检查网络后重试。</p>
              <Button variant="outline" onClick={() => setRetry((value) => value + 1)}><RefreshCw aria-hidden="true" />重新加载</Button>
            </div>
          ) : (
            <MarkdownContent>{content}</MarkdownContent>
          )}
        </div>
      </article>
      <aside className="home-sidebar panel quick-tools" aria-label="快捷入口">
        <div className="section-heading">
          <h2>随手工具</h2>
          <Link to="/tools">全部 <ChevronRight aria-hidden="true" /></Link>
        </div>
        <ul>
          {TOOLS.map((tool) => <li key={tool.id}><ToolLink tool={tool} /></li>)}
        </ul>
      </aside>
    </div>
  );
}
