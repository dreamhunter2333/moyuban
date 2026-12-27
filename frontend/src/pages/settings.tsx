import { PageHeading } from '@/components/page-heading';
import { WorkSettings } from '@/components/work-settings';

export function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <PageHeading title="设置" description="更改会自动保存在当前浏览器。" />
      <WorkSettings />
    </div>
  );
}
