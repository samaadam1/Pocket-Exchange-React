import { SelectField } from "./SelectField";

interface FilterBarProps<T extends string> {
    title: string;
    className?: string;
    filterId: string;
    filterLabel: string;
    filterValue: T | "";
    filterOptions: T[];
    onFilterChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    includeAll?: boolean;
}

export function FilterBar<T extends string>({
    title,
    className = "",
    filterId,
    filterLabel,
    filterValue,
    filterOptions,
    onFilterChange,
    includeAll = false,
}: FilterBarProps<T>) {
    return (
        <div className={className}>
            <span>{title}</span>
            <SelectField
                id={filterId}
                label={filterLabel}
                value={filterValue}
                options={filterOptions}
                onChange={onFilterChange}
                includeAll={includeAll}
            />
        </div>
    );
}