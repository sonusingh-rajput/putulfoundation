import Link from "next/link";
import { site } from "@/data";
import { formatDate } from "@/lib";
import PostCard from "@/components/PostCard";
import { Reveal } from "@/components/Motion";

export default function EventDetailClient({ post, category, related }) {
  return (
    <>
      <article className="max-w-6xl mx-auto px-5 py-12 md:py-16">
        <nav className="flex flex-wrap gap-2 text-sm text-[#6E5D53] mb-5" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-crimson hover:underline">
            होम
          </Link>
          <span>/</span>
          <Link href="/events/" className="hover:text-crimson hover:underline">
            कार्यक्रम
          </Link>
          {category && (
            <>
              <span>/</span>
              <Link
                href={`/events/category/${category.slug}/`}
                className="hover:text-crimson hover:underline"
              >
                {category.name}
              </Link>
            </>
          )}
        </nav>

        <span className="inline-block bg-sand text-crimson font-semibold text-xs rounded-full px-3.5 py-1 mb-3">
          {category?.name}
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-maroon leading-tight">
          {post.title}
        </h1>
        <p className="text-sm text-[#6E5D53] mt-3">
          {formatDate(post.date)} · {post.place} · {site.name}
        </p>

        {post.image && (
          <Reveal className="mt-7">
            <img
              src={post.image}
              alt={post.title}
              className="w-full max-h-[520px] object-cover rounded-2xl border border-[#EEDFC8] shadow-md"
            />
          </Reveal>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mt-10">
          <div className="lg:col-span-8 space-y-5">
            {post.body.map((t, i) => (
              <p key={i} className="text-base md:text-lg text-ink/90 leading-relaxed">
                {t}
              </p>
            ))}

            {post.points && post.points.length > 0 && (
              <div className="bg-sand/70 border border-[#EEDFC8] border-l-[5px] border-l-gold rounded-2xl p-6 md:p-7 my-6">
                <h2 className="font-serif text-xl md:text-2xl font-bold text-maroon mb-4">
                  कार्यक्रम के प्रमुख बिंदु
                </h2>
                <ul className="space-y-3">
                  {post.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-base text-ink/90">
                      <span className="mt-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-crimson text-white text-xs font-bold shrink-0">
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
                <h2 className="font-serif text-2xl font-bold text-maroon mb-4">
                  कार्यक्रम फोटो गैलरी
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {post.gallery.map((src, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-xl border border-[#EEDFC8] aspect-[4/3]"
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

            <div className="flex flex-wrap gap-3 pt-6">
              <Link
                href="/events/"
                className="inline-flex items-center rounded-full bg-crimson text-white font-semibold px-6 py-2.5 text-sm hover:bg-maroon transition-colors"
              >
                ← सभी कार्यक्रम
              </Link>
              {category && (
                <Link
                  href={`/events/category/${category.slug}/`}
                  className="inline-flex items-center rounded-full bg-gold text-maroon font-semibold px-6 py-2.5 text-sm hover:bg-sand transition-colors"
                >
                  {category.name} के अन्य कार्यक्रम
                </Link>
              )}
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white border border-[#EEDFC8] border-t-[5px] border-t-gold rounded-2xl p-6 shadow-xs">
              <h3 className="font-serif text-xl font-bold text-maroon mb-4">कार्यक्रम विवरण</h3>
              <dl className="divide-y divide-[#EEDFC8] text-sm">
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-[#6E5D53]">श्रेणी</dt>
                  <dd className="font-semibold text-right">{category?.name || post.category}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-[#6E5D53]">दिनांक</dt>
                  <dd className="font-semibold text-right">{formatDate(post.date)}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-[#6E5D53]">स्थान</dt>
                  <dd className="font-semibold text-right">{post.place}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-[#6E5D53]">आयोजक</dt>
                  <dd className="font-semibold text-right">{site.name}</dd>
                </div>
              </dl>
            </div>

            <div className="bg-maroon border border-gold/40 border-l-[5px] border-l-gold rounded-2xl p-6 text-white shadow-sm">
              <small className="text-xs font-bold uppercase tracking-wider text-gold">
                सहयोग करें
              </small>
              <h3 className="font-serif text-xl font-bold text-gold mt-1 mb-2">
                ऐसी पहलों को आगे बढ़ाएँ
              </h3>
              <p className="text-sm text-ivory/90 leading-relaxed mb-5">
                पुतुल फाउंडेशन को दिया गया दान 80-G के तहत कर-मुक्त है और सीधे समाज सेवा में उपयोग
                होता है।
              </p>
              <Link
                href="/donate/"
                className="inline-flex items-center rounded-full bg-gold text-maroon font-semibold px-6 py-2 text-sm hover:bg-white transition-colors"
              >
                अभी दान करें ♥
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-sand py-14 border-t border-[#EEDFC8]">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-maroon mb-8">
              संबंधित {category?.name} कार्यक्रम
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
