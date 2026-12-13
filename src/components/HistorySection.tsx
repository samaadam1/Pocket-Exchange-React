import { FilterBar } from './FilterBar';
import { HistoryList } from './HistoryList';
import { TotalResult } from './HistoryTotalResult';
import { getVisibleHistory } from '../state';
import { useAppState } from '../hooks/AppProvider';

export function HistorySection() {

    const state = useAppState();
    const visibleHistory = getVisibleHistory(state)


    return (<section className="history">
        <FilterBar
            title="History"
            filterId="filter_history"
            filterValue={state.filter}
            includeAll
        />
        <HistoryList visibleHistory={visibleHistory} />
        <TotalResult visibleHistory={visibleHistory} />

    </section>)
}