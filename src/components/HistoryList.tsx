import type { Conversion } from '../types';
import { HistoryItem } from './HistoryItem';
import { useAppDispatch } from '../hooks/AppProvider';

interface HistoryItemProps {
    visibleHistory: Conversion[];
}

export function HistoryList({
    visibleHistory
}: HistoryItemProps) {

    const dispatch = useAppDispatch()

    function handleDelete(id: number) {
        dispatch({ type: "deleteConversion", id });
    }

    return (
        <>
            <hr />
            <ul id="history_list">
                {
                    visibleHistory.map(conversion => (
                        <li key={conversion.id}>
                            <HistoryItem
                                conversion={conversion}
                                onDelete={handleDelete}
                            />
                        </li>
                    ))}
            </ul>
        </>
    );
}