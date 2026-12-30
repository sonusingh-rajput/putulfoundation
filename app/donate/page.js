import Link from "next/link";
import Banner from "@/components/Banner";
import BankCard from "@/components/BankCard";
import { site, donation } from "@/data";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Donate" };

export default function Donate() {
  return (
    <>
      <Banner
        title="Make a Donation"
        text="Every contribution makes a difference for India's underserved families."
      />
      <section className="max-w-6xl mx-auto px-5 py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Reveal>
          <BankCard />
        </Reveal>
        <Reveal delay={100}>
          <div className="bg-white border border-[#EEDFC8] border-t-[5px] border-t-crimson rounded-2xl p-6 md:p-8 shadow-sm">
            <h3 className="font-serif text-xl font-bold text-maroon mb-3">
              80-G Tax Exemption &amp; Trust Status
            </h3>
            <p className="text-sm text-ink/90 leading-relaxed mb-4">{site.trustNote}</p>
            <p className="text-sm text-[#6E5D53] leading-relaxed mb-6">
              Your donation will further extend our vision of ensuring a happy and healthy life for
              underprivileged families, supporting health camps, education, and women&apos;s sports.
            </p>
            <Link
              href="/contact/"
              className="inline-flex items-center rounded-full bg-crimson text-white font-semibold px-6 py-2.5 hover:bg-maroon transition-colors"
            >
              Contact Us for Receipts &amp; Queries
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="bg-sand py-16">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-crimson mb-2">
              Where Your Support Goes
            </span>
            <h2 className="font-serif text-3xl font-bold text-maroon mb-8">
              How Your Contribution Helps
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {donation.tiers.map((t, idx) => (
              <Reveal key={idx} delay={idx * 70}>
                <div className="h-full bg-white border border-[#EEDFC8] border-l-[5px] border-l-crimson rounded-2xl p-6 shadow-sm">
                  <h3 className="font-serif text-lg font-bold text-maroon mb-2">{t.title}</h3>
                  <p className="text-sm text-[#6E5D53]">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 py-16 text-center">
        <h2 className="font-serif text-3xl font-bold text-maroon mb-3">Give in Other Ways</h2>
        <p className="text-[#6E5D53] mb-6">
          Donate blankets, sponsor a women&apos;s cricket kit, or volunteer at a health camp in Patna.
        </p>
        <Link
          href="/contact/"
          className="inline-flex items-center rounded-full bg-crimson text-white font-semibold px-7 py-2.5 hover:bg-maroon transition-colors"
        >
          Become a Volunteer
        </Link>
      </section>
    </>
  );
}
