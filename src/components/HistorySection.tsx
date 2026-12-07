import type { AppState, CurrencyCode } from '../types'
import { FilterBar } from './FilterBar';
import { HistoryList } from './HistoryList';
import { TotalResult } from './TotalResult';
import { getVisibleHistory } from '../state';

interface HistorySectionProps {
    state: AppState;
    setState: React.Dispatch<React.SetStateAction<AppState>>;
    rates: Record<CurrencyCode, number> | null;
}
export function HistorySection({ state, setState, rates }: HistorySectionProps) {
    const visibleHistory = getVisibleHistory(state)
    const currencies = rates ? (Object.keys(rates) as CurrencyCode[]) : []
    return (<section className="history">
        <FilterBar<CurrencyCode>
            title="History"
            filterId="filter_history"
            filterValue={state.filter}
            filterOptions={currencies}
            onFilterChange={(e) => {
                const selectedFilter = e.target.value as CurrencyCode | ""
                setState(prev => ({ ...prev, filter: selectedFilter }))
            }}
            includeAll
        />
        <HistoryList state={state} setState={setState} visibleHistory={visibleHistory} />
        <TotalResult visibleHistory={visibleHistory} setState={setState} />
    </section>)
}