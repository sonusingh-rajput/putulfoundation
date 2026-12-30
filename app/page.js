import Link from "next/link";
import { site, categories, about, members, gallery, donation } from "@/data";
import { allPosts, categoryOf, formatDate } from "@/lib";
import PostCard, { Cover } from "@/components/PostCard";

export default function Home() {
  const [latest, ...rest] = allPosts();

  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div>
            <p className="kicker">{site.tagline}</p>
            <h1>{site.heroTitle}</h1>
            <p>{site.intro}</p>
            <div className="actions">
              <Link href="/events/" className="btn gold">
                Discover Our Work
              </Link>
              <Link href="/donate/" className="btn line">
                Make a Donation
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src={about.image}
              alt="Putul Foundation community outreach"
              className="hero-photo"
            />
            <div className="hero-badge">
              <span className="flame" aria-hidden="true" />
              <div>
                <strong>10+ Years</strong>
                <span>Of Caring Humanity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section welcome">
        <div>
          <img
            src={about.image}
            alt="Welcome to Putul Foundation"
            className="welcome-img"
          />
        </div>
        <div>
          <span className="eyebrow">Charity begins at home</span>
          <h2>Welcome to {site.name}</h2>
          <p>{about.welcome}</p>
          <ul className="checklist">
            {about.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
          <Link href="/about/" className="btn">
            Read More About Us
          </Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap section">
          <span className="eyebrow">Our Core Focus</span>
          <h2>What We Do</h2>
          <div className="grid four">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/events/category/${c.slug}/`}
                className="card pad work"
              >
                <small>{c.group}</small>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
              </Link>
            ))}
            <Link href="/donate/" className="card pad work give">
              <small>Join us</small>
              <h3>Support the Work</h3>
              <p>Every contribution helps build a meaningful life for one and all.</p>
            </Link>
          </div>
        </div>
      </section>

      {latest && (
        <section className="wrap section">
          <span className="eyebrow">Featured Highlight</span>
          <h2>Latest Initiative</h2>
          <Link href={`/events/${latest.slug}/`} className="card feature">
            <Cover post={latest} />
            <div className="pad">
              <span className="tag">{categoryOf(latest.category)?.name}</span>
              <h3>{latest.title}</h3>
              <p className="excerpt-clamp">{latest.excerpt}</p>
              <small>
                {formatDate(latest.date)} · {latest.place}
              </small>
            </div>
          </Link>
        </section>
      )}

      {rest.length > 0 && (
        <section className="wrap section" style={{ paddingTop: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
            <h2 style={{ marginBottom: 0 }}>Recent Events</h2>
            <Link href="/events/" className="link" style={{ fontWeight: 600 }}>
              View all events →
            </Link>
          </div>
          <div className="grid three">
            {rest.slice(0, 3).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap section">
          <div className="center" style={{ marginBottom: "2.2rem" }}>
            <span className="eyebrow">Our People</span>
            <h2>Meet Our Dedicated Team</h2>
            <p className="lead">
              A group of passionate individuals committed to bringing positive change to our society.
            </p>
          </div>
          <div className="grid three">
            {members.map((m, i) => (
              <div key={i} className="card pad member">
                {m.photo ? (
                  <img src={m.photo} alt={m.name} />
                ) : (
                  <div className="avatar">{m.name[0]}</div>
                )}
                <h3>{m.name}</h3>
                <p className="member-role">{m.role}</p>
                <p className="member-bio">{m.bio}</p>
              </div>
            ))}
          </div>
          <div className="center" style={{ marginTop: "2rem" }}>
            <Link href="/members/" className="btn">
              Meet All Trustees
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="center" style={{ marginBottom: "2rem" }}>
          <span className="eyebrow">Photo Gallery</span>
          <h2>Capturing Our Impact</h2>
          <p className="lead">
            Glimpses of hope, smiles, and the difference we make together in the community.
          </p>
        </div>
        <div className="gallery-grid">
          {gallery.map((g, i) => (
            <div key={i} className="gallery-item">
              <img src={g.src} alt={g.alt} />
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="cta-band">
          <div>
            <span className="eyebrow" style={{ color: "var(--gold)" }}>
              Make a Difference
            </span>
            <h2>Help Us Build a Meaningful Life For One &amp; All</h2>
            <p style={{ marginBottom: "1.4rem" }}>{site.trustNote}</p>
            <Link href="/donate/" className="btn gold">
              Donate Now
            </Link>
          </div>
          <div className="cta-bank">
            <h3 style={{ color: "var(--gold)", marginBottom: ".7rem" }}>
              Direct Bank Transfer
            </h3>
            <p>
              <strong>Account Name:</strong> {donation.accountName}
            </p>
            <p>
              <strong>Bank:</strong> {donation.bankName}
            </p>
            <p>
              <strong>A/C No:</strong> {donation.accountNumber}
            </p>
            <p>
              <strong>IFSC:</strong> {donation.ifsc}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
