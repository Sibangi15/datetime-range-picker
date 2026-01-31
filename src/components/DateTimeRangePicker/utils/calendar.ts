export type CalendarDay = {
  utcMillis: number;
  isCurrentMonth: boolean;
};

export type CalendarWeek = CalendarDay[];

export function generateMonthGrid(
  year: number,
  month: number, // 1-based
  timeZone: string
): CalendarWeek[] {
  const firstOfMonth = new Date(Date.UTC(year, month - 1, 1));

  const startDay = firstOfMonth.getUTCDay(); // 0 (Sun) - 6 (Sat)

  const gridStart = new Date(firstOfMonth);
  gridStart.setUTCDate(firstOfMonth.getUTCDate() - startDay);

  const weeks: CalendarWeek[] = [];

  let current = new Date(gridStart);

  for (let week = 0; week < 6; week++) {
    const days: CalendarDay[] = [];

    for (let day = 0; day < 7; day++) {
      const utcMillis = current.getTime();

      days.push({
        utcMillis,
        isCurrentMonth:
          current.getUTCMonth() === month - 1,
      });

      current.setUTCDate(current.getUTCDate() + 1);
    }

    weeks.push(days);
  }

  return weeks;
}

export type CalendarNavigationAction =
  | 'ArrowUp'
  | 'ArrowDown'
  | 'ArrowLeft'
  | 'ArrowRight'
  | 'Home'
  | 'End'
  | 'PageUp'
  | 'PageDown';

export function moveFocusedDate(
  currentUtc: number,
  action: CalendarNavigationAction
): number {
  const date = new Date(currentUtc);

  switch (action) {
    case 'ArrowLeft':
      date.setUTCDate(date.getUTCDate() - 1);
      break;
    case 'ArrowRight':
      date.setUTCDate(date.getUTCDate() + 1);
      break;
    case 'ArrowUp':
      date.setUTCDate(date.getUTCDate() - 7);
      break;
    case 'ArrowDown':
      date.setUTCDate(date.getUTCDate() + 7);
      break;
    case 'Home':
      date.setUTCDate(date.getUTCDate() - date.getUTCDay());
      break;
    case 'End':
      date.setUTCDate(date.getUTCDate() + (6 - date.getUTCDay()));
      break;
    case 'PageUp':
      date.setUTCMonth(date.getUTCMonth() - 1);
      break;
    case 'PageDown':
      date.setUTCMonth(date.getUTCMonth() + 1);
      break;
  }

  return date.getTime();
}
