import { useState, useEffect } from 'react'
import type { AppState, CurrencyCode } from '../types'
import { loadRates } from '../rates'
import { loadHistory, saveHistory, saveLastId, loadLastId } from '../storage'
import { setLastId } from '../state';

const initialState: AppState = {
    from: "EUR",
    to: "EGP",
    history: [],
    filter: "",
    status: "loading",
}

export function useConverterStore() {
    //check another hook
    const [state, setState] = useState<AppState>(() => {
        const savedHistory = loadHistory();
        setLastId(loadLastId());
        return savedHistory ? { ...initialState, history: savedHistory } : initialState;
    });

    const [rates, setRates] = useState<Record<CurrencyCode, number> | null>(null);

    useEffect(() => {
        loadRates().then((loaded) => {
            setRates(loaded);
            setState((prev) => ({ ...prev, status: "ready" }));
        });
    }, []); // Dependency Array

    useEffect(() => {
        saveHistory(state);
        saveLastId();
    }, [state.history]);

    return { state, setState, rates };
}