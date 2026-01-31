type TimezoneSelectProps = {
    value: string;
    onChange: (tz: string) => void;
};

const TIMEZONES = [
    'UTC',
    'Asia/Kolkata',
    'Europe/London',
    'America/New_York',
    'America/Los_Angeles',
];

export function TimezoneSelect({
    value,
    onChange,
}: TimezoneSelectProps) {
    return (
        <label className="flex flex-col gap-1">
            <span>Time zone</span>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="border p-1"
            >
                {TIMEZONES.map((tz) => (
                    <option key={tz} value={tz}>
                        {tz}
                    </option>
                ))}
            </select>
        </label>
    );
}
