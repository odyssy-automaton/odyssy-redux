import Link from "next/link";
import { NAV } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";

export default function Header({ logo }: { logo: React.ReactNode }) {
  return (
    <header className="site-header">
      <Link href="/" className="logo" aria-label="Odyssy home">{logo}</Link>
      <nav aria-label="Main">
        {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        <ThemeToggle />
      </nav>
    </header>
  );
}
