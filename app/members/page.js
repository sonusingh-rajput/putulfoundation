import Banner from "@/components/Banner";
import { members } from "@/data";

export const metadata = { title: "Members" };

export default function Members() {
  return (
    <>
      <Banner
        title="Our Members & Trustees"
        text="Passionate individuals committed to bringing positive change to our society."
      />
      <section className="wrap section">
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
      </section>
    </>
  );
}
