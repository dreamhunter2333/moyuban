import { ChevronRight, CodeXml, Fish, BookOpen } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-xl">
      <header className="py-8 text-center sm:py-12">
        <span className="brand-mark mx-auto size-20 rounded-[22px]"><Fish className="size-12" aria-hidden="true" /></span>
        <h1 className="mt-4 text-3xl font-semibold">摸鱼办</h1>
        <p className="mt-2 text-muted-foreground">看看离周末还有多久，顺手用几个小工具。</p>
      </header>
      <div className="panel divide-y divide-border overflow-hidden">
        <a href="/docs" className="flex items-center gap-3 p-5 hover:bg-muted">
          <BookOpen className="size-5 text-link" />API 文档<ChevronRight className="tool-index-arrow" />
        </a>
        <a href="https://github.com/dreamhunter2333/moyuban" className="flex items-center gap-3 p-5 hover:bg-muted">
          <CodeXml className="size-5 text-link" />GitHub 仓库<ChevronRight className="tool-index-arrow" />
        </a>
      </div>
    </div>
  );
}
