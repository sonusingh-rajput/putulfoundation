import Banner from "@/components/Banner";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <Banner
        title="Contact Us"
        text="Whether you want to volunteer, donate, or learn more about our mission, we are ready to talk."
      />
      <section className="wrap section grid two-col">
        <div>
          <div className="card pad">
            <h3>Our Location</h3>
            <p>{site.address}</p>
            <p style={{ color: "var(--muted)", marginTop: ".3rem" }}>{site.altAddress}</p>
            <h3 style={{ marginTop: "1.2rem" }}>Call Us</h3>
            <p>
              <a className="link" href={`tel:${site.phone}`}>{site.phone}</a>
              {" · "}
              <a className="link" href={`tel:${site.phoneAlt}`}>{site.phoneAlt}</a>
            </p>
            <h3 style={{ marginTop: "1.2rem" }}>Email Us</h3>
            <p>
              <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <h3 style={{ marginTop: "1.2rem" }}>Social</h3>
            <p>
              <a className="link" href={site.facebook} target="_blank" rel="noreferrer">
                Facebook Page
              </a>
            </p>
          </div>
          <iframe
            title="Putul Foundation Location Map"
            className="map-frame"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14390.87163459174!2d85.11053153664797!3d25.614304678235252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58602b924765%3A0xe5fbb1e617d9ab4c!2sSri%20Krishna%20Nagar%2C%20Patna%2C%20Bihar%20800001!5e0!3m2!1sen!2sin!4v1703666014498!5m2!1sen!2sin"
          />
        </div>
        <ContactForm email={site.email} />
      </section>
    </>
  );
}
