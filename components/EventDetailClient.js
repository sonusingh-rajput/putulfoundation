import Link from "next/link";
import { site } from "@/data";
import { formatDate } from "@/lib";
import PostCard from "@/components/PostCard";
import { Reveal } from "@/components/Motion";
import ShareButtons from "@/components/ShareButtons";

export default function EventDetailClient({ post, category, related }) {
  return (
    <div className="bg-[#FFF9F0]">
      <article className="max-w-6xl mx-auto px-5 py-12 md:py-16">
        <nav className="flex flex-wrap gap-2 text-sm text-slate-500 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#C4161C] hover:underline">
            होम
          </Link>
          <span>/</span>
          <Link href="/events/" className="hover:text-[#C4161C] hover:underline">
            कार्यक्रम
          </Link>
          {category && (
            <>
              <span>/</span>
              <Link
                href={`/events/category/${category.slug}/`}
                className="hover:text-[#C4161C] hover:underline"
              >
                {category.name}
              </Link>
            </>
          )}
        </nav>

        <span className="inline-block bg-[#FFEDD5] text-[#C4161C] font-bold text-xs rounded-full px-3.5 py-1 mb-3">
          {category?.name}
        </span>
        <h1 className="text-3xl md:text-5xl font-bold text-[#5E160D] leading-tight">
          {post.title}
        </h1>
        <p className="text-sm text-slate-500 mt-3">
          {formatDate(post.date)} · {post.place} · {site.name}
        </p>

        {post.image && (
          <Reveal className="mt-7">
            <img
              src={post.image}
              alt={post.title}
              className="w-full max-h-[520px] object-cover rounded-[24px] border border-slate-200 shadow-md"
            />
          </Reveal>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mt-10">
          <div className="lg:col-span-8 space-y-5">
            {post.body.map((t, i) => (
              <p key={i} className="text-base md:text-lg text-slate-700 leading-relaxed">
                {t}
              </p>
            ))}

            {post.points && post.points.length > 0 && (
              <div className="bg-white border border-slate-200 border-b-[5px] border-b-[#C4161C] rounded-[20px] p-6 md:p-7 my-6 shadow-xs">
                <h2 className="text-xl md:text-2xl font-bold text-[#5E160D] mb-4">
                  कार्यक्रम के प्रमुख बिंदु
                </h2>
                <ul className="space-y-3">
                  {post.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-base text-slate-700">
                      <span className="mt-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FFEDD5] text-[#C4161C] text-xs font-bold shrink-0">
                        {idx + 1}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {post.gallery && post.gallery.length > 0 && (
              <div className="pt-4">
                <h2 className="text-2xl font-bold text-[#5E160D] mb-4">
                  कार्यक्रम फोटो गैलरी
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {post.gallery.map((src, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-2xl border border-slate-200 aspect-[4/3] bg-white"
                    >
                      <img
                        src={src}
                        alt={`${post.title} photo ${idx + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-6">
              <Link
                href="/events/"
                className="inline-flex items-center rounded-full bg-[#5E160D] hover:bg-[#C4161C] text-white font-semibold px-6 py-2.5 text-sm transition-colors"
              >
                ← सभी कार्यक्रम
              </Link>
              {category && (
                <Link
                  href={`/events/category/${category.slug}/`}
                  className="inline-flex items-center rounded-full bg-[#C4161C] hover:bg-[#5E160D] text-white font-semibold px-6 py-2.5 text-sm transition-colors"
                >
                  {category.name} के अन्य कार्यक्रम
                </Link>
              )}
              <ShareButtons title={post.title} slug={post.slug} inline />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white border border-slate-200 border-b-[5px] border-b-[#E1442C] rounded-[20px] p-6 shadow-xs">
              <h3 className="text-xl font-bold text-[#5E160D] mb-4">कार्यक्रम विवरण</h3>
              <dl className="divide-y divide-slate-100 text-sm">
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500">श्रेणी</dt>
                  <dd className="font-semibold text-[#5E160D] text-right">
                    {category?.name || post.category}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500">दिनांक</dt>
                  <dd className="font-semibold text-[#5E160D] text-right">
                    {formatDate(post.date)}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500">स्थान</dt>
                  <dd className="font-semibold text-[#5E160D] text-right">{post.place}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500">आयोजक</dt>
                  <dd className="font-semibold text-[#5E160D] text-right">{site.name}</dd>
                </div>
              </dl>
            </div>

            <div className="bg-gradient-to-br from-[#5E160D] to-[#7B1710] rounded-[20px] p-6 text-white shadow-md">
              <small className="text-xs font-bold uppercase tracking-wider text-[#C4161C]">
                सहयोग करें
              </small>
              <h3 className="text-xl font-bold text-white mt-1 mb-2">
                ऐसी पहलों को आगे बढ़ाएँ
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed mb-5">
                पुतुल फाउंडेशन को दिया गया दान 80-G के तहत कर-मुक्त है और सीधे समाज सेवा में उपयोग
                होता है।
              </p>
              <Link
                href="/donate/"
                className="inline-flex items-center rounded-full bg-[#C4161C] hover:bg-white text-white hover:text-[#5E160D] font-bold px-6 py-2 text-sm transition-colors"
              >
                अभी दान करें ♥
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-white py-14 border-t border-slate-200/70">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="text-2xl md:text-3xl font-bold text-[#5E160D] mb-8">
              संबंधित <span className="text-[#C4161C]">{category?.name}</span> कार्यक्रम
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
