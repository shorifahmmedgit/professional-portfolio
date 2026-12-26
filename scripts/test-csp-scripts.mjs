// Run after a build: fails if any page contains an inline script that the live
// Content-Security-Policy (script-src 'self') would block.
import fs from 'node:fs/promises';

const pages = (await fs.readdir('dist', { recursive: true })).filter(file => file.endsWith('.html'));
const blocked = [];
for (const page of pages) {
  const html = await fs.readFile(`dist/${page}`, 'utf8');
  for (const [, attributes] of html.matchAll(/<script\b([^>]*)>/g)) {
    if (!/\bsrc=/.test(attributes) && !/application\/ld\+json/.test(attributes)) blocked.push(page);
  }
}
if (!pages.length) throw new Error('No built pages found. Run the build first.');
if (blocked.length) throw new Error(`Inline scripts would be blocked on: ${blocked.join(', ')}`);
console.log(`CSP script check passed: ${pages.length} pages, no blocked inline scripts.`);
