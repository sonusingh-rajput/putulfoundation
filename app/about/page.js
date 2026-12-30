import Banner from "@/components/Banner";
import { about, site } from "@/data";

export const metadata = { title: "About" };

export default function About() {
  return (
    <>
      <Banner
        title="About Putul Foundation"
        text="A registered Public Charitable Trust serving humanity since inception."
      />
      <section className="wrap section welcome">
        <div>
          <img
            src={about.image}
            alt="Putul Foundation outreach"
            className="welcome-img"
          />
        </div>
        <div>
          <span className="eyebrow">Who We Are</span>
          <h2>Named in Loving Memory of Late Sunaina Verma (Putul)</h2>
          <p>{about.story}</p>
          <p style={{ marginTop: "1rem", color: "var(--muted)" }}>{site.trustNote}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap section">
          <div className="grid two-col">
            <div className="card pad top">
              <h3>Our Mission</h3>
              <p>{about.mission}</p>
            </div>
            <div className="card pad top">
              <h3>Our Vision</h3>
              <p>{about.vision}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <span className="eyebrow">Our Core Focus</span>
        <h2>What We Do</h2>
        <div className="grid three">
          {about.coreFocus.map((item, i) => (
            <div key={i} className="card pad work">
              <h3>{item.title}</h3>
              <p style={{ color: "var(--muted)" }}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
