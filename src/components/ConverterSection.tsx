import React, { useState } from 'react';
import type { CurrencyCode } from '../types'
import { convert, AddConversion, swapCurrencies, nextId } from '../state';
import { InputNumber } from './InputNumber';
import { SelectField } from './SelectField';
import { Button } from './Button';
import { Message } from './Message';
import { useConverterStore } from '../hooks/useConverterStore';

export function ConverterSection() {

    const { getSyncState, updateState } = useConverterStore();

    const rates = getSyncState.rates;

    const [amountText, setAmountText] = useState("");
    const [result, setResult] = useState("");
    const [message, setMessage] = useState("");

    const statusIsLoading = getSyncState.status === "loading";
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
        updateState(prev => AddConversion(prev, amount, value, id, date));
    }

    function handleConversionValueCalculation(amount: number): number {
        const value = convert(amount, getSyncState.from, getSyncState.to, rates!);
        setMessage("");
        setResult(`${amount} ${getSyncState.from} = ${value.toFixed(2)} ${getSyncState.to}`);
        return value;
    }
    function handleValidateAmountMessage(amount: number): boolean {
        if (!rates) return false;

        if (!getSyncState.from || !getSyncState.to) {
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

    function handleToSelectChange(e: React.ChangeEvent<HTMLSelectElement>) {
        updateState(prev => ({ ...prev, to: e.target.value as CurrencyCode }))
    }

    function handleFromSelectChange(e: React.ChangeEvent<HTMLSelectElement>) {
        updateState(prev => ({ ...prev, from: e.target.value as CurrencyCode }))
    }
    function handleSwapClick() {
        updateState(prev => swapCurrencies(prev))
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
                    value={getSyncState.from}
                    options={currencies}
                    onChange={handleFromSelectChange}
                />
                <Button
                    text="Swap"
                    onClick={handleSwapClick}
                />
                <SelectField
                    id="to"
                    label="To:"
                    value={getSyncState.to}
                    options={currencies}
                    onChange={handleToSelectChange}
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
