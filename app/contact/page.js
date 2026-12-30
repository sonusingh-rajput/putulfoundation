import Link from "next/link";
import Banner from "@/components/Banner";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="bg-[#FFF9F0]">
      <Banner
        title="Contact Us"
        text="Whether you want to volunteer, donate, or learn more about our mission, we are ready to talk."
      />
      <section className="max-w-6xl mx-auto px-5 py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Reveal>
          <div className="bg-white border border-slate-200 border-b-[5px] border-b-[#C4161C] rounded-[20px] p-6 md:p-8 shadow-[0_10px_28px_rgba(11,37,69,0.06)] space-y-4">
            <div>
              <h3 className="text-lg font-bold text-[#5E160D]">Our Location</h3>
              <p className="text-sm text-slate-700 mt-1">{site.address}</p>
              <p className="text-sm text-slate-500 mt-0.5">{site.altAddress}</p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#5E160D]">Call Us</h3>
              <p className="text-sm mt-1">
                <a className="text-[#C4161C] font-semibold underline" href={`tel:${site.phone}`}>
                  {site.phone}
                </a>
                {" · "}
                <a className="text-[#C4161C] font-semibold underline" href={`tel:${site.phoneAlt}`}>
                  {site.phoneAlt}
                </a>
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#5E160D]">Email Us</h3>
              <p className="text-sm mt-1">
                <a className="text-[#C4161C] font-semibold underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#5E160D]">Social</h3>
              <p className="text-sm mt-1">
                <a
                  className="text-[#C4161C] font-semibold underline"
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
            className="w-full h-80 border border-slate-200 rounded-[20px] mt-6 shadow-xs"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14390.87163459174!2d85.11053153664797!3d25.614304678235252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58602b924765%3A0xe5fbb1e617d9ab4c!2sSri%20Krishna%20Nagar%2C%20Patna%2C%20Bihar%20800001!5e0!3m2!1sen!2sin!4v1703666014498!5m2!1sen!2sin"
          />
        </Reveal>

        <Reveal delay={100}>
          <ContactForm email={site.email} />
        </Reveal>
      </section>

      <section className="bg-white py-16 border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C4161C]">
              Get Involved
            </span>
            <h2 className="text-3xl font-bold text-[#5E160D] mt-1">
              Ways to Partner <span className="text-[#C4161C]">With Us</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal delay={60}>
              <div className="h-full bg-[#FFF9F0] border border-slate-200 border-b-[5px] border-b-[#C4161C] rounded-[20px] p-6 shadow-xs">
                <h3 className="text-lg font-bold text-[#5E160D] mb-2">Volunteer at Camps</h3>
                <p className="text-sm text-slate-600">
                  Join our Patna team for winter blanket distributions, health check-up camps, and
                  rehabilitation drives.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full bg-[#FFF9F0] border border-slate-200 border-b-[5px] border-b-[#F2B33D] rounded-[20px] p-6 shadow-xs">
                <h3 className="text-lg font-bold text-[#5E160D] mb-2">Sponsor Sports &amp; Youth</h3>
                <p className="text-sm text-slate-600">
                  Support women&apos;s cricket tournaments and the All India Sunaina Verma Memorial
                  Cricket Tournament.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="h-full bg-[#FFF9F0] border border-slate-200 border-b-[5px] border-b-[#E1442C] rounded-[20px] p-6 shadow-xs">
                <h3 className="text-lg font-bold text-[#5E160D] mb-2">80-G Charitable Giving</h3>
                <p className="text-sm text-slate-600">
                  Make a tax-exempt contribution directly to Putul Foundation&apos;s registered Bank
                  of India account.{" "}
                  <Link href="/donate/" className="text-[#C4161C] underline font-semibold">
                    View bank details
                  </Link>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
