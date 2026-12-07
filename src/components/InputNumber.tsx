interface InputNumberProps {
    id: string;
    label: string;
    amountText: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function InputField({
    id,
    label,
    amountText,
    onChange,
}: InputNumberProps) {
    return (
        <div>
            <label htmlFor={id}>{label}</label>
            <input type="number" id={id} placeholder="0.00" min="0" step="any"
                value={amountText}
                onChange={onChange}
            />
        </div>
    );
}