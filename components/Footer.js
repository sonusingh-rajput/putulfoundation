import Link from "next/link";
import { site, categories } from "@/data";

export default function Footer() {
  return (
    <footer className="bg-maroon text-sand pt-14 border-t-[5px] border-gold">
      <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-10 pb-12">
        <div>
          <div className="bg-white rounded-xl p-2.5 max-w-[240px] mb-4 shadow-sm">
            <img src={site.logo || "/logo.webp"} alt={site.name} className="w-full h-auto" />
          </div>
          <p className="text-sm leading-relaxed text-sand/85">{site.trustNote}</p>
        </div>

        <div>
          <h3 className="font-serif text-lg font-bold text-gold mb-4">Our Work</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/events/category/${c.slug}/`}
                  className="hover:text-gold transition-colors"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-lg font-bold text-gold mb-4">Reach Us</h3>
          <ul className="space-y-2 text-sm text-sand/90">
            <li>{site.address}</li>
            {site.phone && (
              <li>
                <a href={`tel:${site.phone}`} className="hover:text-gold transition-colors">
                  {site.phone}
                </a>
                {site.phoneAlt && (
                  <>
                    {" / "}
                    <a
                      href={`tel:${site.phoneAlt}`}
                      className="hover:text-gold transition-colors"
                    >
                      {site.phoneAlt}
                    </a>
                  </>
                )}
              </li>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-gold transition-colors">
                  {site.email}
                </a>
              </li>
            )}
            <li>
              <a
                href={site.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-gold hover:underline"
              >
                Facebook Page →
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-sm text-sand/80">
        © {new Date().getFullYear()} {site.name} · {site.tagline}
      </div>
    </footer>
  );
}
