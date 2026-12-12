interface ButtonProps {
    text: string;
    onClick: () => void;
    disabled?: boolean;
    className?: string;
}

export function Button({ text, onClick, disabled = false, className = "" }: ButtonProps) {
    return (
        // button , submit , reset
        <button type="button" onClick={onClick} disabled={disabled} className={className}>
            {text}
        </button>
    );
}