import Link from "next/link";

const ART = `
 ○────────╮     ╭────────○
          │     │
 ○──╮     ╰─ · ─╯     ╭──○
    │                 │
    ╰───── ·   · ─────╯
`;

export default function NotFound() {
  return (
    <div className="wrap lost">
      <pre aria-hidden="true">{ART}</pre>
      <h1>This page isn&rsquo;t connected</h1>
      <p>The address may have changed. Head back <Link href="/">home</Link> or browse the <Link href="/journal">journal</Link>.</p>
    </div>
  );
}
