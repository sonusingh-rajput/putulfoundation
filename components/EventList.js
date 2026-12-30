import Link from "next/link";
import { categories } from "@/data";
import { allPosts } from "@/lib";
import PostCard from "./PostCard";

export default function EventList({ category }) {
  const list = allPosts().filter((p) => !category || p.category === category);

  return (
    <section className="bg-[#FFF9F0] py-14">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-wrap gap-2.5 mb-8">
          <Link
            href="/events/"
            className={`rounded-full px-4 py-1.5 text-sm font-semibold border transition-all duration-200 ${
              !category
                ? "bg-[#5E160D] text-white border-[#5E160D] shadow-sm"
                : "bg-white border-slate-300 text-[#5E160D] hover:border-[#C4161C] hover:text-[#C4161C]"
            }`}
          >
            All
          </Link>
          {categories.map((c) => {
            const isActive = category === c.slug;
            return (
              <Link
                key={c.slug}
                href={`/events/category/${c.slug}/`}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold border transition-all duration-200 ${
                  isActive
                    ? "bg-[#5E160D] text-white border-[#5E160D] shadow-sm"
                    : "bg-white border-slate-300 text-[#5E160D] hover:border-[#C4161C] hover:text-[#C4161C]"
                }`}
              >
                {c.name}
              </Link>
            );
          })}
        </div>

        {list.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        ) : (
          <p className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-[#5E160D] font-medium">
            No posts here yet. Please check back soon.
          </p>
        )}
      </div>
    </section>
  );
}
