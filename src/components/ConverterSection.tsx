import React, { useState } from 'react';
import type { AppState, CurrencyCode } from '../types'
import { convert, AddConversion, swapCurrencies, nextId } from '../state';
import { InputNumber } from './InputNumber';
import { SelectField } from './SelectField';
import { Button } from './Button';

interface ConverterSectionProps {
    state: AppState;
    setState: React.Dispatch<React.SetStateAction<AppState>>;
    rates: Record<CurrencyCode, number> | null;
}

export function ConverterSection({ state, setState, rates }: ConverterSectionProps) {
    const [amountText, setAmountText] = useState("");
    const [result, setResult] = useState("");
    const [message, setMessage] = useState("");

    const statusIsLoading = state.status === "loading";
    const currencies = rates ? (Object.keys(rates) as CurrencyCode[]) : [];

    function handleConvert() {
        if (!rates) return;

        if (!state.from || !state.to) {
            setMessage("Please fill in all fields");
            setResult("");
            return;
        }
        if (isNaN(state.amount)) {
            setMessage("Enter a valid amount");
            setResult("");
            return;
        }
        if (state.amount < 0) {
            setMessage("Enter an amount greater than 0");
            setResult("");
            return;
        }
        if (state.amount === 0) {
            setMessage("Amount cannot be zero");
            setResult("");
            return;
        }

        const value = convert(state.amount, state.from, state.to, rates);
        setMessage("");
        setResult(`${state.amount} ${state.from} = ${value.toFixed(2)} ${state.to}`);
        const id = nextId();
        setState(prev => AddConversion(prev, value, id));
    }

    return (
        <section className="convertion">
            <div className="convertion_input">
                <InputNumber
                    id="amount"
                    label="Amount:"
                    amountText={amountText}
                    onChange={(e) => {
                        setAmountText(e.target.value);
                        setState(prev => ({ ...prev, amount: Number(e.target.value) }));
                    }}
                />
                <SelectField
                    id="from"
                    label="From:"
                    value={state.from}
                    options={currencies}
                    onChange={(e) => setState(prev => ({ ...prev, from: e.target.value as CurrencyCode }))}
                />
                <Button
                    text="Swap"
                    onClick={() => setState(prev => swapCurrencies(prev))}
                />
                <SelectField
                    id="to"
                    label="To:"
                    value={state.to}
                    options={currencies}
                    onChange={(e) => setState(prev => ({ ...prev, to: e.target.value as CurrencyCode }))}
                />
            </div>
            <Button
                className="convert"
                text="Convert"
                disabled={statusIsLoading}
                onClick={handleConvert}
            />
            <output id="message" className={statusIsLoading ? "loading" : ""}>
                {statusIsLoading ? "Loading rates..." : message}
            </output>
            <output id="result">{result}</output>
        </section>
    );
}
