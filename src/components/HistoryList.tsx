import type { AppState, Conversion } from '../types'
import { HistoryItem } from './HistoryItem';

interface HistoryItemProps {
    // state?: AppState;
    setState: React.Dispatch<React.SetStateAction<AppState>>;
    visibleHistory: Conversion[];
}

export function HistoryList({
    setState,
    visibleHistory
}: HistoryItemProps) {

    //const visibleHistory = getVisibleHistory(state)

    return (
        <>
            <hr />
            <ul id="history_list">
                {
                    visibleHistory.map(conversion => (
                        <li key={conversion.id}>
                            <HistoryItem
                                conversion={conversion}
                                setState={setState}
                            />
                        </li>
                    ))}
            </ul>
        </>
    );
}