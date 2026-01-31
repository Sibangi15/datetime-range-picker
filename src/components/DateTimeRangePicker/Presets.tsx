type PresetsProps = {
    timeZone: string;
    onApply: (startUtc: number, endUtc: number) => void;
};

export function Presets({ timeZone, onApply }: PresetsProps) {
    const applyToday = () => {
        const now = new Date();

        const start = Date.UTC(
            now.getUTCFullYear(),
            now.getUTCMonth(),
            now.getUTCDate(),
            0,
            0,
            0
        );

        const end = Date.UTC(
            now.getUTCFullYear(),
            now.getUTCMonth(),
            now.getUTCDate(),
            23,
            59,
            59
        );

        onApply(start, end);
    };

    const applyLast7Days = () => {
        const now = new Date();

        const end = Date.UTC(
            now.getUTCFullYear(),
            now.getUTCMonth(),
            now.getUTCDate(),
            23,
            59,
            59
        );

        const start = end - 6 * 24 * 60 * 60 * 1000;

        onApply(start, end);
    };

    const applyThisWeek = () => {
        const now = new Date();
        const day = now.getUTCDay(); // 0 = Sunday

        const startDate = new Date(
            Date.UTC(
                now.getUTCFullYear(),
                now.getUTCMonth(),
                now.getUTCDate() - day
            )
        );

        const start = Date.UTC(
            startDate.getUTCFullYear(),
            startDate.getUTCMonth(),
            startDate.getUTCDate(),
            0,
            0,
            0
        );

        const end = start + 6 * 24 * 60 * 60 * 1000 + 23 * 60 * 60 * 1000 + 59 * 60 * 1000;

        onApply(start, end);
    };

    return (
        <div className="flex gap-2">
            <button type="button" onClick={applyToday} className="border px-2 py-1">
                Today
            </button>
            <button type="button" onClick={applyLast7Days} className="border px-2 py-1">
                Last 7 days
            </button>
            <button type="button" onClick={applyThisWeek} className="border px-2 py-1">
                This week
            </button>
        </div>
    );
}
