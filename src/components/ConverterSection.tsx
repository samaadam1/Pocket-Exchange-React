import React, { useState } from 'react';
import type { AppState, CurrencyCode } from '../types'
import { convert, AddConversion, swapCurrencies, nextId } from '../state';
import { InputNumber } from './InputNumber';
import { SelectField } from './SelectField';
import { Button } from './Button';
import { Message } from './Message';
import { useConverterStore } from '../hooks/useConverterStore';

interface ConverterSectionProps {
}

export function ConverterSection({ }: ConverterSectionProps) {

    const { state, setState, rates } = useConverterStore();

    const [amountText, setAmountText] = useState("");
    const [result, setResult] = useState("");
    const [message, setMessage] = useState("");

    const statusIsLoading = state.status === "loading";
    const currencies = rates ? (Object.keys(rates) as CurrencyCode[]) : [];


    function handleConvert() {
        const amount = Number(amountText);
        const validateInput = handleValidateAmountMessage(amount);
        if (!validateInput) {
            setResult("");
            return;
        }
        const value = handleConversionValueCalculation(amount);
        const id = nextId();
        const date = new Date().toISOString();
        setState(prev => AddConversion(prev, amount, value, id, date));
    }
    
    function handleConversionValueCalculation(amount: number): number {
        const value = convert(amount, state.from, state.to, rates!);
        setMessage("");
        setResult(`${amount} ${state.from} = ${value.toFixed(2)} ${state.to}`);
        return value;
    }
    function handleValidateAmountMessage(amount: number): boolean {
        if (!rates) return false;

        if (!state.from || !state.to) {
            setMessage("Please fill in all fields");
            return false;
        }
        if (isNaN(amount)) {
            setMessage("Enter a valid amount");
            return false;
        }
        if (amount < 0) {
            setMessage("Enter an amount greater than 0");
            return false;
        }
        if (amount === 0) {
            setMessage("Amount cannot be zero");
            return false;
        }
        return true;
    }
    function handleAmountChange(e: React.ChangeEvent<HTMLInputElement>) {
        setAmountText(e.target.value);
    }

    function handleSelectChange(e: React.ChangeEvent<HTMLSelectElement>) {
        setState(prev => ({ ...prev, to: e.target.value as CurrencyCode }))
    }
    function handleSwapClick() {
        setState(prev => swapCurrencies(prev))
    }

    return (
        <section className="convertion">
            <div className="convertion_input">
                <InputNumber
                    id="amount"
                    label="Amount:"
                    amountText={amountText}
                    onChange={handleAmountChange}
                />
                <SelectField
                    id="from"
                    label="From:"
                    value={state.from}
                    options={currencies}
                    onChange={handleSelectChange}
                />
                <Button
                    text="Swap"
                    onClick={handleSwapClick}
                />
                <SelectField
                    id="to"
                    label="To:"
                    value={state.to}
                    options={currencies}
                    onChange={handleSelectChange}
                />
            </div>
            <Button
                className="convert"
                text="Convert"
                disabled={statusIsLoading}
                onClick={handleConvert}
            />
            <Message message={message} statusIsLoading={statusIsLoading} />
            <output id="result">{result}</output>
        </section>
    );
}
