import { useState, KeyboardEvent } from 'react';
import {
    generateMonthGrid,
    moveFocusedDate,
    CalendarDay,
} from './utils/calendar';

type CalendarGridProps = {
    year: number;
    month: number; // 1-based
    timeZone: string;
    onSelectDate: (utcMillis: number) => void;
};

export function CalendarGrid({
    year,
    month,
    timeZone,
    onSelectDate,
}: CalendarGridProps) {
    const weeks = generateMonthGrid(year, month, timeZone);

    const initialFocusedUtc =
        weeks[0]?.[0]?.utcMillis ?? Date.now();

    const [focusedUtc, setFocusedUtc] = useState<number>(
        initialFocusedUtc
    );

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        const action = e.key as any;

        const allowedKeys = [
            'ArrowUp',
            'ArrowDown',
            'ArrowLeft',
            'ArrowRight',
            'Home',
            'End',
            'PageUp',
            'PageDown',
            'Enter',
            ' ',
        ];

        if (!allowedKeys.includes(action)) return;

        e.preventDefault();

        if (action === 'Enter' || action === ' ') {
            onSelectDate(focusedUtc);
            return;
        }

        const next = moveFocusedDate(focusedUtc, action);
        setFocusedUtc(next);
    };

    return (
        <div
            role="grid"
            aria-label="Calendar"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="inline-block"
        >
            {weeks.map((week, weekIndex) => (
                <div role="row" key={weekIndex} className="grid grid-cols-7">
                    {week.map((day) => {
                        const isFocused = day.utcMillis === focusedUtc;

                        return (
                            <div
                                key={day.utcMillis}
                                role="gridcell"
                                aria-selected={isFocused}
                                tabIndex={isFocused ? 0 : -1}
                                onClick={() => {
                                    setFocusedUtc(day.utcMillis);
                                    onSelectDate(day.utcMillis);
                                }}
                                className={`
                  w-10 h-10
                  flex items-center justify-center
                  border
                  cursor-pointer
                  ${day.isCurrentMonth ? '' : 'opacity-40'}
                  ${isFocused ? 'outline outline-2 outline-accent' : ''}
                `}
                            >
                                {new Date(day.utcMillis).getUTCDate()}
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
}
