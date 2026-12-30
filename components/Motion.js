"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CountUp({ value, label }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`bg-white border border-[#EEDFC8] border-t-4 border-t-gold rounded-2xl px-5 py-6 text-center shadow-[0_12px_32px_rgba(94,22,13,0.08)] transition-all duration-700 ${
        shown ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
      }`}
    >
      <strong className="block font-serif text-2xl md:text-3xl text-crimson leading-tight">
        {value}
      </strong>
      <span className="block mt-1 text-sm font-semibold text-[#6E5D53]">{label}</span>
    </div>
  );
}

export function HeroSlider({ slides, tagline, title, intro }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!slides || slides.length <= 1) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides]);

  return (
    <section className="relative overflow-hidden bg-maroon text-white min-h-[540px] md:min-h-[620px] flex items-center">
      {slides.map((s, idx) => (
        <div
          key={s.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === active ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <img
            src={s.src}
            alt={s.alt}
            className="w-full h-full object-cover animate-kenburns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-maroon/95 via-maroon/80 to-crimson/45" />
        </div>
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-5 py-20 md:py-28 w-full">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/40 px-4 py-1 text-xs md:text-sm font-semibold uppercase tracking-widest text-gold mb-5">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            {tagline} · Registered Trust (12A &amp; 80-G)
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white leading-[1.12] mb-5">
            {title}
          </h1>
          <p className="text-base md:text-lg text-ivory/90 leading-relaxed mb-8">
            {intro}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/events/"
              className="inline-flex items-center gap-2 rounded-full bg-gold text-maroon font-semibold px-7 py-3 text-base hover:bg-white transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
            >
              Discover Our Work <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/donate/"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 text-white font-semibold px-7 py-3 text-base hover:bg-white/15 transition-all duration-200"
            >
              Make a Donation
            </Link>
          </div>

          {slides.length > 1 && (
            <div className="flex items-center gap-2.5 mt-10">
              {slides.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`Slide ${idx + 1}: ${s.alt}`}
                  onClick={() => setActive(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === active ? "w-9 bg-gold" : "w-2.5 bg-white/45 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
