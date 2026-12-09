import type { AppState, CurrencyCode } from '../types'
import { FilterBar } from './FilterBar';
import { HistoryList } from './HistoryList';
import { TotalResult } from './TotalResult';
import { clearVisibleHistory, getTotals, getVisibleHistory, removeConversion } from '../state';

interface HistorySectionProps {
    state: AppState;
    setState: React.Dispatch<React.SetStateAction<AppState>>;
    rates: Record<CurrencyCode, number> | null;
}
export function HistorySection({ state, setState, rates }: HistorySectionProps) {

    const visibleHistory = getVisibleHistory(state)
    const currencies = rates ? (Object.keys(rates) as CurrencyCode[]) : []
    const totalResults = getTotals(visibleHistory)

    function handleDelete(id: number) {
        setState(prev => removeConversion(prev, id))
    }
    function handleClear() {
        setState(prev => clearVisibleHistory(prev))
    }
    function handleFilterChange(e: React.ChangeEvent<HTMLSelectElement>) {
        const selectedFilter = e.target.value as CurrencyCode | ""
        setState(prev => ({ ...prev, filter: selectedFilter }))
    }

    return (<section className="history">
        <FilterBar<CurrencyCode>
            title="History"
            filterId="filter_history"
            filterValue={state.filter}
            filterOptions={currencies}
            onFilterChange={handleFilterChange}
            includeAll
        />
        <HistoryList visibleHistory={visibleHistory} onDelete={handleDelete} />
        <TotalResult totalResults={totalResults} onClear={handleClear} />

    </section>)
}