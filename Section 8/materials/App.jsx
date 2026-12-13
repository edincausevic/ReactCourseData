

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

      <a 
        href="https://edincausevic.github.io/course_promotions/" 
        target="_blank" 
        rel="noopener noreferrer"
        style="
          position: fixed;
          bottom: 24px;
          right: 24px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 20px;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          color: #ffffff;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          border-radius: 50px;
          box-shadow: 0 10px 25px -5px rgba(29, 78, 216, 0.4), 0 8px 10px -6px rgba(29, 78, 216, 0.4);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 9999;
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.15);
        "
        onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 15px 30px -5px rgba(29, 78, 216, 0.5), 0 10px 12px -6px rgba(29, 78, 216, 0.5)';"
        onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 10px 25px -5px rgba(29, 78, 216, 0.4), 0 8px 10px -6px rgba(29, 78, 216, 0.4)';"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="18" 
          height="18" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          stroke-width="2.5" 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          style="flex-shrink: 0;"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path>
          <path d="M6 6h10"></path>
          <path d="M6 10h10"></path>
        </svg>
        <span>Explore My Courses</span>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          stroke-width="2.5" 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          style="flex-shrink: 0; opacity: 0.8;"
        >
          <path d="M7 17l9-9"></path>
          <path d="M7 7h10v10"></path>
        </svg>
      </a>
    </div>
  );
}

