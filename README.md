# Pocket Exchange

A small currency converter built with React, TypeScript and Vite. Convert an amount between currencies, keep a history of conversions, filter that history by currency, and see totals per currency.

State lives in one shared store (`store.ts`) outside React. Components read it through `useSyncExternalStore` and change it with `updateState`, so no props are needed to share state.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the production build |

## Project structure

```
src/
├─ main.tsx                    Entry point: renders <App />
├─ App.tsx                     Layout; starts rates loading and history saving
├─ types.ts                    CurrencyCode, Conversion, AppState, statusState
├─ state.ts                    Pure state functions + id generator
├─ store.ts                    createStore + the single shared `store` instance
├─ rates.ts                    Loads exchange rates
├─ storage.ts                  localStorage helpers (history, last id)
├─ hooks/
│  ├─ useConverterStore.ts     Subscribes to the store; returns { getSyncState, updateState }
│  ├─ useLoadRates.ts          Loads rates once into the store (called in App)
│  └─ useHistorySync.ts        Saves history to localStorage (called in App)
└─ components/
   ├─ Card.tsx                 Page shell: title + main content
   ├─ ConverterSection.tsx     Amount, from/to, swap, convert, message, result
   ├─ HistorySection.tsx       Filter + list + totals
   ├─ FilterBar.tsx            Title and currency filter
   ├─ HistoryList.tsx          List of past conversions
   ├─ HistoryItem.tsx          One row: text + delete button
   ├─ HistoryTotalResult.tsx   Totals per currency + clear button
   ├─ InputField.tsx           Base input: label + <input>
   ├─ InputNumber.tsx          InputField with number defaults
   ├─ SelectField.tsx          Label + <select>
   ├─ Button.tsx               Generic button
   └─ Message.tsx              Validation / loading message
```

## Component tree

```
App                            useLoadRates() + useHistorySync()  (run once, here)
└─ Card
   ├─ ConverterSection         useConverterStore() -> getSyncState, updateState
   │   reads rates from getSyncState.rates
   │   local state: amountText, result, message
   │   ├─ InputNumber          -> InputField
   │   ├─ SelectField (from)
   │   ├─ Button (Swap)
   │   ├─ SelectField (to)
   │   ├─ Button (Convert)
   │   ├─ Message
   │   └─ <output id="result">
   └─ HistorySection           useConverterStore() -> getSyncState; derives visibleHistory
       ├─ FilterBar            useConverterStore() -> getSyncState, updateState   -> SelectField
       ├─ HistoryList          useConverterStore() -> updateState
       │   └─ HistoryItem      -> Button (delete)
       └─ TotalResult          useConverterStore() -> updateState   -> Button (clear all)
```

`App` passes no props. Each component that needs state calls `useConverterStore()` itself.

## State management

`AppState` (`types.ts`) holds `from`, `to`, `history`, `filter`, `status` and `rates` (`null` until loaded).

`store.ts` has a `createStore(initialState)` function that keeps the state in a closure and returns three functions:

| Function | What it does |
|---|---|
| `getState()` | Returns the current `AppState` |
| `updateState(fn)` | Runs `fn(oldState)`, stores the result, and notifies subscribers. Skips if `fn` returns the same object |
| `subscribe(fn)` | Registers a subscriber and returns an unsubscribe function |

One instance is created at module load: `export const store = createStore(createInitialState())`. `createInitialState` reads the saved history and last id from `localStorage` once.

### How a component stays in sync

```ts
const getSyncState = useSyncExternalStore(store.subscribe, store.getState);
```

React calls `store.subscribe` when the component mounts and `store.getState` on each render. When `updateState` runs, every subscriber is notified, React reads the new state, and every component using the hook re-renders. Unsubscribing on unmount is handled by the function `subscribe` returns.

`useConverterStore` returns `{ getSyncState, updateState }`, where `getSyncState` is the current state.

### Changing state

All changes go through pure functions in `state.ts`, which take the old state and return a new one without mutating it:

- `AddConversion`, `removeConversion`, `swapCurrencies`, `clearVisibleHistory`
- `getVisibleHistory`, `getTotals`, `convert`

```ts
updateState(prev => removeConversion(prev, id));
```

Anything impure (the id from `nextId()`, the timestamp from `new Date()`) is created in the event handler and passed in as an argument, so updaters stay pure.

## Rates

`useLoadRates()` is called once, in `App`. Its `useEffect` calls `loadRates()` and writes the result into the store (`rates` and `status: "ready"`). Components never fetch rates themselves. They read `getSyncState.rates`, and show "Loading rates..." while `status` is `"loading"`.

## Data flow

- **Read:** a component calls `useConverterStore()` and reads `getSyncState`. It re-renders whenever the store changes.
- **Write:** a component calls `updateState(prev => newState)`. All subscribed components re-render with the new state.
- **Props:** parents pass only derived data to children (`visibleHistory`, `value`, `options`, `onChange`), not the state itself.
- **Local state:** values only one component needs (`amountText`, `result`, `message`) stay in `ConverterSection`.
- **Derived values:** `visibleHistory`, `currencies`, `statusIsLoading` and the totals are computed during render, not stored.

## Persistence

`storage.ts` reads and writes `history` and the last used id in `localStorage`. The initial state is loaded when the store is created. `useHistorySync()`, called once in `App`, saves them in an effect that only runs when `history` changes (`[getSyncState.history]`), so changing the filter or currencies does not write to `localStorage`.

## Known caveats

- `App` calls `useHistorySync`, which uses `useConverterStore` and so subscribes `App` to the store. `App` and its children re-render on every state change, even though the save itself only happens when `history` changes. Subscribing with `store.subscribe` inside the effect (or in `store.ts`) would avoid the re-render.
- `HistoryList` and `TotalResult` only need `updateState`, but calling `useConverterStore` subscribes them too. Importing `store` directly would avoid that.
- In development, StrictMode runs the `useLoadRates` effect twice, so rates may be requested twice.

## Conventions

- Props are declared with `interface`. Unions such as `CurrencyCode` use `type`.
- The amount input is controlled by a string (`amountText`) and parsed to a number only when Convert is clicked.
- Components with no props take no parameter.
