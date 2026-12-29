const css = `
.your-order {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  box-sizing: border-box;
  background: #1f3a5f;
  font-family: "Trebuchet MS", "Segoe UI", sans-serif;
}
.your-order .slip {
  width: min(100%, 380px);
  background: #fdfdfb;
  color: #14233a;
  padding: 36px 30px 48px;
  mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 20px 100%;
}
.your-order h1 {
  margin: 0 0 12px;
  font-size: 2.2rem;
  line-height: 1.1;
}
.your-order p { margin: 0; line-height: 1.6; }
.your-order .rows {
  margin-top: 28px;
  padding-top: 20px;
  border-top: 2px dashed #14233a55;
}
.your-order .row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
}
.your-order .bar {
  height: 12px;
  border-radius: 6px;
  background: #14233a1f;
  animation: pulse 1.6s ease-in-out infinite;
}
@keyframes pulse { 50% { opacity: 0.35; } }
.your-order .status {
  margin-top: 20px;
  font-weight: 700;
  text-align: center;
  background: linear-gradient(transparent 55%, #ffc83d 55%);
}
@media (prefers-reduced-motion: reduce) {
  .your-order .bar { animation: none; }
}
`;

export function YourOrder() {
  return (
    <main className="your-order">
      <style>{css}</style>
      <section className="slip">
        <h1>Your order history page is on the way</h1>
        <p>Soon you’ll find all your past and current orders here.</p>
        <div className="rows" aria-hidden="true">
          {[60, 45, 52].map((width) => (
            <div className="row" key={width}>
              <span className="bar" style={{ width: `${width}%` }} />
              <span className="bar" style={{ width: "18%" }} />
            </div>
          ))}
        </div>
        <p className="status">Feature in progress</p>
      </section>
    </main>
  );
}