import { cpSync, mkdirSync } from "node:fs";

const files = [
  "index.html",
  "about",
  "contact",
  "privacy",
  "terms",
  "services",
  "reviews",
  "js",
  "images",
  "favicon.svg",
  "og-image.png",
  "robots.txt",
  ".nojekyll",
];

mkdirSync("dist/css", { recursive: true });
cpSync("css/styles.css", "dist/css/styles.css");

for (const file of files) {
  cpSync(file, `dist/${file}`, { recursive: true });
}
