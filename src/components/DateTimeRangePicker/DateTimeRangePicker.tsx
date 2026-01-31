import { useState } from 'react';
import { CalendarGrid } from './CalendarGrid';
import { TimeInput } from './TimeInput';
import { useDateRangeState } from '../../hooks/useDateRangeState';
import { createUtcInstantFromZonedTime, } from './utils/dateMath';
import { RangeValidationError } from './types';
import { TimezoneSelect } from './TimezoneSelect';
import { formatInTimeZone } from './utils/timezone';
import { Presets } from './Presets';

type DateTimeRangePickerProps = {
    initialTimeZone?: string;
};

<div className="max-w-md p-4 border rounded">
    <DateTimeRangePicker />
</div>

const ERROR_MESSAGES: Record<RangeValidationError, string> = {
    START_AFTER_END: 'End date must be after start date.',
    OUT_OF_MIN_BOUND: 'Selected range is before the minimum allowed.',
    OUT_OF_MAX_BOUND: 'Selected range exceeds the maximum allowed.',
    DURATION_EXCEEDED: 'Selected range is too long.',
    BLACKOUT_RANGE: 'Selected range includes a disabled period.',
};

export function DateTimeRangePicker({
    initialTimeZone,
}: DateTimeRangePickerProps) {

    const today = new Date();

    const [visibleYear, setVisibleYear] = useState(today.getUTCFullYear());
    const [visibleMonth, setVisibleMonth] = useState(today.getUTCMonth() + 1); // 1-based

    const goToPrevMonth = () => {
        setVisibleMonth((m) => {
            if (m === 1) {
                setVisibleYear((y) => y - 1);
                return 12;
            }
            return m - 1;
        });
    };

    const goToNextMonth = () => {
        setVisibleMonth((m) => {
            if (m === 12) {
                setVisibleYear((y) => y + 1);
                return 1;
            }
            return m + 1;
        });
    };

    const [timeZone, setTimeZone] = useState(initialTimeZone ?? 'Asia/Kolkata');

    const {
        partialRange,
        completeRange,
        error,
        setStart,
        setEnd,
    } = useDateRangeState();

    const [startTime, setStartTime] = useState('09:00');
    const [endTime, setEndTime] = useState('17:00');

    const handleDateSelect = (utcMillis: number) => {
        const date = new Date(utcMillis);

        const timeString = partialRange.start ? endTime : startTime;
        const [hStr, mStr] = timeString.split(':');

        const h = Number(hStr);
        const m = Number(mStr);

        if (Number.isNaN(h) || Number.isNaN(m)) {
            return;
        }

        const instantUtc = createUtcInstantFromZonedTime(
            date.getUTCFullYear(),
            date.getUTCMonth() + 1,
            date.getUTCDate(),
            h,
            m,
            timeZone
        );

        if (!partialRange.start) {
            setStart({ utcMillis: instantUtc, timezone: timeZone });
        } else {
            setEnd({ utcMillis: instantUtc, timezone: timeZone });
        }
    };

    const applyPreset = (startUtc: number, endUtc: number) => {
        setStart({ utcMillis: startUtc, timezone: timeZone });
        setEnd({ utcMillis: endUtc, timezone: timeZone });
    };

    return (
        <div className="flex flex-col gap-4 max-w-md">
            <Presets
                timeZone={timeZone}
                onApply={applyPreset}
            />

            <div className="flex items-center justify-between mb-2">
                <button
                    onClick={goToPrevMonth}
                    className="px-2 py-1 border rounded"
                    aria-label="Previous month"
                >
                    ←
                </button>

                <div className="font-medium">
                    {new Date(Date.UTC(visibleYear, visibleMonth - 1)).toLocaleString(
                        'en-US',
                        { month: 'long', year: 'numeric' }
                    )}
                </div>

                <button
                    onClick={goToNextMonth}
                    className="px-2 py-1 border rounded"
                    aria-label="Next month"
                >
                    →
                </button>
            </div>

            <CalendarGrid
                year={visibleYear}
                month={visibleMonth}
                timeZone={timeZone}
                onSelectDate={handleDateSelect}
            />

            <div className="flex gap-4">
                <TimeInput
                    label="Start time"
                    value={startTime}
                    onChange={setStartTime}
                />
                <TimeInput
                    label="End time"
                    value={endTime}
                    onChange={setEndTime}
                />
            </div>

            <TimezoneSelect
                value={timeZone}
                onChange={setTimeZone}
            />

            {partialRange.start && (
                <div className="text-sm">
                    Start:{' '}
                    {formatInTimeZone(
                        partialRange.start.utcMillis,
                        timeZone,
                        { dateStyle: 'medium', timeStyle: 'short' }
                    )}
                </div>
            )}

            {completeRange && (
                <div className="text-sm">
                    End:{' '}
                    {formatInTimeZone(
                        completeRange.end.utcMillis,
                        timeZone,
                        { dateStyle: 'medium', timeStyle: 'short' }
                    )}
                </div>
            )}

            {error && (
                <div role="alert" className="text-red-600">
                    {ERROR_MESSAGES[error]}
                </div>
            )}
        </div>
    );
}
