---
name: markdown-to-pdf
description: Convert a Markdown document into a clean, professionally typeset PDF. Use this skill whenever the user asks to render, export, or convert a Markdown (.md) file to PDF, or wants nicely formatted PDF output from Markdown content. Produces print-quality output with GitHub Flavored Markdown typography and a cross-platform system font stack, rendered through a headless Chromium print engine for robust layout and compatibility.
agent_created: true
---

# Markdown to PDF

## Overview

Convert a Markdown file into a polished, print-ready PDF. The pipeline mirrors the
well-regarded `resumd` project's approach to typography and compatibility: render
Markdown to HTML, wrap it in a fully self-contained document with the stylesheet
inlined, then print it through a headless Chromium browser engine.

## When to Use

- The user provides a `.md` file and asks to "export to PDF", "convert to PDF", or "render as PDF".
- The user wants a nicely formatted, print-quality PDF from Markdown content.
- The user mentions markdown-to-pdf, resumd, or markdown-based document generation.

Do NOT use this skill for editing Word/PPT/Excel files, or for PDF reading/parsing —
those have dedicated skills.

## How It Works

The pipeline is deterministic and self-contained:

1. **`scripts/md-to-html.js`** — parses Markdown (via `marked`, GFM enabled) and wraps
   the rendered body in a complete HTML document whose `<head>` inlines the full print
   stylesheet from `assets/print.css`. This isolation is the key trick copied from
   `resumd`'s `decorateHtml`: the output HTML is immune to any surrounding page styles,
   so rendering is always predictable.
2. **`scripts/html-to-pdf.js`** — prints the HTML to PDF using headless Chromium
   (`--headless --print-to-pdf`). This is the same browser print engine `resumd`
   drives via `print-js`, which is what gives it robust layout and cross-platform
   font compatibility.
3. **`scripts/markdown-to-pdf.js`** — chains both steps in one command.

The typography in `assets/print.css` reproduces `resumd`'s default (TUI) theme: a
compact, single-column layout with a neutral sans-serif stack
(`"Open Sans", "Helvetica Neue", Helvetica, Arial`), small list indentation, single
thin heading rules, and natural page flow (no forced page breaks — content fills
each page to the bottom before wrapping). The one deliberate deviation from TUI is
that the H1 underline is a single thin line instead of TUI's `3px double` rule, so
the name/title does not render as two stacked lines.

## Quick Start

From the skill directory, run the one-shot pipeline:

```bash
node scripts/markdown-to-pdf.js /path/to/input.md [output.pdf]
```

If `output.pdf` is omitted, the PDF is written next to the input as `<input>.pdf`.
An intermediate `<input>.html` is also produced (kept so the user can inspect or
re-print it).

### First-time setup

The Markdown parser (`marked`) must be installed once, inside the skill directory:

```bash
cd <skill-dir> && npm install marked
```

The PDF step requires a Chromium-based browser. It auto-detects Google Chrome,
Chromium, or Edge on macOS and Linux. Override with `CHROME_BIN` if needed.

## Step-by-Step Workflow

1. Locate the input Markdown file. If the user pastes Markdown content directly
   (rather than a file path), first write it to a temporary `.md` file.
2. Run the one-shot pipeline (`scripts/markdown-to-pdf.js`).
3. If the user wants the intermediate HTML, point them to the generated `.html`
   (it is fully self-contained and can be opened in any browser).
4. Present the resulting `.pdf` to the user via `present_files`.

## Customizing the Output

- **Page size / margins**: edit the `@page` block in `assets/print.css`
  (default A4, 20mm top/bottom, 18mm sides).
- **Font / colors / spacing**: edit the corresponding rules in `assets/print.css`.
  All styling lives in this single file, so changes propagate to every render.
- **Language of the `<html lang>` and `<title>`**: derived automatically from the
  first H1 heading, falling back to the file name.

## Resources

- `scripts/md-to-html.js` — Markdown → self-contained HTML (inlines `print.css`).
- `scripts/html-to-pdf.js` — HTML → PDF via headless Chromium.
- `scripts/markdown-to-pdf.js` — one-shot pipeline entry point.
- `assets/print.css` — the print typography/stylesheet (the layout engine's source of truth).
