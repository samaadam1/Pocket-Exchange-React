interface SelectFieldProps<T extends string> {
    id: string;
    label: string;
    value: T | "";
    options: T[];
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    includeAll?: boolean;
}

export function SelectField<T extends string>({
    id,
    label,
    value,
    options,
    onChange,
    includeAll = false,
}: SelectFieldProps<T>) {
    return (
        <div className="select_field">
            <label htmlFor={id}>{label}</label>
            <select
                id={id}
                value={value}
                onChange={onChange}
            >
                {/*conditionally render the "All" option if includeAll is true */}
                {includeAll && <option value="">All</option>}
                {options.map((code) => (
                    <option key={code} value={code}>
                        {code}
                    </option>
                ))}
            </select>
        </div>
    );
}