#!/usr/bin/env node
/**
 * markdown-to-pdf.js
 *
 * One-shot pipeline: Markdown -> styled HTML -> PDF.
 * Chains md-to-html.js and html-to-pdf.js.
 *
 * Usage:
 *   node markdown-to-pdf.js <input.md> [output.pdf]
 *
 * Environment:
 *   CHROME_BIN — optional override for the Chromium executable path.
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const nodeBin = process.execPath;
const MD_TO_HTML = resolve(__dirname, 'md-to-html.js');
const HTML_TO_PDF = resolve(__dirname, 'html-to-pdf.js');

function main() {
  const [input, output] = process.argv.slice(2);
  if (!input) {
    console.error('Usage: node markdown-to-pdf.js <input.md> [output.pdf]');
    process.exit(1);
  }
  if (!existsSync(input)) {
    console.error('Input file not found: ' + input);
    process.exit(1);
  }

  const htmlPath = input.replace(/\.md$/i, '') + '.html';
  const pdfPath = output || input.replace(/\.md$/i, '') + '.pdf';

  // Step 1: markdown -> HTML
  execFileSync(nodeBin, [MD_TO_HTML, input, htmlPath], { stdio: 'inherit' });

  // Step 2: HTML -> PDF
  execFileSync(nodeBin, [HTML_TO_PDF, htmlPath, pdfPath], { stdio: 'inherit' });

  console.log('PDF written to: ' + pdfPath);
}

main();
