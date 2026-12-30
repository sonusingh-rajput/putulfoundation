"use client";

export default function ContactForm({ email }) {
  // No server or database: opens the visitor's own email app.
  function send(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get("message")}\n\nFrom: ${f.get("name")}\nPhone: ${f.get("phone")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form className="card pad form" onSubmit={send}>
      <label>Name<input name="name" required /></label>
      <label>Phone<input name="phone" type="tel" /></label>
      <label>Message<textarea name="message" rows="5" required /></label>
      <button className="btn" disabled={!email}>Send by email</button>
      {!email && <small>The form will work once an email address is added.</small>}
    </form>
  );
}
