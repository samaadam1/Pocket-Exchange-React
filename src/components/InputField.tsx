interface InputFieldProps {
    id: string;
    label: string;
    amountText: string;
    placeholder?: string;
    min?: string;
    step?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function InputField({
    id,
    label,
    amountText,
    placeholder,
    min,
    step,
    onChange,
}: InputFieldProps) {
    return (
        <div>
            <label htmlFor={id}>{label}</label>
            <input type="number" id={id} placeholder={placeholder} min={min} step={step}
                value={amountText}
                onChange={onChange}
            />
        </div>
    );
}