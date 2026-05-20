# Unity Christian School — production site

Static HTML version of the marketing site, ready to deploy to GitHub Pages (or any static host) and pointed at **unitychristian.school**.

## Files

```
site/
├─ index.html        Home
├─ about.html        About / our story
├─ academics.html    Academics — subjects, day rhythm
├─ admissions.html   Admissions — how it works, tuition note
├─ giving.html       Giving — three ways to give
├─ contact.html      Contact — address, phone, email, hours, map
├─ 404.html          Friendly fallback for missing URLs
├─ styles.css        Combined: fonts + design tokens + kit styles
├─ site.css          Static-site additions (mobile menu, new components)
├─ main.js           Sticky-header + mobile menu (no framework)
├─ assets/           Logos and any future photography
├─ CNAME             Domain for GitHub Pages
├─ robots.txt
└─ sitemap.xml
```

No build step. No React. No npm. Open `index.html` in any browser and the whole site works.

## Things you still need to fill in (search the files for `TODO:`)

1. **Phone number** — `(603) 000-0000` in `footer`, `contact.html`, and the `tel:` link in `admissions.html`/`contact.html`.
2. **Email** — `hello@unitychristian.school` is a sensible default but you'll need to actually create the mailbox at your email host.
3. **Tuition figure**, if/when you're ready to publish a number on `admissions.html`.
4. **Real photography** — every photo placeholder is a parchment card with a caption describing the kind of photo it expects. Drop JPGs into `site/assets/` and replace the relevant `<div class="ucs-photo-stamp">…</div>` block with `<img src="assets/your-photo.jpg" alt="…" style="width:100%;height:100%;object-fit:cover">`.
5. **Embedded map**, when you're ready. Right now `contact.html` shows a stylized placeholder and a Google Maps link. To embed a live map, replace the `<div class="ucs-map">…</div>` block with an `<iframe>` from Google Maps.

## Deploying to GitHub Pages + Namecheap (the quick path)

1. **Make a GitHub account** if you don't have one, then create a new public repo. Call it whatever — `unity-christian-school` is fine.
2. **Upload everything in this `site/` folder** to the root of the repo. (Drag-and-drop on github.com works if you don't use git on the command line.)
3. **Repo Settings → Pages**:
   - **Source**: Deploy from a branch.
   - **Branch**: `main`, folder `/ (root)`.
   - Save. GitHub gives you a URL like `https://<your-username>.github.io/unity-christian-school/`.
4. **In Namecheap** (Domain List → your domain → **Manage** → **Advanced DNS**), remove any existing parking records and add:
   - **A Record**, host `@`, value `185.199.108.153`
   - **A Record**, host `@`, value `185.199.109.153`
   - **A Record**, host `@`, value `185.199.110.153`
   - **A Record**, host `@`, value `185.199.111.153`
   - **CNAME Record**, host `www`, value `<your-username>.github.io.` *(trailing dot)*
5. Back in GitHub **Pages**, enter `unitychristian.school` in the **Custom domain** field. GitHub will verify and (after 10–60 minutes for DNS to propagate) issue an HTTPS certificate via Let's Encrypt. Once that's done, **check the "Enforce HTTPS" box**.

That's it. Push a change to the repo and the live site updates within a minute.

## Updating content later

Each page is a plain HTML file. To change a headline, open the file in any text editor, find the text, and edit it.

- All shared elements (header navigation, footer, the "plan a visit" CTA) appear in **every** page file. If you change one, change it in all six. This is the tradeoff for not using a build step.
- Page content lives between `<main>` and `</main>`.
- Everything between `<!-- TODO: ... -->` markers is a known placeholder.

## Where this came from

These pages were assembled from the Unity Christian School design system in this project — `colors_and_type.css` (tokens), `assets/` (logos), and `ui_kits/website/` (the React preview that demonstrated each component). The CSS in `styles.css` is a concatenation of those token + component files. If we change the design system later, this folder can be regenerated against the new system.
