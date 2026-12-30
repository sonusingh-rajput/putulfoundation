import Link from "next/link";
import { categoryOf, formatDate } from "@/lib";

export function Cover({ post, tall = false }) {
  return post.image ? (
    <div className={`overflow-hidden bg-sand ${tall ? "h-full min-h-[280px]" : "h-52"}`}>
      <img
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        src={post.image}
        alt={post.title}
      />
    </div>
  ) : (
    <div
      className={`grid place-items-center bg-gradient-to-br from-maroon to-crimson ${
        tall ? "h-full min-h-[280px]" : "h-52"
      }`}
      aria-hidden="true"
    >
      <span className="w-8 h-8 rounded-tr-full rounded-br-full rounded-bl-full rotate-45 bg-gradient-to-br from-white via-gold to-ember shadow-[0_0_24px_rgba(255,190,60,0.5)]" />
    </div>
  );
}

export default function PostCard({ post }) {
  return (
    <Link
      href={`/events/${post.slug}/`}
      className="group flex flex-col bg-white border border-[#EEDFC8] rounded-2xl overflow-hidden shadow-sm hover:shadow-[0_16px_36px_rgba(94,22,13,0.12)] transition-all duration-300 hover:-translate-y-1"
    >
      <Cover post={post} />
      <div className="p-5 flex-1 flex flex-col">
        <span className="inline-block self-start bg-sand text-crimson font-semibold text-xs rounded-full px-3 py-1 mb-2.5">
          {categoryOf(post.category)?.name}
        </span>
        <h3 className="font-serif text-lg font-bold text-maroon group-hover:text-crimson transition-colors line-clamp-2 mb-2">
          {post.title}
        </h3>
        <p className="text-sm text-[#6E5D53] line-clamp-3 mb-4 flex-1">{post.excerpt}</p>
        <div className="pt-3 border-t border-[#F4E9D8] flex items-center justify-between text-xs text-[#75645A]">
          <span>
            {formatDate(post.date)} · {post.place}
          </span>
          <span className="font-semibold text-crimson group-hover:translate-x-1 transition-transform">
            Read →
          </span>
        </div>
      </div>
    </Link>
  );
}
