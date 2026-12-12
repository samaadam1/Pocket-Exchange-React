import { useConverterStore } from '../hooks/useConverterStore';
import { clearVisibleHistory, getTotals } from '../state';
import { Button } from './Button';
import type { Conversion } from '../types';

interface TotalResultProps {
    visibleHistory: Conversion[];
}

export function TotalResult({ visibleHistory }: TotalResultProps) {

    const { updateState } = useConverterStore()
    const totalResults = getTotals(visibleHistory)
    function handleClear() {
        updateState(prev => clearVisibleHistory(prev))
    }

    return (
        <>
            <br />
            <div className="history_footer">
                <span>Totals: </span>
                <output id="total_conversions">
                    {// gives [key, value] pairs
                        Object.entries(totalResults).map(([code, total]) => (
                            <span key={code}>{code}: {total.toFixed(2)} | </span>
                        ))}
                </output>
                <Button
                    className="clear_history"
                    onClick={handleClear}
                    text="Clear All">
                </Button>
            </div>
        </>
    );
}