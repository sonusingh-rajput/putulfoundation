import Link from "next/link";
import { categories } from "@/data";
import { allPosts } from "@/lib";
import PostCard from "./PostCard";

export default function EventList({ category }) {
  const list = allPosts().filter((p) => !category || p.category === category);
  return (
    <section className="wrap section">
      <div className="chips">
        <Link href="/events/" className={!category ? "on" : ""}>All</Link>
        {categories.map((c) => (
          <Link key={c.slug} href={`/events/category/${c.slug}/`} className={category === c.slug ? "on" : ""}>{c.name}</Link>
        ))}
      </div>
      {list.length
        ? <div className="grid three">{list.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        : <p className="note">No posts here yet. Please check back soon.</p>}
    </section>
  );
}
