export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 800, margin: '40px auto', padding: 20 }}>
      <h1>Garage Door Ops Platform</h1>
      <p>Built for high-demand, low-supply markets: Fort Lauderdale, Rochester, Mableton and hundreds of other US towns.</p>
      <h2>Book a Repair</h2>
      <form style={{ display: 'grid', gap: 12 }}>
        <input placeholder="Your name" required />
        <input placeholder="Phone" required />
        <input placeholder="Address" required />
        <textarea placeholder="Issue (won't open, noisy, spring broken...)" rows={4} />
        <button type="submit" style={{ padding: 12, background: '#111', color: '#fff', border: 0 }}>Request Quote</button>
      </form>
      <p style={{ marginTop: 40, color: '#666' }}>Admin dashboard, job tracking, and SMS reminders come next. Deploy and customize.</p>
    </main>
  )
}