import Link from "next/link";
import { formatDate, type Post } from "@/lib/journal";
import { Cover } from "./cables";

export default function PostCard({ post, level = 3 }: { post: Post; level?: 2 | 3 }) {
  const Title = level === 2 ? "h2" : "h3";
  return (
    <article className="post-card">
      <Cover slug={post.slug} index={post.index} />
      <div>
        <p className="meta">
          {post.sample && <span className="sample">Sample</span>}
          <span>{post.kind}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <Title>
          <Link href={`/journal/${post.slug}`}>{post.title}</Link>
        </Title>
        <p>{post.summary}</p>
      </div>
    </article>
  );
}
