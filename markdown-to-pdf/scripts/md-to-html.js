#!/usr/bin/env node
/**
 * md-to-html.js
 *
 * Convert a Markdown file into a single, fully self-contained HTML document
 * with the print stylesheet inlined. This mirrors resumd's `decorateHtml`
 * approach: the Markdown-rendered body is wrapped in a complete HTML document
 * whose <head> inlines the entire PDF CSS, so that the result is immune to
 * any surrounding page styles and can be printed directly by a headless
 * browser (the same engine resumd drives via print-js).
 *
 * Usage:
 *   node md-to-html.js <input.md> [output.html]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CSS_PATH = resolve(__dirname, '..', 'assets', 'print.css');

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function main() {
  const [input, output] = process.argv.slice(2);
  if (!input) {
    console.error('Usage: node md-to-html.js <input.md> [output.html]');
    process.exit(1);
  }

  const md = readFileSync(input, 'utf8');
  const css = readFileSync(CSS_PATH, 'utf8');

  // Configure marked to match GitHub-ish behavior.
  marked.setOptions({ gfm: true, breaks: false });
  const bodyHtml = marked.parse(md);

  // Extract a document title from the first H1, fallback to file name.
  const h1Match = bodyHtml.match(/<h1[^>]*>(.*?)<\/h1>/s);
  const title = h1Match
    ? h1Match[1].replace(/<[^>]+>/g, '')
    : input.replace(/\.md$/i, '').split('/').pop();

  // Fully self-contained document (mirrors decorateHtml structure).
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>
${css}
</style>
</head>
<body>
${bodyHtml}
</body>
</html>
`;

  const outPath = output || input.replace(/\.md$/i, '') + '.html';
  writeFileSync(outPath, html, 'utf8');
  console.log(outPath);
}

main();
