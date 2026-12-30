import Link from "next/link";
import Banner from "@/components/Banner";
import { members } from "@/data";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Members" };

const borders = ["border-b-[#C4161C]", "border-b-[#F2B33D]", "border-b-[#E1442C]"];

const officeBearers = [
  { name: "Sri Satish Chandra Verma", role: "President & Settler" },
  { name: "Office Bearer", role: "Vice President" },
  { name: "Office Bearer", role: "Secretary" },
  { name: "Office Bearer", role: "Treasurer" },
  { name: "Office Bearer", role: "Convenor" },
];

const advisors = [
  {
    name: "Healthcare & Medical Panel",
    expertise: "Medical Camps, Senior Citizen Care & Rehabilitation",
    note: "Guiding free health check-up camps and hygiene awareness drives across Patna.",
  },
  {
    name: "Sports & Cricket Panel",
    expertise: "Women Cricket & AISVM Tournament Organization",
    note: "Mentoring young athletes and overseeing fair trials and tournament standards.",
  },
  {
    name: "Trust & Legal Advisory",
    expertise: "Public Charitable Trust Compliance (12A & 80-G)",
    note: "Supporting transparent governance under the Indian Trust Act 1882.",
  },
];

const coordinators = [
  {
    title: "Cricket (Women Cricket and AISVM)",
    text: "Planning trials, ground logistics, and matches for Women Cricket and the All India Sunaina Verma Memorial Cricket Tournament.",
    href: "/events/category/women-cricket/",
  },
  {
    title: "Health and Blanket Distribution",
    text: "Coordinating doctors, medicines, Mahila Punarvas Grih support, and winter blanket drives across Patna.",
    href: "/events/category/health/",
  },
  {
    title: "Arts & Culture, Seminar and Foundation Day",
    text: "Organizing cultural evenings, public health seminars, and annual Foundation Day & Sewanjali celebrations.",
    href: "/events/category/arts-culture/",
  },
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

export default function Members() {
  return (
    <div className="bg-[#FFF9F0]">
      {/* 1. Page Banner */}
      <Banner
        title="Our Members: The people behind the work"
        text="Dedicated trustees, coordinators, advisors, and volunteers serving the community."
      />

      {/* 2. Introduction */}
      <section className="max-w-4xl mx-auto px-5 pt-14 pb-6 text-center">
        <Reveal>
          <p className="text-lg md:text-xl text-[#5E160D] font-medium leading-relaxed">
            Our members give their time and skills to serve the community. Together they plan and
            carry out the Foundation&apos;s work.
          </p>
        </Reveal>
      </section>

      {/* 3. Founder / Patron */}
      <section className="max-w-6xl mx-auto px-5 py-12">
        <Reveal>
          <Heading eyebrow="Founder & Patron" dark="Founder /" highlight="Patron" />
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
              <p className="text-base md:text-lg text-[#5E160D] leading-relaxed mb-3">
                “Putul Foundation was established in loving memory of Late Sunaina Verma to build a
                compassionate, transparent, and committed forum that uplifts those in need and
                empowers women and youth.”
              </p>
              <p className="text-sm text-slate-600">
                Guides the Foundation&apos;s overall vision, community welfare initiatives, and
                transparent trust governance.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Office Bearers */}
      <section className="bg-white py-16 border-y border-slate-200/70">
        <div className="max-w-4xl mx-auto px-5">
          <Reveal>
            <Heading eyebrow="Governance" dark="Office" highlight="Bearers" />
            <div className="bg-[#FFF9F0] border border-slate-200 border-b-[5px] border-b-[#E1442C] rounded-[20px] overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#5E160D] text-white text-sm">
                    <th className="py-3.5 px-6 font-bold">Name</th>
                    <th className="py-3.5 px-6 font-bold">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm md:text-base">
                  {officeBearers.map((ob, idx) => (
                    <tr key={idx} className="hover:bg-white transition-colors">
                      <td className="py-3.5 px-6 font-semibold text-[#5E160D]">{ob.name}</td>
                      <td className="py-3.5 px-6 text-[#C4161C] font-semibold">{ob.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Trustees */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <Reveal>
          <Heading eyebrow="Board of Trustees" dark="Our" highlight="Trustees" />
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {members.map((m, i) => (
            <Reveal key={i} delay={i * 70}>
              <div
                className={`h-full bg-white border border-slate-200 border-b-[5px] ${
                  borders[i % borders.length]
                } rounded-[20px] p-7 text-center shadow-[0_10px_28px_rgba(11,37,69,0.06)] flex flex-col items-center`}
              >
                <img
                  src={m.photo}
                  alt={m.name}
                  className="w-28 h-28 rounded-full object-cover object-top border-4 border-[#C4161C]/70 shadow-md mb-4"
                />
                <h3 className="text-xl font-bold text-[#5E160D]">{m.name}</h3>
                <p className="text-xs font-semibold text-[#C4161C] mt-1 mb-2">{m.role}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{m.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Advisors */}
      <section className="bg-white py-16 border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <Heading eyebrow="Guidance" dark="Our" highlight="Advisors" />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {advisors.map((a, idx) => (
              <Reveal key={idx} delay={idx * 70}>
                <div
                  className={`h-full bg-[#FFF9F0] border border-slate-200 border-b-[5px] ${
                    borders[idx % borders.length]
                  } rounded-[20px] p-6 text-center shadow-xs flex flex-col items-center`}
                >
                  <div className="w-20 h-20 rounded-full bg-[#FFEDD5] border-2 border-[#C4161C] grid place-items-center text-2xl font-bold text-[#5E160D] mb-4">
                    {a.name[0]}
                  </div>
                  <h3 className="text-lg font-bold text-[#5E160D]">{a.name}</h3>
                  <p className="text-xs font-semibold text-[#5E160D] mt-1 mb-2">{a.expertise}</p>
                  <p className="text-sm text-slate-600">{a.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Event Coordinators */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <Reveal>
          <Heading eyebrow="Operations" dark="Event" highlight="Coordinators" />
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coordinators.map((c, idx) => (
            <Reveal key={idx} delay={idx * 70}>
              <Link
                href={c.href}
                className={`group block h-full bg-white border border-slate-200 border-b-[5px] ${
                  borders[idx % borders.length]
                } rounded-[20px] p-6 shadow-xs hover:-translate-y-1 transition-all`}
              >
                <h3 className="text-lg font-bold text-[#5E160D] group-hover:text-[#C4161C] mb-2">
                  {c.title}
                </h3>
                <p className="text-sm text-slate-600 mb-3">{c.text}</p>
                <span className="text-xs font-bold text-[#C4161C]">View Events →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8. Volunteers */}
      <section className="bg-white py-16 border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <Heading eyebrow="Community Spirit" dark="Active" highlight="Volunteers" />
            <div className="bg-[#FFF9F0] border border-slate-200 border-b-[5px] border-b-[#F2B33D] rounded-[24px] overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 h-64 lg:h-full">
                <img
                  src="/images/gallery/community-impact.jpg"
                  alt="Putul Foundation active volunteers"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-8 md:p-10">
                <h3 className="text-2xl font-bold text-[#5E160D] mb-3">
                  The Heart of Every Drive
                </h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-4">
                  Our active volunteers across Patna organize winter blanket distributions, assist
                  doctors at free medical camps, and coordinate women&apos;s sports tournaments
                  throughout the year.
                </p>
                <p className="text-xs text-slate-500">
                  Member photos and details are published only with permission, without personal
                  phone numbers or home addresses.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Become a Member */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <Reveal>
          <div className="bg-gradient-to-br from-[#5E160D] to-[#7B1710] text-white rounded-[28px] p-8 md:p-14 text-center border-b-[6px] border-b-[#C4161C] shadow-xl">
            <span className="inline-block rounded-full bg-[#C4161C]/20 border border-[#C4161C]/40 text-[#F2B33D] px-4 py-1 text-xs font-bold uppercase tracking-widest">
              Become a Member
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
              Would you like to <span className="text-[#C4161C]">serve with us?</span>
            </h2>
            <p className="text-base text-slate-200 max-w-xl mx-auto mb-8">
              Join the Putul Foundation family and contribute your time, skills, and compassion to
              build a stronger community.
            </p>
            <Link
              href="/contact/"
              className="inline-flex items-center rounded-full bg-[#C4161C] hover:bg-white text-white hover:text-[#5E160D] font-bold px-8 py-3 text-base transition-colors shadow-md"
            >
              Contact Us →
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
