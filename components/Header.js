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
      <div className="hidden md:block bg-maroon text-sand text-sm py-2 border-b border-gold/25">
        <div className="max-w-6xl mx-auto px-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <a href={`tel:${site.phone}`} className="hover:text-gold transition-colors">
              {site.phone}
            </a>
            <span className="opacity-40">/</span>
            <a href={`tel:${site.phoneAlt}`} className="hover:text-gold transition-colors">
              {site.phoneAlt}
            </a>
            <span className="opacity-40">·</span>
            <span className="text-sand/85">{site.altAddress}</span>
          </div>
          <span className="rounded-full bg-gold/15 text-gold border border-gold/40 px-3 py-0.5 text-xs font-semibold">
            12A &amp; 80-G Registered Trust
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-[3px] border-crimson shadow-[0_4px_24px_rgba(94,22,13,0.06)]">
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between flex-wrap gap-3">
          <Link href="/" onClick={() => setOpen(false)} className="shrink-0">
            <img
              src={site.logo || "/logo.webp"}
              alt={`${site.name}, ${site.tagline}`}
              className="h-12 md:h-14 w-auto"
            />
          </Link>

          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="md:hidden border border-maroon/40 text-maroon rounded-lg px-3.5 py-1.5 text-base font-semibold cursor-pointer hover:bg-sand"
          >
            {open ? "Close" : "Menu"}
          </button>

          <nav
            className={`${
              open ? "flex" : "hidden"
            } md:flex w-full md:w-auto flex-col md:flex-row items-start md:items-center gap-3 md:gap-7 py-3 md:py-0 font-semibold text-base md:text-[17px]`}
          >
            {links.map(([h, n]) => (
              <Link
                key={h}
                href={h}
                onClick={() => setOpen(false)}
                className={`relative py-1 transition-colors hover:text-crimson ${
                  active(h)
                    ? "text-crimson after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-gold"
                    : "text-maroon"
                }`}
              >
                {n}
              </Link>
            ))}

            {/* Events Dropdown Menu */}
            <div
              className="relative w-full md:w-auto"
              onMouseEnter={() => setEventsOpen(true)}
              onMouseLeave={() => setEventsOpen(false)}
            >
              <div className="flex items-center gap-1">
                <Link
                  href="/events/"
                  onClick={() => {
                    setOpen(false);
                    setEventsOpen(false);
                  }}
                  className={`relative py-1 transition-colors hover:text-crimson ${
                    active("/events/")
                      ? "text-crimson after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-gold"
                      : "text-maroon"
                  }`}
                >
                  Events
                </Link>
                <button
                  type="button"
                  aria-label="Toggle events menu"
                  aria-expanded={eventsOpen}
                  onClick={() => setEventsOpen(!eventsOpen)}
                  className="p-1 text-maroon hover:text-crimson cursor-pointer text-sm"
                >
                  ▾
                </button>
              </div>

              <div
                className={`${
                  eventsOpen ? "block" : "hidden"
                } md:absolute md:left-0 md:top-full md:pt-2 w-full md:w-64 z-40`}
              >
                <div className="bg-white md:border md:border-[#EEDFC8] md:rounded-2xl md:shadow-xl py-2 pl-3 md:pl-0">
                  <Link
                    href="/events/"
                    onClick={() => {
                      setOpen(false);
                      setEventsOpen(false);
                    }}
                    className="block px-4 py-2 text-[15px] font-bold text-crimson hover:bg-sand transition-colors"
                  >
                    All Events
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
                      className="block px-4 py-2 text-[15px] text-maroon hover:bg-sand hover:text-crimson transition-colors"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/contact/"
              onClick={() => setOpen(false)}
              className={`relative py-1 transition-colors hover:text-crimson ${
                active("/contact/")
                  ? "text-crimson after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-gold"
                  : "text-maroon"
              }`}
            >
              Contact
            </Link>

            <Link
              href="/donate/"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-crimson text-white px-6 py-2 text-base font-semibold hover:bg-maroon transition-all duration-200 shadow-sm"
            >
              Donate
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
