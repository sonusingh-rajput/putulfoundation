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
    <>
      {/* 1. Hero Banner: Unchanged 3-Image Auto-Slide */}
      <section className="relative overflow-hidden bg-maroon text-white min-h-[540px] md:min-h-[600px] flex items-center">
        {heroSlides.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
              idx === slideIdx ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D0905]/95 via-maroon/80 to-maroon/35" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 py-20 md:py-28 w-full">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-gold/20 border border-gold/40 text-gold px-4 py-1 text-xs md:text-sm font-bold uppercase tracking-widest mb-5">
              {site.tagline} · 12A &amp; 80-G Registered Trust
            </span>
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
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === slideIdx ? "w-8 bg-gold" : "w-2.5 bg-white/45 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Strip: Registered Public Charitable Trust */}
      <section className="bg-sand border-b border-[#EEDFC8] py-4">
        <div className="max-w-6xl mx-auto px-5 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-maroon">
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-crimson" />
            Registered Public Charitable Trust (Indian Trust Act 1882)
          </span>
          <div className="flex flex-wrap gap-4 text-xs md:text-sm text-[#5C4D44]">
            <span>✓ 12A Income Tax Certified</span>
            <span>✓ 80-G Tax-Exempt Donations</span>
            <span>✓ Patna, Bihar</span>
          </div>
        </div>
      </section>

      {/* 3. Impact Numbers: Our Work in Numbers */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-crimson">
            Impact Numbers
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-maroon mt-1.5">
            Our Work in Numbers
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {impactStats.map((s, idx) => (
            <Reveal key={idx} delay={idx * 60}>
              <div className="bg-white border border-[#EEDFC8] border-t-4 border-t-gold rounded-2xl p-6 text-center shadow-xs hover:shadow-md transition-all">
                <strong className="block font-serif text-2xl md:text-3xl font-bold text-crimson">
                  {s.value}
                </strong>
                <span className="block text-sm font-semibold text-[#6E5D53] mt-1">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Latest Update: This Week */}
      {latest && (
        <section className="bg-sand py-16 border-y border-[#EEDFC8]">
          <div className="max-w-6xl mx-auto px-5">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-widest text-crimson">
                Latest Update
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-maroon mt-1.5 mb-8">
                This Week
              </h2>
              <Link
                href={`/events/${latest.slug}/`}
                className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#EEDFC8] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="lg:col-span-6">
                  <Cover post={latest} tall />
                </div>
                <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-center">
                  <span className="inline-block self-start bg-sand text-crimson font-semibold text-xs rounded-full px-3.5 py-1 mb-3">
                    {categoryOf(latest.category)?.name}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-maroon group-hover:text-crimson transition-colors mb-3">
                    {latest.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#6E5D53] line-clamp-3 mb-5">
                    {latest.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-[#75645A] pt-4 border-t border-[#F4E9D8]">
                    <span>
                      {formatDate(latest.date)} · {latest.place}
                    </span>
                    <span className="font-bold text-crimson group-hover:translate-x-1 transition-transform">
                      Read Full Report →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* 5. Focus Areas: What We Do */}
      <section className="max-w-6xl mx-auto px-5 py-16 md:py-20">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-widest text-crimson">
            Focus Areas
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-maroon mt-1.5 mb-8">
            What We Do
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((c, idx) => (
            <Reveal key={c.slug} delay={idx * 50}>
              <Link
                href={`/events/category/${c.slug}/`}
                className="group block h-full bg-white border border-[#EEDFC8] border-l-[5px] border-l-crimson rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <small className="text-xs font-semibold uppercase tracking-wider text-[#75645A]">
                  {c.group}
                </small>
                <h3 className="font-serif text-xl font-bold text-maroon group-hover:text-crimson transition-colors mt-1 mb-2">
                  {c.name}
                </h3>
                <p className="text-sm text-[#6E5D53] mb-3">{c.text}</p>
                <span className="text-xs font-bold text-crimson inline-flex items-center group-hover:translate-x-1 transition-transform">
                  Explore →
                </span>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={350}>
            <Link
              href="/donate/"
              className="group block h-full bg-maroon border border-gold/40 border-l-[5px] border-l-gold rounded-2xl p-6 text-white shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <small className="text-xs font-semibold uppercase tracking-wider text-gold">
                Join Us
              </small>
              <h3 className="font-serif text-xl font-bold text-gold mt-1 mb-2">
                Support the Work
              </h3>
              <p className="text-sm text-ivory/85 mb-3">
                Every contribution helps build a meaningful life for one and all.
              </p>
              <span className="text-xs font-bold text-gold inline-flex items-center group-hover:translate-x-1 transition-transform">
                Donate Now →
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. Recent Events */}
      {rest.length > 0 && (
        <section className="bg-sand py-16 md:py-20 border-y border-[#EEDFC8]">
          <div className="max-w-6xl mx-auto px-5">
            <div className="flex items-baseline justify-between flex-wrap gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-crimson">
                  Community Initiatives
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-maroon mt-1">
                  Recent Events
                </h2>
              </div>
              <Link href="/events/" className="text-sm font-bold text-crimson hover:underline">
                View All Events →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.slice(0, 6).map((p, idx) => (
                <Reveal key={p.slug} delay={idx * 60}>
                  <PostCard post={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Flagship Event: Our Flagship Tournament */}
      <section className="max-w-6xl mx-auto px-5 py-16 md:py-20">
        <Reveal>
          <div className="bg-white border border-[#EEDFC8] rounded-3xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 h-72 lg:h-full">
              <img
                src="/images/events/all-india-sunaina-verma-memorial-cricket-tournam.jpg"
                alt="All India Sunaina Verma Memorial Cricket Tournament"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 md:p-12">
              <span className="text-xs font-bold uppercase tracking-widest text-crimson">
                Flagship Event
              </span>
              <h2 className="font-serif text-2xl md:text-4xl font-bold text-maroon mt-1.5 mb-4">
                Our Flagship Tournament
              </h2>
              <p className="text-base text-[#5C4D44] leading-relaxed mb-4">
                The <strong>All India Sunaina Verma Memorial Cricket Tournament (AISVM)</strong> is
                Putul Foundation&apos;s premier annual sporting tribute in loving memory of Late
                Sunaina Verma, uniting top teams from across India in Patna.
              </p>
              <p className="text-sm text-[#6E5D53] leading-relaxed mb-6">
                Alongside AISVM, our Women&apos;s Cricket Tournament provides a competitive stage
                for talented female players across Bihar.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/events/category/aisvm-cricket/"
                  className="inline-flex items-center rounded-full bg-crimson hover:bg-maroon text-white font-semibold px-6 py-2.5 text-sm transition-colors"
                >
                  Explore AISVM Cricket →
                </Link>
                <Link
                  href="/events/category/women-cricket/"
                  className="inline-flex items-center rounded-full border border-maroon text-maroon hover:bg-sand font-semibold px-6 py-2.5 text-sm transition-colors"
                >
                  Women&apos;s Cricket
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. Trust Section: Why You Can Trust Us */}
      <section className="bg-sand py-16 border-y border-[#EEDFC8]">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-crimson">
              Transparency &amp; Credibility
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-maroon mt-1.5">
              Why You Can Trust Us
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal delay={50}>
              <div className="h-full bg-white border border-[#EEDFC8] border-t-4 border-t-gold rounded-2xl p-6 shadow-xs">
                <h3 className="font-serif text-xl font-bold text-maroon mb-2">
                  Registered Public Trust
                </h3>
                <p className="text-sm text-[#6E5D53] leading-relaxed">
                  Registered under the Indian Trust Act 1882 with strict accountability and
                  transparent governance in Patna, Bihar.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full bg-white border border-[#EEDFC8] border-t-4 border-t-crimson rounded-2xl p-6 shadow-xs">
                <h3 className="font-serif text-xl font-bold text-maroon mb-2">
                  12A &amp; 80-G Certified
                </h3>
                <p className="text-sm text-[#6E5D53] leading-relaxed">
                  Holds 12A certification from the Department of Income Tax 1961 and qualifies for
                  tax-exempt donations under Section 80-G.
                </p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="h-full bg-white border border-[#EEDFC8] border-t-4 border-t-gold rounded-2xl p-6 shadow-xs">
                <h3 className="font-serif text-xl font-bold text-maroon mb-2">
                  Direct Bank Transparency
                </h3>
                <p className="text-sm text-[#6E5D53] leading-relaxed">
                  All contributions go directly to Putul Foundation&apos;s verified Bank of India
                  account for grassroots welfare programs.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. Leadership Message: A Message from Our President */}
      <section className="max-w-6xl mx-auto px-5 py-16 md:py-20">
        <Reveal>
          <div className="bg-white border border-[#EEDFC8] border-l-[6px] border-l-gold rounded-3xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-sm">
            <div className="md:col-span-4 text-center">
              <img
                src="/images/teams/satish-chandra-verma.jpg"
                alt="Sri Satish Chandra Verma"
                className="w-40 h-40 mx-auto rounded-full object-cover object-top border-4 border-gold shadow-md mb-4"
              />
              <h3 className="font-serif text-xl font-bold text-maroon">
                Sri Satish Chandra Verma
              </h3>
              <p className="text-xs font-semibold text-crimson mt-1">
                Trustee &amp; Settler · Deputy Registrar (Retd.), Patna High Court
              </p>
            </div>
            <div className="md:col-span-8">
              <span className="text-xs font-bold uppercase tracking-widest text-crimson">
                Leadership Message
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-maroon mt-1.5 mb-4">
                A Message from Our President
              </h2>
              <p className="text-base text-ink/90 leading-relaxed mb-4">
                “Putul Foundation was born from a simple yet enduring wish: to bring parity, dignity,
                and warmth into the lives of those who need it most. Having superannuated from
                government service, my mission is to ensure this Foundation remains a transparent,
                committed, and responsible forum for society.”
              </p>
              <p className="text-sm text-[#6E5D53] leading-relaxed">
                With the dedication of our trustees, volunteers, doctors, and sports organizers, we
                continue to serve communities across Patna and Bihar in loving memory of Late
                Sunaina Verma.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 10. Team: Meet Our Team */}
      <section className="bg-sand py-16 border-y border-[#EEDFC8]">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex items-baseline justify-between flex-wrap gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-crimson">
                Team
              </span>
              <h2 className="font-serif text-3xl font-bold text-maroon mt-1">Meet Our Team</h2>
            </div>
            <Link href="/members/" className="text-sm font-bold text-crimson hover:underline">
              All Members →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {members.map((m, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="h-full bg-white border border-[#EEDFC8] rounded-2xl p-6 text-center shadow-xs flex flex-col items-center">
                  <img
                    src={m.photo}
                    alt={m.name}
                    className="w-28 h-28 rounded-full object-cover object-top border-4 border-gold mb-4"
                  />
                  <h3 className="font-serif font-bold text-lg text-maroon">{m.name}</h3>
                  <p className="text-xs font-semibold text-crimson mt-1 mb-2">{m.role}</p>
                  <p className="text-xs text-[#6E5D53] leading-relaxed">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Supporters: Our Supporters */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-crimson">
            Supporters
          </span>
          <h2 className="font-serif text-3xl font-bold text-maroon mt-1.5">Our Supporters</h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {supporters.map((s, idx) => (
            <Reveal key={idx} delay={idx * 60}>
              <div className="h-full bg-white border border-[#EEDFC8] rounded-2xl p-5 text-center shadow-xs">
                <h3 className="font-serif text-base font-bold text-maroon mb-1.5">{s.name}</h3>
                <p className="text-xs text-[#6E5D53]">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 12. Media Coverage: In the News */}
      <section className="bg-sand py-16 border-y border-[#EEDFC8]">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-crimson">
              Media Coverage
            </span>
            <h2 className="font-serif text-3xl font-bold text-maroon mt-1.5">In the News</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mediaHighlights.map((m, idx) => (
              <Reveal key={idx} delay={idx * 70}>
                <Link
                  href={m.href}
                  className="group block h-full bg-white border border-[#EEDFC8] rounded-2xl p-6 shadow-xs hover:shadow-md transition-all"
                >
                  <span className="inline-block bg-sand text-crimson text-xs font-bold rounded-full px-3 py-0.5 mb-3">
                    {m.tag}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-maroon group-hover:text-crimson mb-2">
                    {m.title}
                  </h3>
                  <p className="text-sm text-[#6E5D53] mb-3">{m.text}</p>
                  <span className="text-xs font-bold text-crimson">Read Coverage →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ: Common Questions */}
      <section className="max-w-4xl mx-auto px-5 py-16">
        <Reveal className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-crimson">FAQ</span>
          <h2 className="font-serif text-3xl font-bold text-maroon mt-1.5">Common Questions</h2>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-[#EEDFC8] rounded-2xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-serif font-bold text-base md:text-lg text-maroon hover:bg-sand/40 transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <span className="text-crimson text-xl shrink-0">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm md:text-base text-[#5C4D44] leading-relaxed border-t border-[#F4E9D8] pt-3">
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
          <div className="bg-gradient-to-br from-maroon to-[#7c1810] text-white rounded-3xl p-8 md:p-14 text-center border-2 border-gold/40 shadow-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-gold">
              Call to Action
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mt-2 mb-4">
              Light One More Lamp
            </h2>
            <p className="text-base md:text-lg text-ivory/90 max-w-2xl mx-auto mb-8">
              One lamp of kindness lights many homes. Support Putul Foundation&apos;s mission in
              health, education, women&apos;s sports, and winter relief.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/donate/"
                className="inline-flex items-center rounded-full bg-gold hover:bg-white text-maroon font-bold px-8 py-3 text-base transition-colors shadow-md"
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
    </>
  );
}
