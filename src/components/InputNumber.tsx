import { InputField } from './InputField';

interface InputNumberProps {
    id: string;
    label: string;
    amountText: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function InputNumber({
    id,
    label,
    amountText,
    onChange,
}: InputNumberProps) {
    return (

        <InputField
            id={id}
            type="number"
            label={label}
            amountText={amountText}
            onChange={onChange}
            placeholder="0.00"
            min="0"
            step="any"
        />
    );
}