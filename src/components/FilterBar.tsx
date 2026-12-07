import { SelectField } from "./SelectField";

interface FilterBarProps<T extends string> {
    title: string;
    //className?: string;
    filterId: string;
    filterValue: T | "";
    filterOptions: T[];
    onFilterChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    includeAll?: boolean;
}

export function FilterBar<T extends string>({
    title,
    filterId,
    filterValue,
    filterOptions,
    onFilterChange,
    includeAll = false,
}: FilterBarProps<T>) {
    return (
        <div className="filter_header">
            <span>{title}</span>
            <SelectField
                id={filterId}
                label="Filter:"
                value={filterValue}
                options={filterOptions}
                onChange={onFilterChange}
                includeAll={includeAll}
            />
        </div>
    );
}