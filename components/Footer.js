import Link from "next/link";
import { site, categories } from "@/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap cols">
        <div>
          <div className="logo-card">
            <img src={site.logo || "/logo.webp"} alt={site.name} />
          </div>
          <p>{site.trustNote}</p>
        </div>
        <div>
          <h3>Our Work</h3>
          <ul className="two">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/events/category/${c.slug}/`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Reach Us</h3>
          <ul>
            <li>{site.address}</li>
            {site.phone && (
              <li>
                <a href={`tel:${site.phone}`}>{site.phone}</a>
                {site.phoneAlt && (
                  <>
                    {" / "}
                    <a href={`tel:${site.phoneAlt}`}>{site.phoneAlt}</a>
                  </>
                )}
              </li>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            <li>
              <a href={site.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="copy">
        © {new Date().getFullYear()} {site.name} · {site.tagline}
      </p>
    </footer>
  );
}
