import type { CurrencyCode } from "../types";
import { SelectField } from "./SelectField";
import { useAppDispatch, useRates, useAppState } from '../hooks/AppProvider';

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
    const dispatch = useAppDispatch();
    const rates = useRates();
    const currencies = rates ? (Object.keys(rates) as CurrencyCode[]) : []

    function handleFilterChange(e: React.ChangeEvent<HTMLSelectElement>) {
        const selectedFilter = e.target.value as CurrencyCode | ""
        dispatch({ type: "setFilter", filter: selectedFilter });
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