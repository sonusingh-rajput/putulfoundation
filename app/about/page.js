import Link from "next/link";
import Banner from "@/components/Banner";
import { about, site, categories } from "@/data";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "About" };

const values = [
  {
    title: "Compassion",
    text: "We put people first.",
    border: "border-b-[#C4161C]",
    circle: "bg-[#FFEDD5]",
  },
  {
    title: "Honesty",
    text: "We are open about our work.",
    border: "border-b-[#F2B33D]",
    circle: "bg-[#FEF3C7]",
  },
  {
    title: "Equality",
    text: "Everyone deserves a fair chance.",
    border: "border-b-[#E1442C]",
    circle: "bg-[#FEE2E2]",
  },
  {
    title: "Service",
    text: "We help without expecting anything in return.",
    border: "border-b-[#C4161C]",
    circle: "bg-[#FFEDD5]",
  },
];

const accents = [
  { border: "border-b-[#C4161C]", circle: "bg-[#FFEDD5]", pill: "bg-[#FFEDD5] text-[#C4161C]" },
  { border: "border-b-[#F2B33D]", circle: "bg-[#FEF3C7]", pill: "bg-[#FEF3C7] text-[#5E160D]" },
  { border: "border-b-[#E1442C]", circle: "bg-[#FEE2E2]", pill: "bg-[#FEE2E2] text-[#C4161C]" },
  { border: "border-b-[#C4161C]", circle: "bg-[#FFEDD5]", pill: "bg-[#FFEDD5] text-[#C4161C]" },
];

function Heading({ eyebrow, dark, highlight }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      <div className="flex items-center justify-center gap-3 mb-2">
        <span className="h-[1px] w-10 bg-[#C4161C]/60" />
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C4161C]">
          {eyebrow}
        </span>
        <span className="h-[1px] w-10 bg-[#C4161C]/60" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-[#5E160D]">
        {dark} <span className="text-[#C4161C]">{highlight}</span>
      </h2>
      <div className="flex justify-center items-center gap-1 mt-3">
        <span className="h-1 w-10 rounded-full bg-[#5E160D]" />
        <span className="h-1 w-10 rounded-full bg-[#C4161C]" />
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="bg-[#FFF9F0]">
      {/* 1. About Banner */}
      <Banner
        title="About Putul Foundation: Caring Humanity"
        text="A registered public charitable trust based in Patna, Bihar."
      />

      {/* 2. Who We Are & 3. Our Story */}
      <section className="max-w-6xl mx-auto px-5 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <Reveal className="lg:col-span-5">
          <div className="overflow-hidden rounded-[24px] border-4 border-white shadow-[0_18px_40px_rgba(11,37,69,0.12)]">
            <img
              src={about.image}
              alt="Putul Foundation outreach"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={90} className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 border-b-[5px] border-b-[#C4161C] rounded-[20px] p-6 md:p-7 shadow-xs">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C4161C]">
              Who We Are
            </span>
            <h2 className="text-2xl font-bold text-[#5E160D] mt-1 mb-2">
              Serving Patna &amp; Bihar With Compassion
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Putul Foundation is a registered public charitable trust based in Patna, Bihar. We
              serve the community through sport, health, arts and culture, seminars and winter
              relief.
            </p>
          </div>

          <div className="bg-white border border-slate-200 border-b-[5px] border-b-[#F2B33D] rounded-[20px] p-6 md:p-7 shadow-xs">
            <span className="text-xs font-bold uppercase tracking-widest text-[#5E160D]">
              Our Story
            </span>
            <h2 className="text-2xl font-bold text-[#5E160D] mt-1 mb-2">
              In Loving Memory of Late Sunaina Verma (Putul)
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Putul Foundation was started by Sri Satish Chandra Verma in loving memory of Late
              Sunaina Verma (Putul) with a simple aim: to help the needy, educate the lesser
              privileged, improve health standards, and build a society where every individual lives
              with dignity.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 4. Our Mission & 5. Our Vision */}
      <section className="bg-white py-16 border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <Heading eyebrow="Purpose" dark="Mission &" highlight="Vision" />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal delay={50}>
              <div className="h-full bg-[#FFF9F0] border border-slate-200 border-b-[5px] border-b-[#C4161C] rounded-[20px] p-7 shadow-xs">
                <span className="inline-block rounded-full bg-[#FFEDD5] text-[#C4161C] text-xs font-bold uppercase px-3 py-0.5 mb-3">
                  Our Mission
                </span>
                <p className="text-lg font-semibold text-[#5E160D] leading-relaxed">
                  To serve people with dignity and give young talent, especially women, a place to
                  grow.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full bg-[#FFF9F0] border border-slate-200 border-b-[5px] border-b-[#E1442C] rounded-[20px] p-7 shadow-xs">
                <span className="inline-block rounded-full bg-[#FEE2E2] text-[#C4161C] text-xs font-bold uppercase px-3 py-0.5 mb-3">
                  Our Vision
                </span>
                <p className="text-lg font-semibold text-[#5E160D] leading-relaxed">
                  A caring society where no one is left in the cold and every talent gets a chance.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Our Values */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <Reveal>
          <Heading eyebrow="Guiding Principles" dark="Our" highlight="Values" />
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v, idx) => (
            <Reveal key={v.title} delay={idx * 60}>
              <div
                className={`h-full bg-white border border-slate-200 border-b-[5px] ${v.border} rounded-[20px] p-6 text-center shadow-xs`}
              >
                <div
                  className={`w-12 h-12 mx-auto rounded-full ${v.circle} grid place-items-center text-[#5E160D] font-bold text-lg mb-3`}
                >
                  ✓
                </div>
                <h3 className="text-lg font-bold text-[#5E160D] mb-1.5">{v.title}</h3>
                <p className="text-sm text-slate-600">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. What We Do */}
      <section className="bg-white py-16 border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <Heading eyebrow="Focus Areas" dark="What We" highlight="Do" />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((c, idx) => {
              const p = accents[idx % accents.length];
              return (
                <Reveal key={c.slug} delay={idx * 45}>
                  <Link
                    href={`/events/category/${c.slug}/`}
                    className={`group block h-full bg-[#FFF9F0] border border-slate-200 border-b-[5px] ${p.border} rounded-[20px] p-5 shadow-xs hover:-translate-y-1 transition-all`}
                  >
                    <span
                      className={`inline-block rounded-full ${p.pill} px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-2`}
                    >
                      {c.group}
                    </span>
                    <h3 className="text-lg font-bold text-[#5E160D] group-hover:text-[#C4161C] mb-1">
                      {c.name}
                    </h3>
                    <p className="text-xs text-slate-600 mb-2">{c.text}</p>
                    <span className="text-xs font-bold text-[#C4161C]">Explore →</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Our Journey */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <Reveal>
          <Heading eyebrow="Milestones" dark="Our" highlight="Journey" />
        </Reveal>
        <div className="space-y-4">
          {about.milestones.map((m, i) => {
            const p = accents[i % accents.length];
            return (
              <Reveal key={i} delay={i * 70}>
                <div
                  className={`bg-white border border-slate-200 border-b-[5px] ${p.border} rounded-[20px] p-6 grid grid-cols-1 md:grid-cols-[170px_1fr] gap-4 items-center shadow-xs`}
                >
                  <div className="font-bold text-xl text-[#C4161C]">{m.year}</div>
                  <div>
                    <h3 className="text-lg font-bold text-[#5E160D] mb-1">{m.title}</h3>
                    <p className="text-sm text-slate-600">{m.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 9. President's Message */}
      <section className="bg-white py-16 border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <Heading eyebrow="Leadership" dark="President's" highlight="Message" />
            <div className="bg-[#FFF9F0] border border-slate-200 border-b-[5px] border-b-[#C4161C] rounded-[24px] p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-xs">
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
                  “Having superannuated from government services, my focus is towards making Putul
                  Foundation a transparent, committed, and responsible forum of society. Together
                  with our trustees and volunteers, we aspire for a better society where every
                  individual enjoys dignity and opportunity.”
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. Legal Details */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <Reveal>
          <Heading eyebrow="Compliance" dark="Legal" highlight="Details" />
          <div className="bg-white border border-slate-200 border-b-[5px] border-b-[#E1442C] rounded-[20px] p-6 md:p-8 shadow-xs max-w-3xl mx-auto">
            <dl className="divide-y divide-slate-100 text-sm md:text-base">
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-500 font-semibold">Trust Registration</dt>
                <dd className="font-bold text-[#5E160D] sm:text-right">
                  Public Charitable Trust under Indian Trust Act 1882
                </dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-500 font-semibold">Registered Office</dt>
                <dd className="font-bold text-[#5E160D] sm:text-right">{site.address}</dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-slate-500 font-semibold">12A &amp; 80-G Status</dt>
                <dd className="font-bold text-[#5E160D] sm:text-right">
                  12A Certified (Income Tax 1961) &amp; Qualified U/S 80-G
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </section>

      {/* 11. Join Us */}
      <section className="max-w-6xl mx-auto px-5 pb-16 md:pb-20">
        <Reveal>
          <div className="bg-gradient-to-br from-[#5E160D] to-[#7B1710] text-white rounded-[28px] p-8 md:p-14 text-center border-b-[6px] border-b-[#C4161C] shadow-xl">
            <span className="inline-block rounded-full bg-[#C4161C]/20 border border-[#C4161C]/40 text-[#F2B33D] px-4 py-1 text-xs font-bold uppercase tracking-widest">
              Join Us
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
              Together We Can <span className="text-[#C4161C]">Light More Lives</span>
            </h2>
            <p className="text-base text-slate-200 max-w-xl mx-auto mb-8">
              Support our health camps, winter blanket drives, and women&apos;s sports initiatives
              across Patna and Bihar.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/donate/"
                className="inline-flex items-center rounded-full bg-[#C4161C] hover:bg-white text-white hover:text-[#5E160D] font-bold px-7 py-3 text-base transition-colors shadow-md"
              >
                Donate
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center rounded-full bg-[#F2B33D] hover:bg-white text-white hover:text-[#5E160D] font-bold px-7 py-3 text-base transition-colors shadow-md"
              >
                Volunteer
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center rounded-full border-2 border-white/80 hover:bg-white/15 text-white font-semibold px-7 py-3 text-base transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
