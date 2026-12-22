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
