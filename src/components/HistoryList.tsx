import type { Conversion } from '../types'
import { HistoryItem } from './HistoryItem';

interface HistoryItemProps {
    visibleHistory: Conversion[];
    onDelete: (id: number) => void;
}

export function HistoryList({
    visibleHistory,
    onDelete,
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
                                onDelete={onDelete}
                            />
                        </li>
                    ))}
            </ul>
        </>
    );
}