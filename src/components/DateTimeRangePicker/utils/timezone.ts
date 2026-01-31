/**
 * Converts a UTC instant into a date-time representation
 * in a specific timezone using Intl APIs.
 */
export function formatInTimeZone(
    utcMillis: number,
    timeZone: string,
    options: Intl.DateTimeFormatOptions
): string {
    return new Intl.DateTimeFormat('en-US', {
        timeZone,
        ...options,
    }).format(new Date(utcMillis));
}
