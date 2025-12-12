export default function Contact() {
  return (
    <section className="page page-contact">
      <h2>Contact</h2>
      <p>Have questions or feedback? Reach out — we'd love to hear from you.</p>

      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" />
        </label>

        <label>
          Email
          <input type="email" name="email" placeholder="you@example.com" />
        </label>

        <label>
          Message
          <textarea name="message" rows="5" placeholder="Say hello..." />
        </label>

        <button className="btn" type="submit">Send message</button>
      </form>
    </section>
  );
}
