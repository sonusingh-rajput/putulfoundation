"use client";
import { useState } from "react";

export default function ShareButtons({ title, slug, compact = false, inline = false }) {
  const [copied, setCopied] = useState(false);

  function getUrl() {
    if (typeof window === "undefined") return "";
    return `${window.location.origin}/events/${slug}/`;
  }

  async function handleNativeOrCopy(e) {
    e.preventDefault();
    e.stopPropagation();
    const url = getUrl();
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  function handleWhatsApp(e) {
    e.preventDefault();
    e.stopPropagation();
    const url = getUrl();
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  function handleFacebook(e) {
    e.preventDefault();
    e.stopPropagation();
    const url = getUrl();
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  if (compact) {
    if (inline) {
    return (
      <div className="inline-flex items-center gap-2">
        <button
          type="button"
          onClick={handleNativeOrCopy}
          className="inline-flex items-center gap-2 rounded-full bg-[#F8EBD8] hover:bg-[#F2B33D] text-[#5E160D] font-semibold px-5 py-2.5 text-sm transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4 text-[#C4161C]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
          </svg>
          <span>{copied ? "Copied ✓" : "Share"}</span>
        </button>
        <button
          type="button"
          onClick={handleWhatsApp}
          title="Share on WhatsApp"
          aria-label="Share on WhatsApp"
          className="w-10 h-10 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white grid place-items-center transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.52 14.01c-.23.65-1.35 1.25-1.88 1.33-.48.07-1.1.1-1.78-.11-.41-.13-.94-.31-1.61-.6-2.83-1.22-4.68-4.08-4.82-4.27-.14-.19-1.15-1.53-1.15-2.92s.73-2.07.99-2.35c.26-.28.57-.35.76-.35h.55c.18 0 .42-.07.65.5.23.57.79 1.97.86 2.11.07.14.12.31.02.5-.09.19-.14.31-.28.47-.14.16-.3.36-.42.48-.14.14-.29.29-.12.57.16.28.73 1.2 1.56 1.94 1.07.95 1.97 1.25 2.25 1.39.28.14.45.12.61-.07.16-.19.71-.83.9-1.11.19-.28.38-.23.64-.14.26.09 1.65.78 1.93.92.28.14.47.21.54.33.07.12.07.69-.16 1.34z" />
          </svg>
        </button>
      </div>
    );
  }

  return (
      <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={handleWhatsApp}
          title="Share on WhatsApp"
          aria-label="Share on WhatsApp"
          className="w-7 h-7 rounded-full bg-[#F8EBD8] hover:bg-[#16A34A] text-[#5E160D] hover:text-white grid place-items-center transition-colors cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.52 14.01c-.23.65-1.35 1.25-1.88 1.33-.48.07-1.1.1-1.78-.11-.41-.13-.94-.31-1.61-.6-2.83-1.22-4.68-4.08-4.82-4.27-.14-.19-1.15-1.53-1.15-2.92s.73-2.07.99-2.35c.26-.28.57-.35.76-.35h.55c.18 0 .42-.07.65.5.23.57.79 1.97.86 2.11.07.14.12.31.02.5-.09.19-.14.31-.28.47-.14.16-.3.36-.42.48-.14.14-.29.29-.12.57.16.28.73 1.2 1.56 1.94 1.07.95 1.97 1.25 2.25 1.39.28.14.45.12.61-.07.16-.19.71-.83.9-1.11.19-.28.38-.23.64-.14.26.09 1.65.78 1.93.92.28.14.47.21.54.33.07.12.07.69-.16 1.34z" />
          </svg>
        </button>
        <button
          type="button"
          onClick={handleNativeOrCopy}
          title={copied ? "Link Copied!" : "Share / Copy Link"}
          aria-label="Share or copy link"
          className="w-7 h-7 rounded-full bg-[#F8EBD8] hover:bg-[#C4161C] text-[#5E160D] hover:text-white grid place-items-center transition-colors cursor-pointer"
        >
          {copied ? (
            <span className="text-[10px] font-bold">✓</span>
          ) : (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
            </svg>
          )}
        </button>
      </div>
    );
  }

  if (inline) {
    return (
      <div className="inline-flex items-center gap-2">
        <button
          type="button"
          onClick={handleNativeOrCopy}
          className="inline-flex items-center gap-2 rounded-full bg-[#F8EBD8] hover:bg-[#F2B33D] text-[#5E160D] font-semibold px-5 py-2.5 text-sm transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4 text-[#C4161C]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
          </svg>
          <span>{copied ? "Copied ✓" : "Share"}</span>
        </button>
        <button
          type="button"
          onClick={handleWhatsApp}
          title="Share on WhatsApp"
          aria-label="Share on WhatsApp"
          className="w-10 h-10 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white grid place-items-center transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.52 14.01c-.23.65-1.35 1.25-1.88 1.33-.48.07-1.1.1-1.78-.11-.41-.13-.94-.31-1.61-.6-2.83-1.22-4.68-4.08-4.82-4.27-.14-.19-1.15-1.53-1.15-2.92s.73-2.07.99-2.35c.26-.28.57-.35.76-.35h.55c.18 0 .42-.07.65.5.23.57.79 1.97.86 2.11.07.14.12.31.02.5-.09.19-.14.31-.28.47-.14.16-.3.36-.42.48-.14.14-.29.29-.12.57.16.28.73 1.2 1.56 1.94 1.07.95 1.97 1.25 2.25 1.39.28.14.45.12.61-.07.16-.19.71-.83.9-1.11.19-.28.38-.23.64-.14.26.09 1.65.78 1.93.92.28.14.47.21.54.33.07.12.07.69-.16 1.34z" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 border-b-[4px] border-b-[#F2B33D] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
      <div className="flex items-center gap-2.5 text-[#5E160D] font-bold text-sm md:text-base">
        <svg className="w-5 h-5 text-[#C4161C]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
        </svg>
        <span>इस कार्यक्रम को शेयर करें (Share):</span>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleWhatsApp}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer"
        >
          WhatsApp
        </button>
        <button
          type="button"
          onClick={handleFacebook}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#5E160D] hover:bg-[#C4161C] text-white px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer"
        >
          Facebook
        </button>
        <button
          type="button"
          onClick={handleNativeOrCopy}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#F8EBD8] hover:bg-[#F2B33D] text-[#5E160D] px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer"
        >
          {copied ? "Link Copied ✓" : "Copy Link"}
        </button>
      </div>
    </div>
  );
}
