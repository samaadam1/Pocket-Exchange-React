import { useState, useEffect } from 'react'
import type { AppState, CurrencyCode } from './types'
import { loadRates } from './rates'
import {
  convert, AddConversion, swapCurrencies, getVisibleHistory, removeConversion, getTotals, clearVisibleHistory
  , setLastId, nextId
} from './state'
import { loadHistory, saveHistory, saveLastId, loadLastId } from './storage'

const initialState: AppState = {
  from: "EUR",
  to: "EGP",
  amount: 0,
  history: [],
  filter: "",
  status: "loading",
}

function App() {

  // instead of createStore(initialState) (stores data);
  const [state, setState] = useState<AppState>(() => {
    const savedHistory = loadHistory()
    setLastId(loadLastId())
    return savedHistory ? { ...initialState, history: savedHistory } : initialState
  })

  const [rates, setRates] = useState<Record<CurrencyCode, number> | null>(null)
  const [result, setResult] = useState("")
  const [message, setMessage] = useState("")
  const [amountText, setAmountText] = useState("")

  const statusIsLoading = state.status === "loading"
  const currencies = rates ? (Object.keys(rates) as CurrencyCode[]) : []
  const visibleHistory = getVisibleHistory(state)
  const totalResults = getTotals(visibleHistory)

  // do this once, when the component first appears

  useEffect(() => {
    //loaded is the object loadRates() returned
    loadRates().then((loaded) => {
      setRates(loaded)
      setState((prev) => ({ ...prev, status: "ready" }))
    })
  }, [])

  useEffect(() => {
    saveHistory(state)
    saveLastId()
  }, [state.history]) // save history and lastId whenever the history changes

  function handleConvert() {
    if (!rates) return

    if (!state.from || !state.to) {
      setMessage("Please fill in all fields")
      setResult("")
      return
    }
    if (isNaN(state.amount)) {
      setMessage("Enter a valid amount")
      setResult("")
      return
    }
    else if (state.amount < 0) {
      setMessage("Enter an amount greater than 0")
      setResult("")
      return
    }
    else if (state.amount === 0) {
      setMessage("Amount cannot be zero")
      setResult("")
      return
    }

    const value = convert(state.amount, state.from, state.to, rates)
    setMessage("")
    setResult(`${state.amount} ${state.from} = ${value.toFixed(2)} ${state.to}`)
    const id = nextId()
    setState(prev => AddConversion(prev, value, id))
  }

  function handleDelete(id: number) {
    setState(prev => removeConversion(prev, id))
  } // dumb component and 

  return (
    <>
      <header className="header">
        <h1>Pocket Exchange</h1>
      </header>

      <main className="main">
        <section className="covertion">
          <div className="convertion_input">
            <div>
              <label htmlFor="amount">Amount:</label>
              <input type="number" id="amount" placeholder="0.00" min="0" step="any"
                value={amountText}
                onChange={(e) => {
                  setAmountText(e.target.value)
                  setState(prev => ({ ...prev, amount: Number(e.target.value) }))
                }}
              />
            </div>
            <div>
              <label htmlFor="from">From:</label>
              <select id="from" value={state.from}
                onChange={(e) => setState(prev => ({ ...prev, from: e.target.value as CurrencyCode }))}>
                {currencies.map(code => <option key={code} value={code}>{code}</option>)}
              </select>
            </div>
            <button id="swap"
              onClick={() => setState(prev => swapCurrencies(prev))}>
              Swap
            </button>
            <div>
              <label htmlFor="to">To:</label>
              <select id="to" value={state.to}
                onChange={(e) => setState(prev => ({ ...prev, to: e.target.value as CurrencyCode }))}>
                {currencies.map(code => <option key={code} value={code}>{code}</option>)}
              </select>
            </div>
          </div>
          <button className="convert" disabled={statusIsLoading} onClick={handleConvert}>Convert</button>
          <output id="message" className={statusIsLoading ? "loading" : ""}> {/* #message.loading */}
            {statusIsLoading ? "Loading rates..." : message}
          </output>
          <output id="result">{result}</output>
        </section>
        <hr />

        <section className="history">
          <div className="history_header">
            <span>History</span>
            <div className="history_filter">
              <label htmlFor="filter_history">Filter:</label>
              <select id="filter_history"
                value={state.filter}
                onChange={(e) => {
                  const selectedFilter = e.target.value as CurrencyCode | ""
                  setState(prev => ({ ...prev, filter: selectedFilter }))
                }}>
                <option value="">All</option>
                {currencies.map(code => <option key={code} value={code}>{code}</option>)}
              </select>
            </div>
          </div>
          <hr />
          <ul id="history_list">
            {
              visibleHistory.map(conversion => (
                <li key={conversion.id}>
                  <span className="history_item_text">
                    {conversion.amount} {conversion.from} = {conversion.result.toFixed(2)} {conversion.to}
                  </span>
                  <button
                    type="button"
                    className="conversion_delete_button"
                    data-id={conversion.id}
                    onClick={() => handleDelete(conversion.id)}
                  >
                    x
                  </button>
                </li>
              ))}
          </ul>
          <hr />
          <div className="history_footer">
            <span>Totals: </span>
            <output id="total_conversions">
              {// gives [key, value] pairs
                Object.entries(totalResults).map(([code, total]) => (
                  <span key={code}>{code}: {total.toFixed(2)} | </span>
                ))}
            </output>
            <button className="clear_history"
              onClick={() => setState(prev => clearVisibleHistory(prev))}>
              Clear All
            </button>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
