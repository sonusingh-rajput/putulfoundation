"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site, categories } from "@/data";

const links = [
  ["/", "Home"],
  ["/about/", "About"],
  ["/members/", "Members"],
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const active = (h) => (h === "/" ? path === "/" : path.startsWith(h.slice(0, -1)));

  return (
    <>
      <div className="hidden md:block bg-[#5E160D] text-[#F8EBD8] text-sm py-2 border-b border-[#F2B33D]/25">
        <div className="max-w-6xl mx-auto px-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <a href={`tel:${site.phone}`} className="hover:text-[#F2B33D] transition-colors">
              {site.phone}
            </a>
            <span className="opacity-35">/</span>
            <a href={`tel:${site.phoneAlt}`} className="hover:text-[#F2B33D] transition-colors">
              {site.phoneAlt}
            </a>
            <span className="opacity-35">·</span>
            <span className="text-[#F8EBD8]/85">{site.altAddress}</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-[3px] border-[#C4161C] shadow-[0_4px_20px_rgba(94,22,13,0.07)]">
        <div className="max-w-6xl mx-auto px-5 py-2.5 flex items-center justify-between flex-wrap gap-3">
          <Link href="/" onClick={() => setOpen(false)} className="shrink-0">
            <img
              src={site.logo || "/logo.webp"}
              alt={`${site.name}, ${site.tagline}`}
              className="h-11 md:h-[52px] w-auto"
            />
          </Link>

          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="md:hidden border border-[#5E160D]/30 text-[#5E160D] rounded-lg p-2 cursor-pointer hover:bg-[#F8EBD8] transition-colors"
          >
            {open ? (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>

          <nav
            className={`${open ? "flex" : "hidden"
              } md:flex w-full md:w-auto flex-col md:flex-row items-start md:items-center gap-3 md:gap-5 py-3 md:py-0 font-semibold text-base md:text-lg`}
          >
            {links.map(([h, n]) => (
              <Link
                key={h}
                href={h}
                onClick={() => setOpen(false)}
                className={`relative py-1.5 transition-colors hover:text-[#C4161C] ${active(h)
                  ? "text-[#C4161C] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-[#F2B33D]"
                  : "text-[#5E160D]"
                  }`}
              >
                {n}
              </Link>
            ))}

            {/* Events Dropdown Menu */}
            <div
              className="relative w-full md:w-auto"
              onMouseEnter={() => {
                if (typeof window !== "undefined" && window.innerWidth >= 768) setEventsOpen(true);
              }}
              onMouseLeave={() => {
                if (typeof window !== "undefined" && window.innerWidth >= 768) setEventsOpen(false);
              }}
            >
              <div className="flex items-center justify-between md:justify-start gap-1 w-full md:w-auto">
                <Link
                  href="/events/"
                  onClick={() => {
                    setOpen(false);
                    setEventsOpen(false);
                  }}
                  className={`relative py-1.5 transition-colors hover:text-[#C4161C] ${active("/events/")
                    ? "text-[#C4161C] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-[#F2B33D]"
                    : "text-[#5E160D]"
                    }`}
                >
                  Events
                </Link>
                <button
                  type="button"
                  aria-label="Toggle events menu"
                  aria-expanded={eventsOpen}
                  onClick={(e) => {
                    e.stopPropagation();
                    setEventsOpen((prev) => !prev);
                  }}
                  className="px-3 py-2 md:p-0.5 text-[#5E160D] hover:text-[#C4161C] cursor-pointer leading-none rounded-lg"
                >
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${eventsOpen ? "rotate-180" : ""
                      }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>

              <div
                className={`${eventsOpen ? "block" : "hidden"
                  } md:absolute md:left-0 md:top-full md:pt-2.5 w-full md:w-72 z-40`}
              >
                <div className="bg-white md:border md:border-[#EEDFC8] md:border-t-[3px] md:border-t-[#F2B33D] md:rounded-2xl md:shadow-[0_16px_40px_rgba(94,22,13,0.14)] py-2 pl-3 md:pl-0">
                  <Link
                    href="/events/"
                    onClick={() => {
                      setOpen(false);
                      setEventsOpen(false);
                    }}
                    className="flex items-center justify-between px-4 py-2 text-sm font-bold text-[#C4161C] hover:bg-[#FFF9F0] transition-colors"
                  >
                    <span>All Events</span>
                    <span className="text-xs">→</span>
                  </Link>
                  <div className="my-1 border-t border-[#F4E9D8]" />
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/events/category/${c.slug}/`}
                      onClick={() => {
                        setOpen(false);
                        setEventsOpen(false);
                      }}
                      className="flex items-center justify-between px-4 py-2 text-sm text-[#5E160D] hover:bg-[#FFF9F0] hover:text-[#C4161C] transition-colors"
                    >
                      <span>{c.name}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#6E5D53] bg-[#F8EBD8] px-2 py-0.5 rounded-full">
                        {c.group}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/contact/"
              onClick={() => setOpen(false)}
              className={`relative py-1.5transition-colors hover:text-[#C4161C] ${active("/contact/")
                ? "text-[#C4161C] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-[#F2B33D]"
                : "text-[#5E160D]"
                }`}
            >
              Contact
            </Link>

            <Link
              href="/donate/"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#C4161C] to-[#5E160D] text-white px-5 py-1.5 text-base font-bold hover:from-[#5E160D] hover:to-[#C4161C] transition-all duration-200 shadow-sm hover:-translate-y-0.5"
            >
              Donate <span className="text-[#F2B33D]">♥</span>
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
