import { Button } from './Button';

interface TotalResultProps {
    totalResults: Record<string, number>;
    onClear: () => void;
}

export function TotalResult({ totalResults, onClear }: TotalResultProps) {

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
                    onClick={onClear}
                    text="Clear All">
                </Button>
            </div>
        </>
    );
}