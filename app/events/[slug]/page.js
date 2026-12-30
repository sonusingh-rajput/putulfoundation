import Link from "next/link";
import { posts } from "@/data";
import { categoryOf, formatDate } from "@/lib";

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
  return (
    <article className="wrap section article">
      <span className="tag">{categoryOf(p.category)?.name}</span>
      <h1>{p.title}</h1>
      <small>{formatDate(p.date)} · {p.place}</small>
      {p.image && <img className="cover" src={p.image} alt={p.title} />}
      {p.body.map((t, i) => <p key={i}>{t}</p>)}
      <Link href="/events/" className="btn">All events</Link>
    </article>
  );
}
