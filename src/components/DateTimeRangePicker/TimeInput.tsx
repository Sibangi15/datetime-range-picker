type TimeInputProps = {
    label: string;
    value: string; // "HH:MM"
    onChange: (value: string) => void;
};

export function TimeInput({
    label,
    value,
    onChange,
}: TimeInputProps) {
    return (
        <label className="flex flex-col gap-1">
            <span>{label}</span>
            <input
                type="time"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="border p-1"
            />
        </label>
    );
}
