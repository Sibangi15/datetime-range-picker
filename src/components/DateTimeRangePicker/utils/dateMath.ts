/**
 * Creates a UTC instant from calendar parts
 * interpreted in a specific timezone.
 *
 * This avoids DST drift by letting the runtime
 * resolve the correct UTC offset.
 */
import { CompleteDateRange, RangeValidationError } from '../types';

export function validateRange(
    range: CompleteDateRange,
    minUtc?: number,
    maxUtc?: number,
    maxDurationMs?: number
): RangeValidationError | null {
    if (range.start.utcMillis > range.end.utcMillis) {
        return 'START_AFTER_END';
    }

    if (minUtc !== undefined && range.start.utcMillis < minUtc) {
        return 'OUT_OF_MIN_BOUND';
    }

    if (maxUtc !== undefined && range.end.utcMillis > maxUtc) {
        return 'OUT_OF_MAX_BOUND';
    }

    if (
        maxDurationMs !== undefined &&
        range.end.utcMillis - range.start.utcMillis > maxDurationMs
    ) {
        return 'DURATION_EXCEEDED';
    }

    return null;
}

export function createUtcInstantFromZonedTime(
    year: number,
    month: number, // 1-based
    day: number,
    hour: number,
    minute: number,
    timeZone: string
): number {
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone,
        hour12: false,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    });

    const parts = formatter.formatToParts(
        new Date(Date.UTC(year, month - 1, day, hour, minute))
    );

    const values: Partial<Record<Intl.DateTimeFormatPartTypes, number>> = {};

    for (const part of parts) {
        if (part.type !== 'literal') {
            values[part.type] = Number(part.value);
        }
    }

    if (
        values.year === undefined ||
        values.month === undefined ||
        values.day === undefined ||
        values.hour === undefined ||
        values.minute === undefined
    ) {
        throw new Error('Failed to resolve date parts for timezone conversion');
    }

    return Date.UTC(
        values.year,
        values.month - 1,
        values.day,
        values.hour,
        values.minute
    );
}

