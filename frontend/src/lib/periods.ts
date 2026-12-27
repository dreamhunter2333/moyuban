export function getPeriods(now: Date) {
  const year = now.getFullYear();
  const month = now.getMonth();
  const day = (now.getHours() * 60 + now.getMinutes()) / 1440;
  const weekday = (now.getDay() || 7) - 1;

  function period(start: number, end: number) {
    const elapsed = now.getTime() - start;
    const duration = end - start;
    return {
      value: elapsed / duration * 100,
      description: `已过 ${Math.floor(elapsed / 86400000)} / ${Math.round(duration / 86400000)} 天`,
    };
  }

  return {
    day: { title: '今日', value: day * 100, color: 'text-blue-500', description: now.toLocaleDateString('zh-CN', { weekday: 'long' }) },
    week: { title: '本周', value: (weekday + day) / 7 * 100, color: 'text-teal-500', description: `已过 ${weekday} / 7 天` },
    month: { title: '本月', color: 'text-orange-500', ...period(+new Date(year, month, 1), +new Date(year, month + 1, 1)) },
    year: { title: '今年', color: 'text-violet-500', ...period(+new Date(year, 0, 1), +new Date(year + 1, 0, 1)) },
  };
}
