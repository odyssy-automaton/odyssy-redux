"use client";
import Link from "next/link";
import { useState } from "react";
import { NAV } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";

export default function Header({ logo }: { logo: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <Link href="/" className="logo" aria-label="Odyssy home" onClick={() => setOpen(false)}>
        {logo}
      </Link>
      <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-nav" className={open ? "open" : undefined} aria-label="Main">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
