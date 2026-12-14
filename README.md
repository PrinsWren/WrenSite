# wren.be — Noticeboard Homepage

A lightweight, static noticeboard landing page for **wren.be**, powered by a single human-friendly **`config.md`** file and ready for **GitHub Pages** with zero build tools or dependencies.

## Editing Your Site (`config.md`)
You don't need to touch any HTML, CSS, or JavaScript to update text, links, labels, or your profile photo—just edit **[`config.md`](./config.md)** (even directly in GitHub's web editor):

- **Profile & photo (`## Site & Profile`):** Upload images into the [`media/`](./media) folder (e.g. `media/profile.jpg`), set `photo: profile.jpg`, and choose `photo_position: left` or `right`.
- **Links (`## Links`):** Update your English blog, Dutch blog, YouTube, Instagram, and TikTok URLs.
- **Sponsor & Contact (`## Sponsor Info`, `## Contact Info`):** Update your IBAN, organization/reference, giving page URL, and email—or switch `direct_link: true` to open a URL directly instead of the info card.
- **All labels & card copy (`## English Text`, `## Nederlands Text`):** Edit any category label (`category_blog`, `category_social`, `category_more`), card title, description, stamp, or button text in both languages.

> Tip: Leave optional fields blank (such as `currently_text`, `iban`, or `giving_url`) to hide them automatically.

## Publishing to GitHub Pages
1. Push this folder to a GitHub repository on the `main` branch.
2. Go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)`
3. When you're ready to connect your custom domain (`wren.be`), enter `wren.be` under **Settings → Pages → Custom domain**, point your DNS records to GitHub Pages, and enable **Enforce HTTPS**.

## Local Preview
Because browsers restrict `fetch('./config.md')` over `file://`, run a quick local server when testing changes to `config.md` locally:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.
