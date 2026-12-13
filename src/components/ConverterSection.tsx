import React, { useState } from 'react';
import type { CurrencyCode } from '../types'
import { convert, nextId } from '../state';
import { InputNumber } from './InputNumber';
import { SelectField } from './SelectField';
import { Button } from './Button';
import { Message } from './Message';
import { useAppDispatch, useRates, useAppState } from '../hooks/AppProvider';


export function ConverterSection() {

    const state = useAppState();
    const rates = useRates();
    const dispatch = useAppDispatch()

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
        const result = handleConversionValueCalculation(amount);
        const id = nextId();
        const date = new Date().toISOString();
        dispatch({ type: "addConversion", payload: { amount, result, id, date } });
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

    function handleFromSelectChange(e: React.ChangeEvent<HTMLSelectElement>) {
        const selectedFrom = e.target.value as CurrencyCode;
        dispatch({ type: "setFrom", from: selectedFrom });
    }

    function handleToSelectChange(e: React.ChangeEvent<HTMLSelectElement>) {
        const selectedTo = e.target.value as CurrencyCode;
        dispatch({ type: "setTo", to: selectedTo });
    }
    function handleSwapClick() {
        dispatch({ type: "swapCurrencies" });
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
                    onChange={handleFromSelectChange}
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
