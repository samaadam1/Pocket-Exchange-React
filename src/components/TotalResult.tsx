import type { AppState, Conversion } from '../types';
import { getTotals, clearVisibleHistory } from '../state';
import { Button } from './Button';

interface TotalResultProps {
    visibleHistory: Conversion[];
    setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export function TotalResult({ visibleHistory, setState }: TotalResultProps) {
    const totalResults = getTotals(visibleHistory)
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
                onClick={() => setState(prev => clearVisibleHistory(prev))}
                text="Clear All">
            </Button>
        </div>
        </>
    );
}