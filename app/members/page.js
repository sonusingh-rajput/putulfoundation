import Link from "next/link";
import Banner from "@/components/Banner";
import { members, site } from "@/data";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Members" };

export default function Members() {
  return (
    <>
      <Banner
        title="Our Members & Trustees"
        text="Passionate individuals committed to bringing positive change to our society."
      />
      <section className="max-w-6xl mx-auto px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {members.map((m, i) => (
            <Reveal key={i} delay={i * 90}>
              <div className="h-full bg-white border border-[#EEDFC8] rounded-2xl p-7 text-center shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center">
                {m.photo ? (
                  <img
                    src={m.photo}
                    alt={m.name}
                    className="w-32 h-32 rounded-full object-cover object-top border-4 border-gold shadow-md mb-4"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-sand border-4 border-gold grid place-items-center font-serif text-3xl text-maroon mb-4">
                    {m.name[0]}
                  </div>
                )}
                <h3 className="font-serif text-xl font-bold text-maroon">{m.name}</h3>
                <p className="text-xs font-semibold text-crimson mt-1 mb-3">{m.role}</p>
                <p className="text-sm text-[#6E5D53] leading-relaxed">{m.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sand py-16">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full bg-white border border-[#EEDFC8] border-t-[5px] border-t-gold rounded-2xl p-7 shadow-sm">
              <h3 className="font-serif text-2xl font-bold text-maroon mb-3">
                Transparent Trust Governance
              </h3>
              <p className="text-sm text-[#6E5D53] leading-relaxed">{site.trustNote}</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="h-full bg-maroon border border-gold/40 border-l-[5px] border-l-gold rounded-2xl p-7 text-white shadow-sm">
              <small className="text-xs font-semibold uppercase tracking-wider text-gold">
                Join Our Community
              </small>
              <h3 className="font-serif text-2xl font-bold text-gold mt-1 mb-2">
                Become a Volunteer
              </h3>
              <p className="text-sm text-ivory/90 mb-5 leading-relaxed">
                Whether you are a doctor, educator, sports organizer, or student, your time can help
                us reach more families across Bihar.
              </p>
              <Link
                href="/contact/"
                className="inline-flex items-center rounded-full bg-gold text-maroon font-semibold px-6 py-2 hover:bg-white transition-colors"
              >
                Get in Touch →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
