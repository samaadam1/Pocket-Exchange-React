import { Button } from './Button';
import type { AppState, Conversion } from '../types'
import { removeConversion } from '../state';

type HistoryItemProps = {
    conversion: Conversion;
    setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export function HistoryItem({
    conversion,
    setState
}: HistoryItemProps) {

    function handleDelete(id: number) {
        setState(prev => removeConversion(prev, id))
    }

    return (
        <>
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
        </>
    )

}
