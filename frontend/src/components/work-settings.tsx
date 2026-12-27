import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import { useAppStore } from '@/store';

export function WorkSettings() {
  const { salaryday, showSalary, setSalaryday, setShowSalary, progressSettings, setProgressSettings } = useAppStore();
  const { workdays, workStartHour, workEndHour, salary } = progressSettings;

  const toggleDay = (day: number) => {
    const days = workdays.includes(day)
      ? workdays.filter((d) => d !== day)
      : [...workdays, day].sort((a, b) => a - b);
    setProgressSettings({ workdays: days });
  };

  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-2 px-3 font-semibold">发薪日</h2>
        <Card className="py-0">
          <CardContent className="divide-y divide-border">
            <div className="setting-row">
              <Label htmlFor="show-salary">显示工资区</Label>
              <Switch id="show-salary" checked={showSalary} onCheckedChange={setShowSalary} />
            </div>
            <div className="setting-row">
              <Label htmlFor="salaryday">每月发薪日</Label>
              <select id="salaryday" value={salaryday} disabled={!showSalary} onChange={(e) => setSalaryday(Number(e.target.value))}>
                <option value={0}>全部发薪日</option>
                {Array.from({ length: 28 }, (_, i) => <option key={i} value={i + 1}>{i + 1} 日</option>)}
              </select>
            </div>
          </CardContent>
        </Card>
        <p className="mt-2 px-3 text-[13px] text-muted-foreground">关闭后，摸鱼日历会隐藏发薪倒计时，保留已选日期。</p>
      </section>
      <section>
        <h2 className="mb-2 px-3 font-semibold">工作时间</h2>
        <Card className="py-0">
          <CardContent className="divide-y divide-border">
            <div className="py-4">
              <fieldset>
                <legend className="mb-3 font-medium">工作日</legend>
                <div className="grid grid-cols-7 gap-1 sm:gap-2">
                  {Array.from('一二三四五六日', (label, index) => (
                    <button
                      type="button"
                      key={label}
                      aria-label={`周${label}`}
                      aria-pressed={workdays.includes(index + 1)}
                      onClick={() => toggleDay(index + 1)}
                      className="h-11 rounded-xl bg-muted font-medium transition-colors aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                    >
                      <span className="hidden sm:inline">周</span>{label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
            <div className="setting-row">
              <Label htmlFor="workStartHour">上班时间</Label>
              <select id="workStartHour" value={workStartHour} onChange={(e) => setProgressSettings({ workStartHour: Number(e.target.value) })}>
                {Array.from({ length: 13 }, (_, hour) => <option key={hour} value={hour} disabled={hour >= workEndHour}>{hour}:00</option>)}
              </select>
            </div>
            <div className="setting-row">
              <Label htmlFor="workEndHour">下班时间</Label>
              <select id="workEndHour" value={workEndHour} onChange={(e) => setProgressSettings({ workEndHour: Number(e.target.value) })}>
                {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 12} disabled={i + 12 <= workStartHour}>{i + 12}:00</option>)}
              </select>
            </div>
            <div className="setting-row">
              <Label htmlFor="salary">日薪（元）</Label>
              <Input
                id="salary"
                type="number"
                min={0}
                step="any"
                className="w-32 text-right tabular-nums"
                value={salary}
                onChange={(e) => setProgressSettings({ salary: Math.max(0, Number(e.target.value)) })}
              />
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
