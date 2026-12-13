

export default function App() {

  return (
    <div className="app">
      <h1 className="app__title">TypeScript + React Demo</h1>

      <section className="section">
        <h2 className="section__title">Context + useState</h2>
        <div className="counter">
          <button >
            −
          </button>
          <span className="counter__value">1</span>
          <button>
            +
          </button>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">useFetch&lt;T&gt; — Random User</h2>

        <p className="status">Loading…</p>
        <p className="status status--error">Error msg</p>
        {/* 
            // UserCard Component //
         */}

        <button>
          Fetch another user
        </button>
      </section>

      <section className="section">
        <h2 className="section__title">Form with typed events</h2>
        {/* COMPONENT UserForm */}

          <ul className="friends-list">
              <li className="friends-list__item">
                <strong>John</strong> — john@email.com
              </li>
          </ul>
      </section>
    </div>
  );
}

