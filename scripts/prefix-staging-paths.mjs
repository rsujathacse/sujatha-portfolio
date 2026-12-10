// Staging only: some pages hard-code root paths such as "/img/..." and
// "/docs/..." in raw HTML/JSX, which Docusaurus does not rewrite for a
// non-root baseUrl. This script prefixes those paths in the built staging
// site so the staging copy at /sujatha-portfolio/ loads its own images and
// links. Production builds (baseUrl '/') never run this script.
//
// Usage: node scripts/prefix-staging-paths.mjs <build-dir> <base-url>

import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const [, , buildDir, baseUrl] = process.argv;
if (!buildDir || !baseUrl || !baseUrl.startsWith('/') || !baseUrl.endsWith('/') || baseUrl === '/') {
  console.error('Usage: node scripts/prefix-staging-paths.mjs <build-dir> </base-url/>');
  process.exit(1);
}

// Top-level folders served by the site (static/ folders and route roots).
const roots = [
  'img', 'files', 'docs', 'aiml', 'apis', 'experience', 'talks',
  'portfolio', 'content-strategy',
];
const prefix = baseUrl.slice(1); // e.g. "sujatha-portfolio/"
// Match a quote followed by "/<root>/" or "/<root>" ending the value,
// for example "/img/a.png", '/docs/intro', "/experience".
const pattern = new RegExp(`(["'\`])/(${roots.join('|')})(?=[/"'\`?#])`, 'g');

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(html|js)$/.test(entry.name)) yield full;
  }
}

let files = 0;
let replacements = 0;
for await (const file of walk(buildDir)) {
  const text = await readFile(file, 'utf8');
  let count = 0;
  const updated = text.replace(pattern, (_, quote, root) => {
    count += 1;
    return `${quote}/${prefix}${root}`;
  });
  if (count > 0) {
    await writeFile(file, updated);
    files += 1;
    replacements += count;
  }
}
console.log(`Prefixed ${replacements} root paths with ${baseUrl} in ${files} files.`);
