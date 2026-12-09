import { Button } from './Button';
import type { Conversion } from '../types'

type HistoryItemProps = {
    conversion: Conversion;
    onDelete: (id: number) => void;
}

export function HistoryItem({
    conversion,
    onDelete,
}: HistoryItemProps) {



    return (
        //Fragment is used here to avoid adding an extra div around the content of the list item
        <>
            <span className="history_item_text">
                {conversion.amount} {conversion.from} = {conversion.result.toFixed(2)} {conversion.to}
            </span>
            <Button
                className="conversion_delete_button"
                data-id={conversion.id}
                onClick={() => onDelete(conversion.id)}
                text="x"
            >
            </Button>
        </>
    )

}
