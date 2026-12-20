import { TOOLS } from '@/lib/tools';
import { ToolLink } from '@/components/tool-link';

export function ToolsPage() {
  return (
    <div className="page-content tool-workspace">
      <h1 className="sr-only">工具集</h1>
      <div className="tools-index">
        {TOOLS.map((tool) => (
          <ToolLink key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  );
}
