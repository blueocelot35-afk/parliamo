/* =================================
   PARLIAMO — DASHBOARD VIEW
   ================================= */

export function renderDashboard() {
  return `
    <section class="dashboard">

      <header class="dashboard-header">
        <p class="label">IL TUO SPAZIO ITALIANO</p>
        <h1>Buongiorno!</h1>
        <p>Pronto a imparare qualcosa di nuovo?</p>
      </header>

      <section class="section">
        <h2>La tua giornata</h2>
        <div class="card">
          <h3>Today's learning plan</h3>
          <p>Un piccolo passo alla volta.</p>

          <ul>
            <li>Review your vocabulary</li>
            <li>Continue your current lesson</li>
            <li>Have a short conversation</li>
          </ul>
        </div>
      </section>

      <section class="section">
        <h2>La parola del giorno</h2>
        <div class="card">
          <h3>Benvenuto</h3>
          <p>Welcome</p>
          <p class="text-muted">Used when welcoming someone.</p>
        </div>
      </section>

      <section class="section">
        <h2>Il tuo progresso</h2>
        <div class="card">
          <p>Your Italian journey starts here.</p>
          <p class="text-muted">
            Your learning progress will appear here.
          </p>
        </div>
      </section>

    </section>
  `;
}
