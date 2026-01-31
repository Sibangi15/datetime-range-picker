import { useState } from 'react';
import {
    DateInstant,
    PartialDateRange,
    CompleteDateRange,
    RangeValidationError,
} from '../components/DateTimeRangePicker/types';

import { validateRange } from '../components/DateTimeRangePicker/utils/dateMath';


type Constraints = {
    minUtc?: number;
    maxUtc?: number;
    maxDurationMs?: number;
};

type UseDateRangeStateResult = {
    partialRange: PartialDateRange;
    completeRange: CompleteDateRange | null;
    error: RangeValidationError | null;

    setStart: (instant: DateInstant) => void;
    setEnd: (instant: DateInstant) => void;
    reset: () => void;
};

export function useDateRangeState(
    constraints: Constraints = {}
): UseDateRangeStateResult {
    const [partialRange, setPartialRange] = useState<PartialDateRange>({});
    const [completeRange, setCompleteRange] =
        useState<CompleteDateRange | null>(null);
    const [error, setError] = useState<RangeValidationError | null>(null);

    const setStart = (instant: DateInstant) => {
        setPartialRange({ start: instant });
        setCompleteRange(null);
        setError(null);
    };

    const setEnd = (instant: DateInstant) => {
        if (!partialRange.start) {
            return;
        }

        const candidate: CompleteDateRange = {
            start: partialRange.start,
            end: instant,
        };

        const validationError = validateRange(
            candidate,
            constraints.minUtc,
            constraints.maxUtc,
            constraints.maxDurationMs
        );

        if (validationError) {
            setError(validationError);
            setCompleteRange(null);
            return;
        }

        setCompleteRange(candidate);
        setPartialRange(candidate);
        setError(null);
    };

    const reset = () => {
        setPartialRange({});
        setCompleteRange(null);
        setError(null);
    };

    return {
        partialRange,
        completeRange,
        error,
        setStart,
        setEnd,
        reset,
    };
}
