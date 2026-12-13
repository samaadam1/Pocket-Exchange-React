import { loadHistory, loadLastId } from "./storage";
import type { AppState } from "./types";
import { setLastId } from './state';

type Subscriber = (state: AppState) => void;

export default function createStore(initialState: AppState) {
    let state = initialState;
    let subscribers: Subscriber[] = [];

    function getState(): AppState {
        return state;
    }

    function updateState(func: (oldState: AppState) => AppState): void {
        const oldState = state;
        let newState: AppState; // assigned to func(oldState) below

        newState = func(oldState);
        if (newState === oldState) {
            console.log("No change, skipping render");
            return;

        }
        state = newState;
        //look for mapping here, foroff, forin
        subscribers.forEach((subscriber) => subscriber(state));

    }

    function subscribe(subscriber: Subscriber): () => void {
        if (!subscribers.includes(subscriber)) {
            // mount
            subscribers.push(subscriber);
        }

        return () => {
            // return the unsubscribe function for unmounting the component
            subscribers = subscribers.filter((sub) => sub !== subscriber);
        };
    }



    return { getState, updateState, subscribe };

}

function createInitialState(): AppState {
    const savedHistory = loadHistory();
    setLastId(loadLastId());

    return {
        from: "EUR",
        to: "EGP",
        history: savedHistory ?? [],
        filter: "",
        status: "loading",
        rates: null,
    };
}

export const store = createStore(createInitialState());

