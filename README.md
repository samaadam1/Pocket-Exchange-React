# Pocket Exchange

A small currency converter built with React, TypeScript and Vite. Convert an amount between currencies, keep a history of conversions, filter that history by currency, and see totals per currency.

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
├─ main.tsx                    App entry point
├─ App.tsx                     Root component: gets the store, lays out the sections
├─ types.ts                    CurrencyCode, Conversion, AppState, statusState
├─ state.ts                    Pure state functions + id generator
├─ rates.ts                    Loads exchange rates
├─ storage.ts                  localStorage helpers (history, last id)
├─ hooks/
│  └─ useConverterStore.ts     Owns AppState, rates, loading and persistence
└─ components/
   ├─ Card.tsx                 Page shell: title + main content
   ├─ ConverterSection.tsx     Amount, from/to, swap, convert, message, result
   ├─ HistorySection.tsx       Filter + list + totals
   ├─ FilterBar.tsx            Title and currency filter
   ├─ HistoryList.tsx          List of past conversions with delete buttons
   ├─ TotalResult.tsx          Totals per currency + clear button
   ├─ InputField.tsx           Base input: label + <input>
   ├─ InputNumber.tsx          InputField with number defaults
   ├─ SelectField.tsx          Label + <select>
   ├─ Button.tsx               Generic button
   └─ Message.tsx              Validation / loading message
```

## Component tree

```
App                            useConverterStore() -> state, setState, rates
└─ Card
   ├─ ConverterSection         props: state, setState, rates
   │   local state: amountText, result, message
   │   ├─ InputNumber          -> InputField
   │   ├─ SelectField (from)
   │   ├─ Button (Swap)
   │   ├─ SelectField (to)
   │   ├─ Button (Convert)
   │   ├─ Message
   │   └─ <output id="result">
   └─ HistorySection           props: state, setState, rates
       derives: visibleHistory, currencies
       ├─ FilterBar            -> SelectField
       ├─ HistoryList          -> Button (delete) per row
       └─ TotalResult          -> Button (clear all)
```

## Data flow

- **Down:** `App` gets `state`, `setState` and `rates` from `useConverterStore` and passes them to the two sections as props. The sections pass smaller pieces (`visibleHistory`, `value`, `options`, `onChange`) to their children.
- **Up:** children never change state directly. They call the callbacks or `setState` they were given.
- **Local state:** values only one component needs (`amountText`, `result`, `message`) stay in `ConverterSection`.
- **Derived values:** `visibleHistory`, `currencies`, `statusIsLoading` and the totals are computed during render, not stored.

## State

`AppState` (`types.ts`) holds `from`, `to`, `history`, `filter` and `status`.

All changes go through pure functions in `state.ts`, which take the old state and return a new one without mutating it:

- `AddConversion`, `removeConversion`, `swapCurrencies`, `clearVisibleHistory`
- `getVisibleHistory`, `getTotals`, `convert`

Anything impure (the id from `nextId()`, the timestamp from `new Date()`) is created in the event handler and passed into these functions as arguments, so state updaters stay pure.

## Persistence

`useConverterStore` saves `history` and the last used id to `localStorage` through `storage.ts` whenever the history changes, and loads them on startup.

## Conventions

- Props are declared with `interface`. Unions such as `CurrencyCode` use `type`.
- Components render from props and state only. Side effects live in event handlers and `useEffect`.
- The amount input is controlled by a string (`amountText`) and parsed to a number only when Convert is clicked.
