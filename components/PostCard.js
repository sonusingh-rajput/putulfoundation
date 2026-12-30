import Link from "next/link";
import { categoryOf, formatDate } from "@/lib";

export function Cover({ post }) {
  return post.image ? (
    <img className="cover" src={post.image} alt={post.title} />
  ) : (
    <div className="cover empty" aria-hidden="true">
      <span className="flame" />
    </div>
  );
}

export default function PostCard({ post }) {
  return (
    <Link href={`/events/${post.slug}/`} className="card post">
      <Cover post={post} />
      <div className="pad">
        <span className="tag">{categoryOf(post.category)?.name}</span>
        <h3>{post.title}</h3>
        <p className="excerpt-clamp">{post.excerpt}</p>
        <small>
          {formatDate(post.date)} · {post.place}
        </small>
      </div>
    </Link>
  );
}
