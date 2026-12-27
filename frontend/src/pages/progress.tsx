import { useState } from 'react';
import { Settings, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { PageHeading } from '@/components/page-heading';
import { WorkSettings } from '@/components/work-settings';
import { useAppStore } from '@/store';
import { useNow } from '@/hooks';
import { getPeriods } from '@/lib/periods';

interface ProgressItemProps {
  title: string;
  value: number;
  description: string;
  color: string;
}

function ProgressItem({ title, value, description, color }: ProgressItemProps) {
  return (
    <div className="space-y-2.5 py-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-base font-semibold">{title}</h2>
        <span className="text-lg font-semibold tabular-nums">{value.toFixed(1)}%</span>
      </div>
      <Progress aria-label={title} value={value} className={`h-2 ${color}`} indicatorClassName="bg-current" />
      <p className="text-[13px] text-muted-foreground tabular-nums">{description}</p>
    </div>
  );
}

export function ProgressPage() {
  const { workStartHour, workEndHour, salary, workdays } = useAppStore((state) => state.progressSettings);
  const [showSettings, setShowSettings] = useState(false);
  const now = useNow();
  const periods = getPeriods(now);
  const weekday = now.getDay() || 7;
  const workingToday = workdays.includes(weekday);
  const passedDays = workdays.filter((day) => day < weekday).length;
  const weekValue = workdays.length
    ? (passedDays * 100 + (workingToday ? periods.day.value : 0)) / workdays.length
    : 0;
  const start = new Date(now).setHours(workStartHour, 0, 0, 0);
  const end = new Date(now).setHours(workEndHour, 0, 0, 0);
  const worked = workingToday && end > start
    ? Math.min(1, Math.max(0, (now.getTime() - start) / (end - start)))
    : 0;
  function workStatus() {
    if (!workingToday) return '休息日';
    if (now.getTime() < start) return '未开始';
    return worked === 1 ? '已下班' : '工作中';
  }

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeading
        title="时间进度"
        actions={
          <Button variant="outline" onClick={() => setShowSettings(!showSettings)} aria-expanded={showSettings} aria-controls="progress-settings">
            {showSettings ? <X /> : <Settings />}
            {showSettings ? '收起设置' : '设置'}
          </Button>
        }
      />
      {showSettings && (
        <section id="progress-settings" aria-label="进度设置" className="mb-8">
          <WorkSettings />
        </section>
      )}
      <div className="grid gap-5 md:grid-cols-2">
        <Card className="py-0">
          <CardContent className="grid h-full divide-y divide-border md:grid-rows-4">
            <div className="py-5">
              <time className="block text-4xl font-semibold tracking-tight tabular-nums">{now.toLocaleTimeString('zh-CN', { hourCycle: 'h23' })}</time>
              <p className="mt-2 text-muted-foreground">{now.toLocaleDateString('zh-CN', { dateStyle: 'full' })}</p>
            </div>
            <ProgressItem title="工作时间" value={worked * 100} color="text-blue-500" description={`${workStartHour}:00 – ${workEndHour}:00 · ${workStatus()}`} />
            <ProgressItem title="本周工作日" value={weekValue} color="text-teal-500" description={workdays.map((d) => '周' + '日一二三四五六'[d % 7]).join('、') || '未选择工作日'} />
            <div className="flex items-center justify-between gap-2 py-5">
              <span className="font-medium">今日已赚</span>
              <span className="min-w-0 text-xl font-semibold text-success tabular-nums wrap-anywhere">¥{(worked * salary).toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>
        <Card className="py-0">
          <CardContent className="grid h-full divide-y divide-border md:grid-rows-4">
            {Object.values(periods).map((period) => <ProgressItem key={period.title} {...period} />)}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
