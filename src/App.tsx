function App() {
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
              <input type="number" id="amount" placeholder="0.00" min="0" step="any" />
            </div>
            <div>
              <label htmlFor="from">From:</label>
              <select id="from">
                {/* options will be rendered from the currency list */}
              </select>
            </div>
            <button id="swap">Swap</button>
            <div>
              <label htmlFor="to">To:</label>
              <select id="to">
                {/* options will be rendered from the currency list */}
              </select>
            </div>
          </div>
          <button id="convert">Convert</button>
          <output id="message"></output>
          <output id="result"></output>
        </section>
        <hr />

        <section className="history">
          <div className="history_header">
            <span>History</span>
            <div className="history_filter">
              <label htmlFor="filter_history">Filter:</label>
              <select id="filter_history" defaultValue="">
                <option value="">All</option>
                {/* currency options will be rendered here */}
              </select>
            </div>
          </div>
          <hr />
          <ul id="history_list">
            {/* Each history item will be rendered here from state, replacing the old <template>:
            <li key={conversion.id}>
              <span className="history_item_text"></span>
              <button
                type="button"
                className="conversion_delete_button"
                data-id={conversion.id}
                onClick={() => handleDelete(conversion.id)}
              >
                x
              </button>
            </li>
            */}
          </ul>
          <hr />
          <div className="history_footer">
            <span>Totals: </span>
            <output id="total_conversions">0</output>
            <button id="clear_history">Clear All</button>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
