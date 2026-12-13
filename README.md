# 0xNIGHTHAWK // Repo IDE + Vellum Astro Blog

Personal tech, security, hacking, reverse-engineering, malware, and systems blog built with **Astro + MDX**, combining:
- **ContentArchitecture.dev Dark Repo IDE**: Obsidian `#0B0B0D` + matte charcoal `#18181C` split, floating knurled dot-matrix capsule navbar, ASCII dissolve transition, live file-tree explorer, clickable code minimap, `Ctrl+K` search, and `Ctrl+J` interactive shell.
- **Scrolltide `#c-vellum` Folder Sleeves**: 3 interactive frosted-glass folder sleeves with 3D pointer tilt and click-to-fan dossier cards right above the IDE.
- **Built-in Pages & Feeds**: `/about/`, `/rss.xml`, `/llms.txt`, and `/search-index.json`.

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

To build the production static site into `dist/`:

```bash
npm run build
npm run preview
```

---

## Adding a New Post

Copy `src/content/posts/_template.md` into a new `.md` or `.mdx` file inside `src/content/posts/` and remove `draft: true` when ready to publish:

```markdown
---
title: "Your Technical Post Title"
description: "Short one-line summary."
date: 2026-12-14
folder: "REV-ENG"        # REV-ENG | HACKING | MALWARE | HARDWARE | TOOLS | SYSTEMS
series: "re-malware"     # re-malware | hacking-hw | tools-sys
arch: "x86_64"
code: "DOC-001"
readTime: "10 min"
tags: ["ELF", "Ghidra"]
snippet: |
  mov rax, 0x1337
  ret
---

## 0x0000 // Overview

Write your Markdown or MDX content here!
```

---

## Customizing Your Brand

Edit `src/data/site.ts`, `src/pages/about.astro`, and `astro.config.mjs` to update your handle (`0xNIGHTHAWK`), domain (`https://nighthawk.dev`), PGP fingerprint, status banner, and Vellum folder titles.
