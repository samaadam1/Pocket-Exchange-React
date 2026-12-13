// src/hooks/useHistorySync.ts
import { useEffect } from "react";
import { saveHistory, saveLastId } from "../storage";
import { useConverterStore } from "./useConverterStore";

export function useHistorySync() {
    const { getSyncState } = useConverterStore();

    useEffect(() => {
        saveHistory(getSyncState);
        saveLastId();
    }, [getSyncState.history]);
}