import type { Metadata } from "next";
import { Pipes } from "@/components/cables";
import PostCard from "@/components/PostCard";
import { getPosts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Research journal",
  description: "What Odyssy tried and learned, published every two weeks as open research into collaborative AI for self-organizing groups.",
};

export default function JournalIndex() {
  return (
    <div className="wrap journal-index">
      <Pipes slug="journal" cols={150} rows={6} count={5} />
      <h1>Research journal</h1>
      <p className="lede">
        Every two weeks we publish what we tried and what we learned as we work toward AI that helps groups organize themselves. It&rsquo;s free for anyone to use. Follow along by <a href="/journal/rss.xml">RSS</a>.
      </p>
      <ul className="posts">
        {getPosts().map((p) => <PostCard key={p.slug} post={p} level={2} />)}
      </ul>
    </div>
  );
}
