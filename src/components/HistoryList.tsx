import { useConverterStore } from '../hooks/useConverterStore';
import { removeConversion } from '../state';
import type { Conversion } from '../types';
import { HistoryItem } from './HistoryItem';

interface HistoryItemProps {
    visibleHistory: Conversion[];
}

export function HistoryList({
    visibleHistory
}: HistoryItemProps) {

    const { updateState } = useConverterStore()

    function handleDelete(id: number) {
        updateState(prev => removeConversion(prev, id))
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