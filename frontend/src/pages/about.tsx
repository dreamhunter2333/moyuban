import { Fish } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeading } from '@/components/page-heading';

export function AboutPage() {
  return (
    <div className="page-content max-w-2xl mx-auto">
      <PageHeading title="关于摸鱼办" />
      <Card>
        <CardContent className="py-12 text-center space-y-5">
          <div className="flex justify-center">
            <div className="grid size-16 place-items-center rounded-2xl bg-accent text-primary border border-primary/15">
              <Fish className="size-8" aria-hidden="true" />
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-base font-medium text-foreground">摸鱼办</p>
            <p className="text-sm text-muted-foreground">
              这个人很懒，什么都没留下
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
