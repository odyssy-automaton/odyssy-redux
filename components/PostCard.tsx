import Link from "next/link";
import { formatDate, type Post } from "@/lib/journal";

/** One row in the journal listing. */
export default function PostCard({ post, level = 3 }: { post: Post; level?: 2 | 3 }) {
  const Title = level === 2 ? "h2" : "h3";
  return (
    <li className="post-row">
      <p className="meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>{post.kind}</span>
        {post.sample && <span className="sample">Sample</span>}
      </p>
      <div>
        <Title>
          <Link href={`/journal/${post.slug}`}>{post.title}</Link>
        </Title>
        <p>{post.summary}</p>
      </div>
      <span className="go" aria-hidden="true">→</span>
    </li>
  );
}
