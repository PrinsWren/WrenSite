# wren.be

A tactile, handcrafted noticeboard homepage for **[wren.be](https://wren.be)** — built with plain HTML, CSS, and vanilla JavaScript, hosted on **GitHub Pages**, and driven by a single Markdown file ([`config.md`](./config.md)).

## What's on the board
- **Intro:** Polaroid portrait + welcome note with an optional live status pill and an `EN / NL` language switcher.
- **Blog:** Ruled notebook cards for the English and Dutch blogs, with baseline-aligned text and auto-repeating spiral binder holes.
- **Social media:** Pinned Post-it note alongside an Instagram Polaroid and compact YouTube & TikTok tags.
- **Why / Waarom:** Highlighted Bible page card (Romans 10:14–15 in ESV & HSV).
- **More:** Wax-sealed **Sponsor me** stationery card and Belgian airmail **Contact** postcard, each opening a popup with one-tap copy buttons.

## Editing the site (`config.md`)
All text, links, labels, and images are controlled from **[`config.md`](./config.md)** — you can edit it directly in GitHub's web editor without touching any code:

- **Profile & photo (`## Site & Profile`):** Upload images into [`media/`](./media) (e.g. `media/profile.jpg`), set `photo: profile.jpg`, and toggle `photo_position: left` or `right`.
- **Links (`## Links`):** Update the URLs for both blogs, Instagram, YouTube, and TikTok.
- **Blog cards (`## Blog Cards`):** Shared across EN & NL views; toggle `language_tag_position: left` or `right`.
- **Sponsor & Contact (`## Sponsor Info`, `## Contact Info`):** Edit IBAN, Name, Reference, Email, and postcard stamp (`BE`).
- **Bilingual copy (`## English Text`, `## Nederlands Text`):** Organized in the exact top-to-bottom order of the page.
  - Use `\n`, `<br>`, or an indented next line to force a line break anywhere.
  - Leave optional fields blank (`currently_text`, `verse_text`, `iban`, `reference`) to hide them automatically.

## Files
```text
├── index.html      # Noticeboard markup & modals
├── styles.css      # Studio wall, walnut frame, corkboard & tactile card styles
├── script.js       # Markdown config parser, EN/NL switcher & copy-to-clipboard
├── config.md       # Single source of truth for all site text & links
├── favicon.svg     # Little wren tab icon
├── CNAME           # Custom domain (wren.be)
└── media/          # Local images (e.g. profile.jpg)
```

## Local preview
Browsers restrict `fetch('./config.md')` over `file://`, so run a quick local server when testing locally:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.
