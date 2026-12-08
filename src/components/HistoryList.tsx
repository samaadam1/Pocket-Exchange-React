import type { AppState, Conversion } from '../types'
import { removeConversion } from '../state';
import { Button } from './Button';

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

    function handleDelete(id: number) {
        setState(prev => removeConversion(prev, id))
    }
    return (
        <>
            <hr />
            <ul id="history_list">
                {
                    visibleHistory.map(conversion => (
                        <li key={conversion.id}>
                            <span className="history_item_text">
                                {conversion.amount} {conversion.from} = {conversion.result.toFixed(2)} {conversion.to}
                            </span>
                            <Button
                                className="conversion_delete_button"
                                data-id={conversion.id}
                                onClick={() => handleDelete(conversion.id)}
                                text="x"
                            >
                            </Button>

                        </li>
                    ))}
            </ul>
        </>
    );
}