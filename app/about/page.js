import Link from "next/link";
import Banner from "@/components/Banner";
import { about, site, impactStats } from "@/data";
import { Reveal, CountUp } from "@/components/Motion";

export const metadata = { title: "About" };

export default function About() {
  return (
    <>
      <Banner
        title="About Putul Foundation"
        text="A registered Public Charitable Trust serving humanity since inception."
      />

      <section className="max-w-6xl mx-auto px-5 -mt-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {impactStats.map((s, idx) => (
            <CountUp key={idx} value={s.value} label={s.label} />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <Reveal className="lg:col-span-5">
          <img
            src={about.image}
            alt="Putul Foundation outreach"
            className="w-full aspect-[4/3] object-cover rounded-2xl border border-[#EEDFC8] shadow-md"
          />
        </Reveal>
        <Reveal delay={100} className="lg:col-span-7 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-crimson">
            Who We Are
          </span>
          <h2 className="font-serif text-3xl font-bold text-maroon">
            Named in Loving Memory of Late Sunaina Verma (Putul)
          </h2>
          <p className="text-ink/90 leading-relaxed">{about.story}</p>
          <p className="text-[#6E5D53] leading-relaxed">{about.welcome}</p>
          <p className="text-sm text-[#6E5D53] bg-sand/70 border-l-4 border-gold rounded-r-xl p-4">
            {site.trustNote}
          </p>
        </Reveal>
      </section>

      <section className="bg-sand py-16">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full bg-white border border-[#EEDFC8] border-t-[5px] border-t-gold rounded-2xl p-7 shadow-sm">
              <h3 className="font-serif text-2xl font-bold text-maroon mb-3">Our Mission</h3>
              <p className="text-[#6E5D53] leading-relaxed">{about.mission}</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="h-full bg-white border border-[#EEDFC8] border-t-[5px] border-t-crimson rounded-2xl p-7 shadow-sm">
              <h3 className="font-serif text-2xl font-bold text-maroon mb-3">Our Vision</h3>
              <p className="text-[#6E5D53] leading-relaxed">{about.vision}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16">
        <Reveal>
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-crimson mb-2">
            Our Core Focus
          </span>
          <h2 className="font-serif text-3xl font-bold text-maroon mb-8">What We Do</h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {about.coreFocus.map((item, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="h-full bg-white border border-[#EEDFC8] border-l-[5px] border-l-crimson rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-serif text-xl font-bold text-maroon mb-2">{item.title}</h3>
                <p className="text-sm text-[#6E5D53] leading-relaxed">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sand py-16">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-crimson mb-2">
              Our Journey
            </span>
            <h2 className="font-serif text-3xl font-bold text-maroon mb-8">
              Key Milestones (2014–2026)
            </h2>
          </Reveal>
          <div className="space-y-4">
            {about.milestones.map((m, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="bg-white border border-[#EEDFC8] border-l-[5px] border-l-gold rounded-2xl p-6 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-4 items-start shadow-sm">
                  <div className="font-serif text-xl font-bold text-crimson">{m.year}</div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-maroon mb-1">{m.title}</h3>
                    <p className="text-sm text-[#6E5D53]">{m.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/events/"
              className="inline-flex items-center gap-2 rounded-full bg-crimson text-white font-semibold px-7 py-2.5 hover:bg-maroon transition-colors"
            >
              Explore All Events →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
