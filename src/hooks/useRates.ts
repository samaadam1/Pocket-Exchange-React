// src/hooks/useRates.ts
import { useEffect } from "react";
import { loadRates } from "../rates";
import { store } from "../store";

export function useRates() {
    useEffect(() => {
        loadRates().then((loaded) => {
            store.updateState((prev) => ({
                ...prev,
                rates: loaded,
                status: "ready",
            }));
        });
    }, []);
}