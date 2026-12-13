import { store } from '../store';
import { useSyncExternalStore } from "react";

export function useConverterStore() {
    // Call store.getState() for me now, and re-render this component every time store updates.
    const getSyncState = useSyncExternalStore(store.subscribe, store.getState);

    return { getSyncState, updateState: store.updateState };
}
