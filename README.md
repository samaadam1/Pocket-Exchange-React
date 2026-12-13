# Pocket Exchange

A small currency converter built with React, TypeScript and Vite. Convert an amount between currencies, keep a history of conversions, filter that history by currency, and see totals per currency.

State is managed with `useReducer` and React Context. One provider holds the state, and any component can read it or dispatch actions without props.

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
├─ main.tsx                    Entry point: renders <AppProvider><App /></AppProvider>
├─ App.tsx                     Layout: Card with the two sections
├─ types.ts                    CurrencyCode, Conversion, AppState, statusState
├─ state.ts                    Pure state functions + id generator
├─ reducer.ts                  Action type + reducer(state, action)
├─ rates.ts                    Loads exchange rates
├─ storage.ts                  localStorage helpers (history, last id)
├─ store.ts                    Earlier external-store version (no longer used)
├─ hooks/
│  └─ AppProvider.tsx          useReducer + three contexts + useAppState / useRates / useAppDispatch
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
AppProvider                    useReducer(reducer) + rates; provides 3 contexts
└─ App
   └─ Card
      ├─ ConverterSection      reads: state, rates   dispatches: setFrom, setTo, swapCurrencies, addConversion
      │   local state: amountText, result, message
      │   ├─ InputNumber       -> InputField
      │   ├─ SelectField (from)
      │   ├─ Button (Swap)
      │   ├─ SelectField (to)
      │   ├─ Button (Convert)
      │   ├─ Message
      │   └─ <output id="result">
      └─ HistorySection        reads: state; derives visibleHistory
          ├─ FilterBar         reads: state, rates   dispatches: setFilter  -> SelectField
          ├─ HistoryList       dispatches: deleteConversion
          │   └─ HistoryItem   -> Button (delete)
          └─ TotalResult       dispatches: clearVisibleHistory  -> Button (clear all)
```

## State management

`AppProvider` (`hooks/AppProvider.tsx`) is the only place that calls `useReducer`, so there is exactly one copy of the state. It exposes three contexts:

| Context | Hook | Holds | Changes |
|---|---|---|---|
| `StateContext` | `useAppState()` | `AppState` | on every update |
| `RatesContext` | `useRates()` | exchange rates or `null` | once, when loaded |
| `DispatchContext` | `useAppDispatch()` | `dispatch` | never |

They are separate so a component that only dispatches (for example the delete button) does not re-render when the state changes.

Components call a hook only if they need it: `useAppState()` to display something, `useAppDispatch()` to change something, `useRates()` for the currency list or conversion.

## Actions

All state changes are described by actions (`reducer.ts`) and handled by `reducer(state, action)`, which calls the pure functions in `state.ts`:

| Action | Effect |
|---|---|
| `setFrom` / `setTo` | Change the from / to currency |
| `swapCurrencies` | Swap from and to |
| `setFilter` | Set the history filter (`""` = All) |
| `addConversion` | Add a conversion to the history (payload: `amount`, `result`, `id`, `date`) |
| `deleteConversion` | Remove one conversion by id |
| `clearVisibleHistory` | Remove every conversion matching the current filter |
| `ratesLoaded` | Set `status` to `"ready"` |

```tsx
const dispatch = useAppDispatch();
dispatch({ type: "deleteConversion", id });
```

Things that are only read, such as `getVisibleHistory` and `getTotals`, are not actions. They are computed from the state during render.

## Data flow

- **Read:** a component calls `useAppState()` or `useRates()`. It re-renders when that value changes.
- **Write:** a component calls `dispatch(action)`. The reducer returns a new state, and every component that reads the state re-renders.
- **Props:** parents still pass derived data to children (`visibleHistory`, `value`, `options`, `onChange`), but not `state` or `setState`.
- **Local state:** values only one component needs (`amountText`, `result`, `message`) stay in `ConverterSection`.
- **Derived values:** `visibleHistory`, `currencies`, `statusIsLoading` and the totals are computed during render, not stored.

## Purity

- The reducer and everything in `state.ts` are pure: they take the old state and return a new one without mutating it.
- Anything impure (the id from `nextId()`, the timestamp from `new Date()`) is created in the event handler and passed in through the action, so the reducer stays pure.
- Side effects live in event handlers and in `AppProvider`'s `useEffect`s (loading rates, saving history).

## Persistence

`AppProvider` loads `history` and the last used id from `localStorage` when the state is first created, and saves them through `storage.ts` whenever the history changes.

## Conventions

- Props are declared with `interface`. Unions such as `CurrencyCode` and `Action` use `type`.
- The amount input is controlled by a string (`amountText`) and parsed to a number only when Convert is clicked.
- Components with no props take no parameter.
