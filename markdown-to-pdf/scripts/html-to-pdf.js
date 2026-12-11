#!/usr/bin/env node
/**
 * html-to-pdf.js
 *
 * Print an HTML file to PDF using headless Chrome. This reproduces the exact
 * rendering engine resumd relies on (the browser's print pipeline), which is
 * what gives it robust layout and cross-platform font compatibility.
 *
 * Usage:
 *   node html-to-pdf.js <input.html> [output.pdf]
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];

function findChrome() {
  for (const p of CHROME_CANDIDATES) {
    if (existsSync(p)) return p;
  }
  // Fall back to whatever is on PATH.
  return 'google-chrome';
}

function main() {
  const [input, output] = process.argv.slice(2);
  if (!input) {
    console.error('Usage: node html-to-pdf.js <input.html> [output.pdf]');
    process.exit(1);
  }

  const chrome = findChrome();
  const inputPath = resolve(input);
  const outPath = resolve(output || input.replace(/\.html?$/i, '') + '.pdf');

  const args = [
    '--headless',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--no-pdf-header-footer',
    '--print-to-pdf=' + outPath,
    '--no-margins',
    'file://' + inputPath,
  ];

  try {
    execFileSync(chrome, args, { stdio: 'inherit' });
    console.log(outPath);
  } catch (err) {
    console.error(
      'Failed to launch Chrome. Set CHROME_BIN to the path of a Chromium-based browser.',
    );
    process.exit(1);
  }
}

main();
