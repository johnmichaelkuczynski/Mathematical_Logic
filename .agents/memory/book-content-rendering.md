---
name: Book content rendering & format
description: How book-content-*.ts section content is rendered, and the required plain-text format for all books.
---

# Book content rendering

Section `content` strings in `shared/book-content*.ts` are rendered via `processContentForMathMode` (in `document-content.tsx`), which **HTML-escapes `<` and `>`**. Any raw HTML tags embedded in the content (e.g. `<p>`, `<h4>`) therefore display **literally as text** to the user — they are NOT interpreted as HTML.

**Rule:** All book content must be plain text, not HTML. The expected section-1 format (matching all 4 books) is:
- `Topics covered:` followed by `- Main Topic` and ` * Subtopic` lines (note the leading space before `*`).
- then `Table of Contents` with `Course N`, `Lecture N:`, `Homework Assignment N:`, `Answer Key:` lines.

**Why:** Books 1/2/3 are clean plain text; Book 4 had ~110 stray `<p>`/`<h4>`/`<h3>` tags that rendered as visible literal tags. Fixed by stripping those tags.
**How to apply:** When editing/adding book content, never embed HTML tags. Check with a tag grep before considering content done.
