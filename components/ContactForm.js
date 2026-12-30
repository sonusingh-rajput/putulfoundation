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
      className="bg-white border border-slate-200 border-b-[5px] border-b-[#F2B33D] rounded-[20px] p-6 md:p-8 shadow-[0_10px_28px_rgba(11,37,69,0.06)] grid gap-4"
      onSubmit={send}
    >
      <h3 className="text-xl font-bold text-[#5E160D]">Send Us a Message</h3>
      <label className="grid gap-1.5 text-sm font-semibold text-[#5E160D]">
        Name
        <input
          name="name"
          required
          className="font-normal px-3.5 py-2.5 border border-slate-300 rounded-lg bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-[#C4161C]"
        />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-[#5E160D]">
        Phone
        <input
          name="phone"
          type="tel"
          className="font-normal px-3.5 py-2.5 border border-slate-300 rounded-lg bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-[#C4161C]"
        />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-[#5E160D]">
        Message
        <textarea
          name="message"
          rows="5"
          required
          className="font-normal px-3.5 py-2.5 border border-slate-300 rounded-lg bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-[#C4161C]"
        />
      </label>
      <button
        disabled={!email}
        className="inline-flex items-center justify-center rounded-full bg-[#C4161C] hover:bg-[#5E160D] text-white font-bold px-6 py-2.5 transition-colors cursor-pointer disabled:opacity-50"
      >
        Send by Email
      </button>
      {!email && <small className="text-slate-500">The form will work once an email address is added.</small>}
    </form>
  );
}
