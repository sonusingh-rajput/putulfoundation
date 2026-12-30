import Link from "next/link";
import Banner from "@/components/Banner";
import BankCard from "@/components/BankCard";
import { site, donation } from "@/data";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Donate" };

const borders = [
  "border-b-[#C4161C]",
  "border-b-[#F2B33D]",
  "border-b-[#E1442C]",
  "border-b-[#C4161C]",
];

export default function Donate() {
  return (
    <div className="bg-[#FFF9F0]">
      <Banner
        title="Make a Donation"
        text="Every contribution makes a difference for India's underserved families."
      />
      <section className="max-w-6xl mx-auto px-5 py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Reveal>
          <BankCard />
        </Reveal>
        <Reveal delay={100}>
          <div className="bg-white border border-slate-200 border-b-[5px] border-b-[#F2B33D] rounded-[20px] p-6 md:p-8 shadow-[0_10px_28px_rgba(11,37,69,0.06)]">
            <h3 className="text-xl font-bold text-[#5E160D] mb-3">
              80-G Tax Exemption &amp; Trust Status
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">{site.trustNote}</p>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Your donation will further extend our vision of ensuring a happy and healthy life for
              underprivileged families, supporting health camps, education, and women&apos;s sports.
            </p>
            <Link
              href="/contact/"
              className="inline-flex items-center rounded-full bg-[#5E160D] hover:bg-[#C4161C] text-white font-bold px-6 py-2.5 transition-colors"
            >
              Contact Us for Receipts &amp; Queries
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="bg-white py-16 border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C4161C]">
              Where Your Support Goes
            </span>
            <h2 className="text-3xl font-bold text-[#5E160D] mt-1">
              How Your Contribution <span className="text-[#C4161C]">Helps</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {donation.tiers.map((t, idx) => (
              <Reveal key={idx} delay={idx * 70}>
                <div
                  className={`h-full bg-[#FFF9F0] border border-slate-200 border-b-[5px] ${
                    borders[idx % borders.length]
                  } rounded-[20px] p-6 shadow-xs`}
                >
                  <h3 className="text-lg font-bold text-[#5E160D] mb-2">{t.title}</h3>
                  <p className="text-sm text-slate-600">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 py-16 text-center">
        <h2 className="text-3xl font-bold text-[#5E160D] mb-3">Give in Other Ways</h2>
        <p className="text-slate-600 mb-6">
          Donate blankets, sponsor a women&apos;s cricket kit, or volunteer at a health camp in Patna.
        </p>
        <Link
          href="/contact/"
          className="inline-flex items-center rounded-full bg-[#C4161C] hover:bg-[#5E160D] text-white font-bold px-7 py-2.5 transition-colors"
        >
          Become a Volunteer
        </Link>
      </section>
    </div>
  );
}
