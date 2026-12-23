import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/cables";
import { formatDate, getPost, getPosts, renderBody } from "@/lib/journal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    robots: post.sample ? { index: false } : undefined,
    openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date, images: ["/img/odyssy-icon.png"] },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  const post = posts[index];
  if (!post) notFound();
  const next = posts[index + 1] ?? posts[0];
  return (
    <article className="post">
      <div className="post-cover"><Cover slug={post.slug} index={post.index} /></div>
      <header>
        <p className="meta">
          <span>{post.kind}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.minutes} min read</span>
          <span>{post.author}</span>
        </p>
        <h1>{post.title}</h1>
        <p className="lede">{post.summary}</p>
        {post.sample && <p className="sample-note">This is a sample entry, written to show what the journal will look like.</p>}
      </header>
      <div className="prose" dangerouslySetInnerHTML={{ __html: renderBody(post) }} />
      <nav className="post-nav" aria-label="Journal">
        <Link href="/journal">All entries</Link>
        {next.slug !== post.slug && <Link href={`/journal/${next.slug}`}>Read next: {next.title}</Link>}
      </nav>
    </article>
  );
}
