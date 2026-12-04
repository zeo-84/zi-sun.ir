// Post-build fixes for the fully static export in ./out.
//
// The site is built with `assetPrefix: '.'` so that HTML, JS and CSS use
// document-relative URLs (./_next/...). That lets the exact same build work at
// the domain root, under /<repo>/ on github.io, and on a custom domain.
//
// Next.js has one rough edge in this mode: font files referenced from the
// emitted CSS are written as `url(_next/static/media/...)`, which is resolved
// relative to `/_next/static/css/` and therefore 404s. Rewrite them to a
// correct relative URL (`../media/...`). Also drop a .nojekyll file so GitHub
// Pages serves the `_next` folder untouched.
import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "out");

if (!fs.existsSync(outDir)) {
  console.error("[fix-export] ./out not found — run `next build` first.");
  process.exit(1);
}

// 1) Fix relative font URLs inside exported CSS.
const cssDir = path.join(outDir, "_next", "static", "css");
let cssFixed = 0;

if (fs.existsSync(cssDir)) {
  for (const file of fs.readdirSync(cssDir)) {
    if (!file.endsWith(".css")) continue;
    const full = path.join(cssDir, file);
    const before = fs.readFileSync(full, "utf8");
    const after = before.replace(
      /url\((?:\.\/)?_next\/static\/media\//g,
      "url(../media/"
    );
    if (after !== before) {
      fs.writeFileSync(full, after, "utf8");
      cssFixed++;
    }
  }
}

// 2) Tell GitHub Pages not to run Jekyll (keeps _next/ intact).
fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");

// 3) Fail loudly if any root-absolute asset reference slipped through,
//    because that would break the site under /<repo>/.
const publicDirs = ["images", "fonts"];
const problems = [];

function checkHtml(file) {
  const html = fs.readFileSync(file, "utf8");
  for (const dir of publicDirs) {
    const re = new RegExp(`(?:src|href)="/${dir}/`, "g");
    if (re.test(html)) problems.push(`${path.basename(file)} → /${dir}/`);
  }
}

for (const file of ["index.html", "404.html"]) {
  const full = path.join(outDir, file);
  if (fs.existsSync(full)) checkHtml(full);
}

if (problems.length) {
  console.error("[fix-export] root-absolute asset references found:");
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}

console.log(
  `[fix-export] done — ${cssFixed} CSS file(s) rewritten, .nojekyll added.`
);
