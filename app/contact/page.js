import Link from "next/link";
import Banner from "@/components/Banner";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <Banner
        title="Contact Us"
        text="Whether you want to volunteer, donate, or learn more about our mission, we are ready to talk."
      />
      <section className="max-w-6xl mx-auto px-5 py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Reveal>
          <div className="bg-white border border-[#EEDFC8] border-t-[5px] border-t-gold rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-maroon">Our Location</h3>
              <p className="text-sm text-ink/90 mt-1">{site.address}</p>
              <p className="text-sm text-[#6E5D53] mt-0.5">{site.altAddress}</p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-maroon">Call Us</h3>
              <p className="text-sm mt-1">
                <a className="text-crimson underline" href={`tel:${site.phone}`}>
                  {site.phone}
                </a>
                {" · "}
                <a className="text-crimson underline" href={`tel:${site.phoneAlt}`}>
                  {site.phoneAlt}
                </a>
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-maroon">Email Us</h3>
              <p className="text-sm mt-1">
                <a className="text-crimson underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-maroon">Social</h3>
              <p className="text-sm mt-1">
                <a
                  className="text-crimson underline"
                  href={site.facebook}
                  target="_blank"
                  rel="noreferrer"
                >
                  Facebook Page
                </a>
              </p>
            </div>
          </div>

          <iframe
            title="Putul Foundation Location Map"
            className="w-full h-80 border border-[#EEDFC8] rounded-2xl mt-6 shadow-sm"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14390.87163459174!2d85.11053153664797!3d25.614304678235252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58602b924765%3A0xe5fbb1e617d9ab4c!2sSri%20Krishna%20Nagar%2C%20Patna%2C%20Bihar%20800001!5e0!3m2!1sen!2sin!4v1703666014498!5m2!1sen!2sin"
          />
        </Reveal>

        <Reveal delay={100}>
          <ContactForm email={site.email} />
        </Reveal>
      </section>

      <section className="bg-sand py-16">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-crimson mb-2">
              Get Involved
            </span>
            <h2 className="font-serif text-3xl font-bold text-maroon mb-8">
              Ways to Partner With Us
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal delay={60}>
              <div className="h-full bg-white border border-[#EEDFC8] border-l-[5px] border-l-crimson rounded-2xl p-6 shadow-sm">
                <h3 className="font-serif text-lg font-bold text-maroon mb-2">Volunteer at Camps</h3>
                <p className="text-sm text-[#6E5D53]">
                  Join our Patna team for winter blanket distributions, health check-up camps, and
                  rehabilitation drives.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full bg-white border border-[#EEDFC8] border-l-[5px] border-l-crimson rounded-2xl p-6 shadow-sm">
                <h3 className="font-serif text-lg font-bold text-maroon mb-2">
                  Sponsor Sports &amp; Youth
                </h3>
                <p className="text-sm text-[#6E5D53]">
                  Support women&apos;s cricket tournaments and the All India Sunaina Verma Memorial
                  Cricket Tournament.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="h-full bg-white border border-[#EEDFC8] border-l-[5px] border-l-crimson rounded-2xl p-6 shadow-sm">
                <h3 className="font-serif text-lg font-bold text-maroon mb-2">
                  80-G Charitable Giving
                </h3>
                <p className="text-sm text-[#6E5D53]">
                  Make a tax-exempt contribution directly to Putul Foundation&apos;s registered Bank
                  of India account.{" "}
                  <Link href="/donate/" className="text-crimson underline font-semibold">
                    View bank details
                  </Link>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
