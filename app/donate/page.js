import Link from "next/link";
import Banner from "@/components/Banner";
import BankCard from "@/components/BankCard";
import { site } from "@/data";

export const metadata = { title: "Donate" };

export default function Donate() {
  return (
    <>
      <Banner
        title="Make a Donation"
        text="Every contribution makes a difference for India's underserved families."
      />
      <section className="wrap section grid two-col">
        <BankCard />
        <div className="card pad top">
          <h3>80-G Tax Exemption &amp; Trust Status</h3>
          <p style={{ marginBottom: "1rem" }}>{site.trustNote}</p>
          <p style={{ color: "var(--muted)", marginBottom: "1.2rem" }}>
            Your donation will further extend our vision of ensuring a happy and healthy life for
            underprivileged families, supporting health camps, education, and women&apos;s sports.
          </p>
          <Link href="/contact/" className="btn">
            Contact Us for Receipts &amp; Queries
          </Link>
        </div>
      </section>
      <section className="wrap center section" style={{ paddingTop: 0 }}>
        <h2>Give in Other Ways</h2>
        <p className="lead">
          Donate blankets, sponsor a women&apos;s cricket kit, or volunteer at a health camp in Patna.
        </p>
        <Link href="/contact/" className="btn">
          Become a Volunteer
        </Link>
      </section>
    </>
  );
}
