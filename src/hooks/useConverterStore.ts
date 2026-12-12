import { useState, useEffect } from 'react'
import type { CurrencyCode } from '../types'
import { loadRates } from '../rates'
import { saveHistory, saveLastId } from '../storage'
import { store } from '../store';
import { useSyncExternalStore } from "react";

export function useConverterStore() {
    // Call store.getState() for me now, and re-render this component every time store updates.
    const getSyncState = useSyncExternalStore(store.subscribe, store.getState);

    const [rates, setRates] = useState<Record<CurrencyCode, number> | null>(null);

    useEffect(() => {
        loadRates().then((loaded) => {
            setRates(loaded);
            store.updateState((prev) => ({ ...prev, status: "ready" }));
        });
    }, []); // Dependency Array

    useEffect(() => {
        saveHistory(getSyncState);
        saveLastId();
    }, [getSyncState.history]);

    return { getSyncState, updateState: store.updateState, rates };
}