const css = `
.order {
  --bg: #1f3a5f;
  --paper: #fdfdfb;
  --ink: #14233a;
  --mark: #ffc83d;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  box-sizing: border-box;
  background: var(--bg);
  font-family: "Trebuchet MS", "Segoe UI", sans-serif;
}
.ticket {
  width: min(100%, 380px);
  background: var(--paper);
  color: var(--ink);
  padding: 36px 30px 48px;
  /* torn receipt edge */
  mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 20px 100%;
}
.ticket h1 {
  margin: 0 0 12px;
  font-size: 2.2rem;
  line-height: 1.1;
}
.ticket p { margin: 0; line-height: 1.6; }
.steps {
  list-style: none;
  margin: 28px 0 0;
  padding: 20px 0 0;
  border-top: 2px dashed #14233a55;
}
.steps li {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
}
.steps .now {
  font-weight: 700;
  background: linear-gradient(transparent 55%, var(--mark) 55%);
}
.steps .later { opacity: 0.55; }
.dots::after {
  content: "";
  animation: dots 1.6s steps(1) infinite;
}
@keyframes dots {
  25% { content: "."; }
  50% { content: ".."; }
  75% { content: "..."; }
}
@media (prefers-reduced-motion: reduce) {
  .dots::after { animation: none; content: "..."; }
}
`;

export function Order() {
  return (
    <main className="order">
      <style>{css}</style>
      <section className="ticket">
        <h1>Your orders page  are being prepared</h1>
        <p>
          We’re still building this page. Soon you’ll be able to place,
          track and manage your orders here.
        </p>
        <ul className="steps">
          <li>
            <span>Planning</span>
            <span>Done</span>
          </li>
          <li className="now">
            <span>Building</span>
            <span>
              In progress<span className="dots" aria-hidden="true" />
            </span>
          </li>
          <li className="later">
            <span>Launch</span>
            <span>Coming soon</span>
          </li>
        </ul>
      </section>
    </main>
  );
}