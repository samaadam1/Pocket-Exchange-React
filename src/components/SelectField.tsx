import type { CurrencyCode } from "../types";

interface SelectFieldProps {
    id: string;
    label: string;
    value: CurrencyCode | "";
    options: CurrencyCode[];
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    includeAll?: boolean;
}

export function SelectField({
    id,
    label,
    value,
    options,
    onChange,
    includeAll = false,
}: SelectFieldProps) {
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