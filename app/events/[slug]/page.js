import Link from "next/link";
import { posts, site } from "@/data";
import { allPosts, categoryOf, formatDate } from "@/lib";
import PostCard from "@/components/PostCard";
import { Reveal } from "@/components/Motion";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

const find = async (params) => {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug);
};

export async function generateMetadata({ params }) {
  const p = await find(params);
  return { title: p.title, description: p.excerpt };
}

export default async function Post({ params }) {
  const p = await find(params);
  const cat = categoryOf(p.category);
  const related = allPosts()
    .filter((item) => item.category === p.category && item.slug !== p.slug)
    .slice(0, 3);

  return (
    <>
      <article className="max-w-6xl mx-auto px-5 py-12 md:py-16">
        <nav className="flex flex-wrap gap-2 text-sm text-[#6E5D53] mb-5" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-crimson hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/events/" className="hover:text-crimson hover:underline">
            Events
          </Link>
          {cat && (
            <>
              <span>/</span>
              <Link
                href={`/events/category/${cat.slug}/`}
                className="hover:text-crimson hover:underline"
              >
                {cat.name}
              </Link>
            </>
          )}
        </nav>

        <span className="inline-block bg-sand text-crimson font-semibold text-xs rounded-full px-3.5 py-1 mb-3">
          {cat?.name}
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-maroon leading-tight">
          {p.title}
        </h1>
        <p className="text-sm text-[#6E5D53] mt-3">
          {formatDate(p.date)} · {p.place} · {site.name}
        </p>

        {p.image && (
          <Reveal className="mt-7">
            <img
              src={p.image}
              alt={p.title}
              className="w-full max-h-[520px] object-cover rounded-2xl border border-[#EEDFC8] shadow-md"
            />
          </Reveal>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mt-10">
          <div className="lg:col-span-8 space-y-5">
            {p.body.map((t, i) => (
              <p key={i} className="text-base md:text-lg text-ink/90 leading-relaxed">
                {t}
              </p>
            ))}

            {p.gallery && p.gallery.length > 0 && (
              <div className="pt-6">
                <h2 className="font-serif text-2xl font-bold text-maroon mb-4">
                  Event Photo Gallery
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {p.gallery.map((src, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-xl border border-[#EEDFC8] aspect-[4/3]"
                    >
                      <img
                        src={src}
                        alt={`${p.title} photo ${idx + 1}`}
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
                className="inline-flex items-center rounded-full bg-crimson text-white font-semibold px-6 py-2.5 hover:bg-maroon transition-colors"
              >
                ← All Events
              </Link>
              {cat && (
                <Link
                  href={`/events/category/${cat.slug}/`}
                  className="inline-flex items-center rounded-full bg-gold text-maroon font-semibold px-6 py-2.5 hover:bg-sand transition-colors"
                >
                  More in {cat.name}
                </Link>
              )}
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white border border-[#EEDFC8] border-t-[5px] border-t-gold rounded-2xl p-6 shadow-sm">
              <h3 className="font-serif text-xl font-bold text-maroon mb-4">Event Summary</h3>
              <dl className="divide-y divide-[#EEDFC8] text-sm">
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-[#6E5D53]">Category</dt>
                  <dd className="font-semibold text-right">{cat?.name || p.category}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-[#6E5D53]">Date</dt>
                  <dd className="font-semibold text-right">{formatDate(p.date)}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-[#6E5D53]">Location</dt>
                  <dd className="font-semibold text-right">{p.place}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-[#6E5D53]">Organized By</dt>
                  <dd className="font-semibold text-right">{site.name}</dd>
                </div>
              </dl>
            </div>

            <div className="bg-maroon border border-gold/40 border-l-[5px] border-l-gold rounded-2xl p-6 text-white shadow-sm">
              <small className="text-xs font-semibold uppercase tracking-wider text-gold">
                Support Our Mission
              </small>
              <h3 className="font-serif text-xl font-bold text-gold mt-1 mb-2">
                Help Sustain Initiatives Like This
              </h3>
              <p className="text-sm text-ivory/90 leading-relaxed mb-5">
                Contributions to Putul Foundation qualify for 80-G tax exemption and directly fund
                community welfare, health camps, and women&apos;s sports.
              </p>
              <Link
                href="/donate/"
                className="inline-flex items-center rounded-full bg-gold text-maroon font-semibold px-6 py-2 hover:bg-white transition-colors"
              >
                Donate Now
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-sand py-16">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-maroon mb-8">
              Related {cat?.name} Events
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
