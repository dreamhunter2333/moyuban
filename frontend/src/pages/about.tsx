import { Fish } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function AboutPage() {
  return (
    <div className="page-content max-w-2xl mx-auto">
      <h1 className="sr-only">关于摸鱼办</h1>
      <Card>
        <CardContent className="py-12 text-center space-y-5">
          <div className="flex justify-center">
            <div className="grid size-16 place-items-center rounded-2xl bg-accent text-primary border border-primary/15">
              <Fish className="size-8" aria-hidden="true" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            这个人很懒，什么都没留下
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
