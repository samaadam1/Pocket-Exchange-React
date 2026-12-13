import { createContext, useReducer, useEffect, useState, useContext } from 'react';
import type { Dispatch, ReactNode } from 'react';
import type { AppState, CurrencyCode } from '../types';
import { loadRates } from '../rates';
import { saveHistory, saveLastId, loadHistory, loadLastId } from '../storage';
import { setLastId } from '../state';
import { reducer } from '../reducer';
import type { Action } from '../reducer';

type Rates = Record<CurrencyCode, number> | null;

// three separate wireless channels that any component inside AppProvider can tune into
//React returns a special object that can be used as a JSX wrapper tag.
const StateContext = createContext<AppState | null>(null);
const RatesContext = createContext<Rates>(null);
const DispatchContext = createContext<Dispatch<Action> | null>(null);

function createInitialState(): AppState {
    const savedHistory = loadHistory();
    setLastId(loadLastId());

    return {
        from: "EUR",
        to: "EGP",
        history: savedHistory ?? [],
        filter: "",
        status: "loading",
    };
}

export function AppProvider({ children }: { children: ReactNode }) {

    const [state, dispatch] = useReducer(reducer, undefined, createInitialState);
    const [rates, setRates] = useState<Rates>(null);

    useEffect(() => {
        loadRates().then((loaded) => {
            setRates(loaded);
            dispatch({ type: "ratesLoaded" });
        });
    }, []); // Dependency Array

    useEffect(() => {
        saveHistory(state);
        saveLastId();
    }, [state.history]);


    return (
        <DispatchContext value={dispatch}>
            <StateContext value={state}>
                <RatesContext value={rates}>
                    {children}
                </RatesContext>
            </StateContext>
        </DispatchContext>
    );
}

// custom hooks to access the context values

// Reaches up to <StateContext value="{state}"> and returns the current AppState object
export const useAppState = () => useContext(StateContext)!;
export const useRates = () => useContext(RatesContext);
export const useAppDispatch = () => useContext(DispatchContext)!;