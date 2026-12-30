"use client";

export default function ContactForm({ email }) {
  function send(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get("message")}\n\nFrom: ${f.get("name")}\nPhone: ${f.get("phone")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      "Website enquiry"
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      className="bg-white border border-[#EEDFC8] border-t-[5px] border-t-crimson rounded-2xl p-6 md:p-8 shadow-sm grid gap-4"
      onSubmit={send}
    >
      <h3 className="font-serif text-xl font-bold text-maroon">Send Us a Message</h3>
      <label className="grid gap-1.5 text-sm font-semibold text-maroon">
        Name
        <input
          name="name"
          required
          className="font-normal px-3.5 py-2.5 border border-[#D9C6AA] rounded-lg bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-gold"
        />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-maroon">
        Phone
        <input
          name="phone"
          type="tel"
          className="font-normal px-3.5 py-2.5 border border-[#D9C6AA] rounded-lg bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-gold"
        />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-maroon">
        Message
        <textarea
          name="message"
          rows="5"
          required
          className="font-normal px-3.5 py-2.5 border border-[#D9C6AA] rounded-lg bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-gold"
        />
      </label>
      <button
        disabled={!email}
        className="inline-flex items-center justify-center rounded-full bg-crimson text-white font-semibold px-6 py-2.5 hover:bg-maroon transition-colors cursor-pointer disabled:opacity-50"
      >
        Send by Email
      </button>
      {!email && <small className="text-[#6E5D53]">The form will work once an email address is added.</small>}
    </form>
  );
}
