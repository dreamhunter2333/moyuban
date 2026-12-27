import { PageHeading } from '@/components/page-heading';
import { TOOLS } from '@/lib/tools';
import { ToolLink } from '@/components/tool-link';

export function ToolsPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <PageHeading title="工具集" />
      <div className="panel tools-index overflow-hidden">
        {TOOLS.map((tool) => (
          <ToolLink key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  );
}
