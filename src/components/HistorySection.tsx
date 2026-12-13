import { FilterBar } from './FilterBar';
import { HistoryList } from './HistoryList';
import { TotalResult } from './HistoryTotalResult';
import { getVisibleHistory } from '../state';
import { useConverterStore } from "../hooks/useConverterStore";


export function HistorySection() {

    const { getSyncState } = useConverterStore();
    const visibleHistory = getVisibleHistory(getSyncState)


    return (<section className="history">
        <FilterBar
            title="History"
            filterId="filter_history"
            filterValue={getSyncState.filter}
            includeAll
        />
        <HistoryList visibleHistory={visibleHistory} />
        <TotalResult visibleHistory={visibleHistory} />

    </section>)
}