import { useConverterStore } from "../hooks/useConverterStore";
import type { CurrencyCode } from "../types";
import { SelectField } from "./SelectField";

interface FilterBarProps {
    title: string;
    //className?: string;
    filterId: string;
    filterValue: CurrencyCode | "";
    includeAll?: boolean;
}

export function FilterBar({
    title,
    filterId,
    filterValue,
    includeAll = false,
}: FilterBarProps) {
    const { getSyncState, updateState } = useConverterStore()
    const rates = getSyncState.rates;
    const currencies = rates ? (Object.keys(rates) as CurrencyCode[]) : []

    function handleFilterChange(e: React.ChangeEvent<HTMLSelectElement>) {
        const selectedFilter = e.target.value as CurrencyCode | ""
        updateState(prev => ({ ...prev, filter: selectedFilter }))
    }
    return (
        <div className="filter_header">
            <span>{title}</span>
            <SelectField
                id={filterId}
                label="Filter:"
                value={filterValue}
                options={currencies}
                onChange={handleFilterChange}
                includeAll={includeAll}
            />
        </div>
    );
}