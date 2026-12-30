import Link from "next/link";
import { categoryOf, formatDate } from "@/lib";
import ShareButtons from "@/components/ShareButtons";

export function Cover({ post, tall = false }) {
  return post.image ? (
    <div className={`overflow-hidden bg-slate-100 ${tall ? "h-full min-h-[280px]" : "h-52"}`}>
      <img
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        src={post.image}
        alt={post.title}
      />
    </div>
  ) : (
    <div
      className={`grid place-items-center bg-gradient-to-br from-[#5E160D] to-[#C4161C] ${
        tall ? "h-full min-h-[280px]" : "h-52"
      }`}
      aria-hidden="true"
    >
      <span className="w-8 h-8 rounded-full bg-[#C4161C] shadow-lg" />
    </div>
  );
}

export default function PostCard({ post }) {
  return (
    <Link
      href={`/events/${post.slug}/`}
      className="group flex flex-col bg-white border border-slate-200/80 border-b-[5px] border-b-[#C4161C] rounded-[20px] overflow-hidden shadow-[0_10px_28px_rgba(11,37,69,0.06)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <Cover post={post} />
      <div className="p-5 flex-1 flex flex-col">
        <span className="inline-block self-start bg-[#FFEDD5] text-[#C4161C] font-bold text-xs rounded-full px-3 py-1 mb-2.5">
          {categoryOf(post.category)?.name}
        </span>
        <h3 className="text-lg font-bold text-[#5E160D] group-hover:text-[#C4161C] transition-colors line-clamp-2 mb-2">
          {post.title}
        </h3>
        <p className="text-sm text-slate-600 line-clamp-3 mb-4 flex-1">{post.excerpt}</p>
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="truncate">
            {formatDate(post.date)} · {post.place}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <ShareButtons title={post.title} slug={post.slug} compact />
            <span className="font-bold text-[#C4161C] group-hover:translate-x-1 transition-transform">
              Read →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
