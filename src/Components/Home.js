export default function Home() {
  return (
    <section className="page page-home">
      <div className="hero">
        <h2>Welcome to MySite</h2>
        <p>
          A simple example React app with routing. Use the links above to
          navigate — no page reloads.
        </p>
        <p className="hero-cta">
          <a className="btn" href="/about">Learn more about us</a>
        </p>
      </div>

      <div className="features">
        <article className="feature">
          <h3>Fast</h3>
          <p>Client-side routing keeps navigation instant and smooth.</p>
        </article>

        <article className="feature">
          <h3>Simple</h3>
          <p>Clean code structure and reusable components.</p>
        </article>

        <article className="feature">
          <h3>Extensible</h3>
          <p>Add nested routes, auth, or a backend as needed.</p>
        </article>
      </div>
    </section>
  );
}
