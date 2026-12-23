import fs from "node:fs";
import path from "node:path";

/** The full logo inlined, so its dark parts can follow the theme. Class names are scoped to avoid leaking. */
const svg = fs
  .readFileSync(path.join(process.cwd(), "public/img/odyssy__logo--standard.svg"), "utf8")
  .replace(/<title>.*?<\/title>/, "")
  .replace(/<svg /, '<svg aria-hidden="true" ')
  .replace(/class="([a-f])"/g, 'class="lg-$1"')
  .replace(/\.([a-f]) \{/g, ".lg-$1 {")
  .replace("#271d47", "var(--ink)")
  .replace("#5e3f99", "var(--violet)");

export default function Logo() {
  return <span className="logo-art" dangerouslySetInnerHTML={{ __html: svg }} />;
}

/** The mark on its own, in fixed colors for dark backgrounds. */
export function Emblem() {
  const mark = svg
    .replace(/viewBox="[^"]*"/, 'viewBox="0 0 432 499"')
    .replaceAll("var(--ink)", "#fbfbf8")
    .replaceAll("var(--violet)", "#9a77e6")
    .replaceAll("lg-", "em-");
  return <div className="emblem" dangerouslySetInnerHTML={{ __html: mark }} />;
}
