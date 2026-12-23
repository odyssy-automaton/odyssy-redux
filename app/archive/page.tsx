import type { Metadata } from "next";
import { Suspense } from "react";
import Archive, { ArchiveStill } from "@/components/Archive";
import { ARCHIVE, byDate } from "@/lib/archive";
import { getEntries } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Archive",
  description: "Everything Odyssy has made and written since 2016: tools, organizations, experiments and research on self-organizing networks.",
};

export default function ArchivePage() {
  const entries = [...ARCHIVE, ...getEntries()].sort(byDate);
  return (
    <div className="wrap journal-index">
      <h1>Archive</h1>
      <p className="lede">Everything we&rsquo;ve made and written, from our first co-op to what&rsquo;s underway now. We built much of it with many other people.</p>
      <Suspense fallback={<ArchiveStill entries={entries} />}>
        <Archive entries={entries} />
      </Suspense>
    </div>
  );
}
