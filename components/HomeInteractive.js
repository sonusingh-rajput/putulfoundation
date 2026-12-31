"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  site,
  categories,
  impactStats,
  members,
} from "@/data";
import { categoryOf, formatDate } from "@/lib";
import PostCard, { Cover } from "@/components/PostCard";
import { Reveal } from "@/components/Motion";

const heroSlides = [
  { src: "/images/hero_images/Hero_image.jpg", alt: "Putul Foundation hero 1" },
  { src: "/images/hero_images/Hero_image1.jpg", alt: "Putul Foundation hero 2" },
  { src: "/images/hero_images/Hero_image2.jpg", alt: "Putul Foundation hero 3" },
];

const faqs = [
  {
    q: "Is Putul Foundation a registered charitable trust?",
    a: "Yes. Putul Foundation is a registered Public Charitable Trust under the Indian Trust Act 1882, holds a 12A Certificate from the Department of Income Tax (1961), and qualifies for donations under Section 80-G of the Income Tax Act.",
  },
  {
    q: "How can I donate and receive an 80-G tax exemption receipt?",
    a: "You can transfer directly to our Bank of India account (A/C: 441910110006422, IFSC: BKID0004419) listed on the Donate page, and share your transaction details with us via email at info@putulfoundation.org or phone for your official receipt.",
  },
  {
    q: "How can I volunteer for health camps or winter blanket drives in Patna?",
    a: "You can reach out through our Contact page or call +91-9835445596 / +91-7970574455. Volunteers are welcome for medical camps, Mahila Punarvas Grih outreach, and winter blanket distributions.",
  },
  {
    q: "How do players participate in Women's Cricket or AISVM Cricket tournaments?",
    a: "Trials and tournament announcements are published on our Events page under Women Cricket and AISVM Cricket. Teams and players can also contact our Patna office for upcoming tournament schedules.",
  },
];

const supporters = [
  { name: "Medical Volunteers & Doctors", note: "Supporting free health & lipid profile camps across Patna" },
  { name: "Bihar Cricket & Sports Fraternity", note: "Coaches, umpires, and Ranji players mentoring youth" },
  { name: "Community Donors & Well-Wishers", note: "Enabling winter blanket drives & year-round rehabilitation" },
  { name: "Local Civic & Cultural Partners", note: "Hosting seminars, Women's Day & Sewanjali programs" },
];

const mediaHighlights = [
  {
    tag: "Sports Press",
    title: "Sunaina Verma Memorial Women's Cricket & AISVM Press Conferences",
    text: "Covered across Patna's leading dailies for promoting women's cricket, state-level kabaddi, and national teams at Urja Stadium & Moin-ul-Haq Stadium.",
    href: "/events/category/women-cricket/",
  },
  {
    tag: "Healthcare & Relief",
    title: "Senior Citizen Health Camps & Mahila Punarvas Grih Pledge",
    text: "Recognized for year-round hygiene and medical support for women at MI Half Way Homes and free health check-up camps at police stations.",
    href: "/events/category/health/",
  },
  {
    tag: "Winter Welfare",
    title: "Annual Blanket Distribution & Lockdown Food Relief",
    text: "Community outreach delivering warm blankets during peak winter and essential food packets to vulnerable families in Patna.",
    href: "/events/category/blanket-distribution/",
  },
];

const accentPalette = [
  { border: "border-b-[#C4161C]", circle: "bg-[#FFEDD5]", pill: "bg-[#FFEDD5] text-[#C4161C]" },
  { border: "border-b-[#F2B33D]", circle: "bg-[#FEF3C7]", pill: "bg-[#FEF3C7] text-[#5E160D]" },
  { border: "border-b-[#E1442C]", circle: "bg-[#FEE2E2]", pill: "bg-[#FEE2E2] text-[#C4161C]" },
  { border: "border-b-[#C4161C]", circle: "bg-[#FFEDD5]", pill: "bg-[#FFEDD5] text-[#C4161C]" },
];

function SectionHeading({ eyebrow, darkText, highlightText, showPeopleIcon = false }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      <div className="flex items-center justify-center gap-3 mb-2">
        <span className="h-[1px] w-12 bg-[#C4161C]/60" />
        {showPeopleIcon ? (
          <svg className="w-7 h-7 text-[#5E160D]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
          </svg>
        ) : (
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C4161C]">
            {eyebrow}
          </span>
        )}
        <span className="h-[1px] w-12 bg-[#C4161C]/60" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-[#5E160D]">
        {darkText} <span className="text-[#C4161C]">{highlightText}</span>
      </h2>
      <div className="flex justify-center items-center gap-1 mt-3">
        <span className="h-1 w-10 rounded-full bg-[#5E160D]" />
        <span className="h-1 w-10 rounded-full bg-[#C4161C]" />
      </div>
    </div>
  );
}

function StatIcon({ index }) {
  const cls = "w-7 h-7 text-[#5E160D]";
  if (index === 0)
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    );
  if (index === 1)
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7" />
      </svg>
    );
  if (index === 2)
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-2 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm1-9V3.5L18.5 9H13z" />
      </svg>
    );
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L2 7v2h20V7L12 2zm-7 9v7H3v2h18v-2h-2v-7h-3v7h-2.5v-7h-3v7H8v-7H5z" />
    </svg>
  );
}

function CategoryIcon({ slug }) {
  const cls = "w-7 h-7 text-[#5E160D]";
  if (slug === "women-cricket" || slug === "aisvm-cricket")
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0011 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 003.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
      </svg>
    );
  if (slug === "health")
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    );
  if (slug === "blanket-distribution")
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-1 10H4V8h16v8z" />
      </svg>
    );
  if (slug === "arts-culture")
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3a9 9 0 000 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
      </svg>
    );
  if (slug === "seminar")
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    );
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2c1.1 3.1 3 4.8 3 7a3 3 0 11-6 0c0-2.2 1.9-3.9 3-7zm-7 12c0 3.87 3.13 7 7 7s7-3.13 7-7H5z" />
    </svg>
  );
}

export default function HomeInteractive({ recentEvents }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const [latest, ...rest] = recentEvents;

  return (
    <div className="bg-[#FFF9F0]">
      {/* 1. Hero Banner: Unchanged 3-Image Auto-Slide */}
      <section className="relative overflow-hidden bg-maroon text-white min-h-[540px] md:min-h-[600px] flex items-center">
        {heroSlides.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${idx === slideIdx ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D0905]/95 via-maroon/80 to-maroon/35" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 py-20 md:py-28 w-full">
          <div className="max-w-2xl">
            {/* <span className="inline-block rounded-full bg-gold/20 border border-gold/40 text-gold px-4 py-1 text-xs md:text-sm font-bold uppercase tracking-widest mb-5">
              {site.tagline} · 12A &amp; 80-G Registered Trust
            </span> */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.12] mb-5">
              Give your share
              <span className="block text-gold mt-1">to show you care!</span>
            </h1>
            <p className="text-base md:text-lg text-ivory/90 leading-relaxed mb-8">
              {site.intro}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/donate/"
                className="inline-flex items-center gap-2 rounded-full bg-gold hover:bg-white text-maroon font-bold px-7 py-3 text-base transition-all duration-200 shadow-lg hover:-translate-y-0.5"
              >
                DONATE NOW ♥
              </Link>
              <Link
                href="/events/"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 hover:bg-white/15 text-white font-semibold px-7 py-3 text-base transition-all duration-200"
              >
                Explore Events →
              </Link>
            </div>

            <div className="flex items-center gap-2 mt-10">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-label={`Slide ${idx + 1}: ${slide.alt}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === slideIdx ? "w-8 bg-gold" : "w-2.5 bg-white/45 hover:bg-white/75"
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Strip: Registered Public Charitable Trust */}
      {/* <section className="bg-white border-b border-[#EEDFC8] py-4 shadow-xs">
        <div className="max-w-6xl mx-auto px-5 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-[#5E160D]">
          <span className="inline-flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#C4161C] to-[#F2B33D]" />
            Registered Public Charitable Trust (Indian Trust Act 1882)
          </span>
          <div className="flex flex-wrap gap-4 text-xs md:text-sm text-slate-600">
            <span className="text-[#5E160D] font-semibold">✓ 12A Certified</span>
            <span className="text-[#C4161C] font-semibold">✓ 80-G Tax Exempt</span>
            <span className="text-[#C4161C] font-semibold">✓ Patna, Bihar</span>
          </div>
        </div>
      </section> */}

      {/* 3. Impact Numbers: Our Work in Numbers (Matching Mockup 1) */}
      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <SectionHeading
              darkText="Our Work in"
              highlightText="Numbers"
              showPeopleIcon
            />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {impactStats.map((s, idx) => {
              const p = accentPalette[idx % accentPalette.length];
              return (
                <Reveal key={idx} delay={idx * 60}>
                  <div
                    className={`bg-white border border-slate-200/80 border-b-[5px] ${p.border} rounded-[20px] p-5 flex items-center gap-4 shadow-[0_10px_28px_rgba(11,37,69,0.06)] hover:-translate-y-1 transition-all duration-300`}
                  >
                    <div
                      className={`w-14 h-14 rounded-full ${p.circle} grid place-items-center shrink-0`}
                    >
                      <StatIcon index={idx} />
                    </div>
                    <div>
                      <strong className="block text-xl font-bold text-[#5E160D] leading-tight">
                        {s.value}
                      </strong>
                      <span className="block text-xs text-slate-600 mt-0.5 leading-snug">
                        {s.label}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Latest Update: This Week */}
      {latest && (
        <section className="py-14 md:py-16 bg-white border-y border-slate-200/70">
          <div className="max-w-6xl mx-auto px-5">
            <Reveal>
              <SectionHeading
                eyebrow="Putul Foundation"
                darkText="Latest"
                highlightText="Update"
              />
              <Link
                href={`/events/${latest.slug}/`}
                className="group grid grid-cols-1 lg:grid-cols-12 bg-[#FFF9F0] border border-slate-200 border-b-[5px] border-b-[#C4161C] rounded-[24px] overflow-hidden shadow-[0_12px_32px_rgba(11,37,69,0.07)] hover:shadow-xl transition-all duration-300"
              >
                <div className="lg:col-span-6">
                  <Cover post={latest} tall />
                </div>
                <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-center">
                  <span className="inline-block self-start bg-[#FFEDD5] text-[#C4161C] font-bold text-xs uppercase tracking-wider rounded-full px-3.5 py-1 mb-3">
                    {categoryOf(latest.category)?.name}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#5E160D] group-hover:text-[#C4161C] transition-colors mb-3">
                    {latest.title}
                  </h3>
                  <p className="text-sm md:text-base text-slate-600 line-clamp-3 mb-5">
                    {latest.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-200">
                    <span>
                      {formatDate(latest.date)} · {latest.place}
                    </span>
                    <span className="font-bold text-[#C4161C] group-hover:translate-x-1 transition-transform">
                      Read Full Report →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )
      }

      {/* 5. Focus Areas: What We Do (Matching Mockup 3) */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <SectionHeading
              eyebrow="Focus Areas"
              darkText="What We"
              highlightText="Do"
            />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((c, idx) => {
              const p = accentPalette[idx % accentPalette.length];
              return (
                <Reveal key={c.slug} delay={idx * 50}>
                  <Link
                    href={`/events/category/${c.slug}/`}
                    className={`group flex items-start gap-4 h-full bg-white border border-slate-200/80 border-b-[5px] ${p.border} rounded-[20px] p-5 shadow-[0_10px_28px_rgba(11,37,69,0.06)] hover:-translate-y-1 transition-all duration-300`}
                  >
                    <div
                      className={`w-13 h-13 rounded-full ${p.circle} grid place-items-center shrink-0 mt-1`}
                    >
                      <CategoryIcon slug={c.slug} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-block rounded-full ${p.pill} px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-1.5`}
                      >
                        {c.group}
                      </span>
                      <h3 className="text-lg font-bold text-[#5E160D] group-hover:text-[#C4161C] transition-colors mb-1">
                        {c.name}
                      </h3>
                      <p className="text-xs text-slate-600 mb-2.5 leading-relaxed">{c.text}</p>
                      <span className="text-xs font-bold text-[#C4161C] inline-flex items-center group-hover:translate-x-1 transition-transform">
                        Explore →
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}

            <Reveal delay={350}>
              <Link
                href="/donate/"
                className="group flex flex-col justify-between h-full bg-gradient-to-br from-[#5E160D] to-[#7B1710] rounded-[20px] p-6 text-white shadow-[0_12px_30px_rgba(11,37,69,0.18)] hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#C4161C] text-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-2.5">
                    Join Us
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">
                    Support the <span className="text-[#C4161C]">Work</span>
                  </h3>
                  <p className="text-xs text-slate-200 leading-relaxed mb-4">
                    Every contribution helps build a meaningful life for one and all.
                  </p>
                </div>
                <span className="self-start inline-flex items-center rounded-full bg-[#C4161C] group-hover:bg-white group-hover:text-[#5E160D] text-white font-bold px-4 py-1.5 text-xs transition-colors">
                  Donate Now →
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Recent Events */}
      {
        rest.length > 0 && (
          <section className="bg-white py-16 md:py-20 border-y border-slate-200/70">
            <div className="max-w-6xl mx-auto px-5">
              <Reveal>
                <SectionHeading
                  eyebrow="Community Initiatives"
                  darkText="Recent"
                  highlightText="Events"
                />
              </Reveal>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.slice(0, 6).map((p, idx) => (
                  <Reveal key={p.slug} delay={idx * 60}>
                    <PostCard post={p} />
                  </Reveal>
                ))}
              </div>
              <div className="text-center mt-10">
                <Link
                  href="/events/"
                  className="inline-flex items-center rounded-full bg-[#5E160D] hover:bg-[#C4161C] text-white font-bold px-7 py-2.5 text-sm transition-colors shadow-sm"
                >
                  View All Events →
                </Link>
              </div>
            </div>
          </section>
        )
      }

      {/* 7. Flagship Event: Our Flagship Tournament */}
      <section className="max-w-6xl mx-auto px-5 py-16 md:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Flagship Event"
            darkText="Our Flagship"
            highlightText="Tournament"
          />
          <div className="bg-white border border-slate-200 border-b-[5px] border-b-[#F2B33D] rounded-[24px] overflow-hidden shadow-[0_12px_32px_rgba(11,37,69,0.07)] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 h-72 lg:h-full">
              <img
                src="/images/events/all-india-sunaina-verma-memorial-cricket-tournam.jpg"
                alt="All India Sunaina Verma Memorial Cricket Tournament"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 md:p-12">
              <span className="inline-block rounded-full bg-[#FEF3C7] text-[#5E160D] font-bold text-xs uppercase tracking-wider px-3 py-1 mb-3">
                AISVM &amp; Women&apos;s Cricket
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-[#5E160D] mb-4">
                All India Sunaina Verma Memorial Cricket Tournament
              </h3>
              <p className="text-base text-slate-600 leading-relaxed mb-4">
                Putul Foundation&apos;s premier annual sporting tribute in loving memory of Late
                Sunaina Verma, uniting top teams from across India in Patna.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Alongside AISVM, our Women&apos;s Cricket Tournament provides a competitive stage
                for talented female players across Bihar.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/events/category/aisvm-cricket/"
                  className="inline-flex items-center rounded-full bg-[#C4161C] hover:bg-[#5E160D] text-white font-semibold px-6 py-2.5 text-sm transition-colors"
                >
                  Explore AISVM Cricket →
                </Link>
                <Link
                  href="/events/category/women-cricket/"
                  className="inline-flex items-center rounded-full border border-[#5E160D] text-[#5E160D] hover:bg-slate-100 font-semibold px-6 py-2.5 text-sm transition-colors"
                >
                  Women&apos;s Cricket
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. Trust Section: Why You Can Trust Us */}
      <section className="bg-white py-16 border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <SectionHeading
              eyebrow="Transparency & Credibility"
              darkText="Why You Can"
              highlightText="Trust Us"
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Registered Public Trust",
                text: "Registered under the Indian Trust Act 1882 with strict accountability and transparent governance in Patna, Bihar.",
              },
              {
                title: "12A & 80-G Certified",
                text: "Holds 12A certification from the Department of Income Tax 1961 and qualifies for tax-exempt donations under Section 80-G.",
              },
              {
                title: "Direct Bank Transparency",
                text: "All contributions go directly to Putul Foundation's verified Bank of India account for grassroots welfare programs.",
              },
            ].map((item, idx) => {
              const p = accentPalette[idx % accentPalette.length];
              return (
                <Reveal key={idx} delay={idx * 60}>
                  <div
                    className={`h-full bg-[#FFF9F0] border border-slate-200 border-b-[5px] ${p.border} rounded-[20px] p-6 shadow-xs flex items-start gap-4`}
                  >
                    <div
                      className={`w-12 h-12 rounded-full ${p.circle} grid place-items-center shrink-0`}
                    >
                      <StatIcon index={idx + 1} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#5E160D] mb-1.5">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Leadership Message: A Message from Our President */}
      <section className="max-w-6xl mx-auto px-5 py-16 md:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Leadership Message"
            darkText="A Message from Our"
            highlightText="President"
          />
          <div className="bg-white border border-slate-200 border-b-[5px] border-b-[#C4161C] rounded-[24px] p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-[0_12px_32px_rgba(11,37,69,0.06)]">
            <div className="md:col-span-4 text-center">
              <img
                src="/images/teams/satish-chandra-verma.jpg"
                alt="Sri Satish Chandra Verma"
                className="w-40 h-40 mx-auto rounded-full object-cover object-top border-4 border-[#C4161C] shadow-md mb-4"
              />
              <h3 className="text-xl font-bold text-[#5E160D]">Sri Satish Chandra Verma</h3>
              <p className="text-xs font-semibold text-[#C4161C] mt-1">
                Trustee &amp; Settler · Deputy Registrar (Retd.), Patna High Court
              </p>
            </div>
            <div className="md:col-span-8">
              <p className="text-base md:text-lg text-[#5E160D] leading-relaxed mb-4">
                “Putul Foundation was born from a simple yet enduring wish: to bring parity, dignity,
                and warmth into the lives of those who need it most. Having superannuated from
                government service, my mission is to ensure this Foundation remains a transparent,
                committed, and responsible forum for society.”
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                With the dedication of our trustees, volunteers, doctors, and sports organizers, we
                continue to serve communities across Patna and Bihar in loving memory of Late
                Sunaina Verma.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 10. Team: Meet Our Team */}
      <section className="bg-white py-16 border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <SectionHeading eyebrow="Team" darkText="Meet Our" highlightText="Team" />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {members.map((m, i) => {
              const p = accentPalette[i % accentPalette.length];
              return (
                <Reveal key={i} delay={i * 70}>
                  <div
                    className={`h-full bg-[#FFF9F0] border border-slate-200 border-b-[5px] ${p.border} rounded-[20px] p-6 text-center shadow-xs flex flex-col items-center`}
                  >
                    <img
                      src={m.photo}
                      alt={m.name}
                      className="w-28 h-28 rounded-full object-cover object-top border-4 border-[#C4161C]/60 mb-4"
                    />
                    <h3 className="font-bold text-lg text-[#5E160D]">{m.name}</h3>
                    <p className="text-xs font-semibold text-[#C4161C] mt-1 mb-2">{m.role}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{m.bio}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link href="/members/" className="text-sm font-bold text-[#C4161C] hover:underline">
              View All Trustees →
            </Link>
          </div>
        </div>
      </section>

      {/* 11. Supporters: Our Supporters */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <Reveal>
          <SectionHeading
            eyebrow="Supporters"
            darkText="Our"
            highlightText="Supporters"
          />
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {supporters.map((s, idx) => {
            const p = accentPalette[idx % accentPalette.length];
            return (
              <Reveal key={idx} delay={idx * 60}>
                <div
                  className={`h-full bg-white border border-slate-200 border-b-[5px] ${p.border} rounded-[20px] p-5 text-center shadow-xs`}
                >
                  <div
                    className={`w-12 h-12 mx-auto rounded-full ${p.circle} grid place-items-center mb-3`}
                  >
                    <StatIcon index={idx} />
                  </div>
                  <h3 className="text-base font-bold text-[#5E160D] mb-1.5">{s.name}</h3>
                  <p className="text-xs text-slate-600">{s.note}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 12. Media Coverage: In the News */}
      <section className="bg-white py-16 border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <SectionHeading
              eyebrow="Media Coverage"
              darkText="In the"
              highlightText="News"
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mediaHighlights.map((m, idx) => {
              const p = accentPalette[idx % accentPalette.length];
              return (
                <Reveal key={idx} delay={idx * 70}>
                  <Link
                    href={m.href}
                    className={`group block h-full bg-[#FFF9F0] border border-slate-200 border-b-[5px] ${p.border} rounded-[20px] p-6 shadow-xs hover:shadow-md transition-all`}
                  >
                    <span
                      className={`inline-block ${p.pill} text-xs font-bold rounded-full px-3 py-0.5 mb-3`}
                    >
                      {m.tag}
                    </span>
                    <h3 className="text-lg font-bold text-[#5E160D] group-hover:text-[#C4161C] mb-2">
                      {m.title}
                    </h3>
                    <p className="text-sm text-slate-600 mb-3">{m.text}</p>
                    <span className="text-xs font-bold text-[#C4161C]">Read Coverage →</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. FAQ: Common Questions */}
      <section className="max-w-4xl mx-auto px-5 py-16">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            darkText="Common"
            highlightText="Questions"
          />
        </Reveal>
        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 border-l-4 border-l-[#C4161C] rounded-2xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-base md:text-lg text-[#5E160D] hover:bg-[#F8EBD8]/50 transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <span className="text-[#C4161C] text-xl shrink-0">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm md:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 14. Call to Action: Light One More Lamp */}
      <section className="max-w-6xl mx-auto px-5 pb-16 md:pb-20">
        <Reveal>
          <div className="bg-gradient-to-br from-[#5E160D] to-[#7B1710] text-white rounded-[28px] p-8 md:p-14 text-center border-b-[6px] border-b-[#C4161C] shadow-xl">
            <span className="inline-block rounded-full bg-[#C4161C]/20 border border-[#C4161C]/40 text-[#F2B33D] px-4 py-1 text-xs font-bold uppercase tracking-widest">
              Call to Action
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
              Light One <span className="text-[#C4161C]">More Lamp</span>
            </h2>
            <p className="text-base md:text-lg text-slate-200 max-w-2xl mx-auto mb-8">
              One lamp of kindness lights many homes. Support Putul Foundation&apos;s mission in
              health, education, women&apos;s sports, and winter relief.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/donate/"
                className="inline-flex items-center rounded-full bg-[#C4161C] hover:bg-white text-white hover:text-[#5E160D] font-bold px-8 py-3 text-base transition-colors shadow-md"
              >
                Donate Now ♥
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center rounded-full border-2 border-white/80 hover:bg-white/15 text-white font-semibold px-8 py-3 text-base transition-colors"
              >
                Become a Volunteer
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div >
  );
}
