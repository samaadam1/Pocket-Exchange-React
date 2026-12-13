import type { AppState, CurrencyCode } from "./types";
import { AddConversion, removeConversion, swapCurrencies, clearVisibleHistory } from "./state";

export type Action =
    | { type: "deleteConversion"; id: number }
    | { type: "swapCurrencies" }
    | { type: "setFrom"; from: CurrencyCode }
    | { type: "setTo"; to: CurrencyCode }
    | { type: "setFilter"; filter: CurrencyCode | "" }
    | { type: "addConversion"; payload: { amount: number; result: number; id: number; date: string } }
    | { type: "clearVisibleHistory" }
    | { type: "ratesLoaded" };

export function reducer(state: AppState, action: Action): AppState {
    switch (action.type) {
        case "deleteConversion": return removeConversion(state, action.id);
        case "swapCurrencies": return swapCurrencies(state);
        case "setFrom": return { ...state, from: action.from };
        case "setTo": return { ...state, to: action.to };
        case "setFilter": return { ...state, filter: action.filter };
        case "addConversion": {
            const { amount, result, id, date } = action.payload;
            return AddConversion(state, amount, result, id, date);
        }
        case "clearVisibleHistory": return clearVisibleHistory(state);
        case "ratesLoaded": return { ...state, status: "ready" };
    }
}