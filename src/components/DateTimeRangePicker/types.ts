// A single, unambiguous moment in time
export type DateInstant = {
    /**
     * Milliseconds since Unix epoch (UTC)
     */
    utcMillis: number;

    /**
     * IANA timezone (e.g. "Asia/Kolkata", "America/New_York")
     */
    timezone: string;
};

// Used while the user is still selecting
export type PartialDateRange = {
    start?: DateInstant;
    end?: DateInstant;
};

// Used only when selection is valid and complete
export type CompleteDateRange = {
    start: DateInstant;
    end: DateInstant;
};

// Explicit validation errors (NO silent coercion)
export type RangeValidationError =
    | 'START_AFTER_END'
    | 'OUT_OF_MIN_BOUND'
    | 'OUT_OF_MAX_BOUND'
    | 'BLACKOUT_RANGE'
    | 'DURATION_EXCEEDED';
