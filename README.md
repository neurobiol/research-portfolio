# Research Portfolio

A self-contained, responsive scientific portfolio for Yashine Hazmatally Goolam Hossen. Vue 3.5.13 (local production global build), TypeScript 5.8.3, CSS, SVG and pre-rendered Markdown. No backend, CDN, API keys or external font requests. The published source contains only public portfolio content, not the private job application documents.

## Open locally

Extract the ZIP and open `index.html` directly in a modern browser. The complete app and all bundled research documents work without an internet connection. External publication links require internet access.

## Publish to GitHub Pages

1. Create a new **public** repository named `research-portfolio` on your GitHub account (or another name you choose).
2. Upload the **contents** of this folder, including `index.html`, `assets`, `vendor`, `documents`, `src`, `tools`, `.nojekyll` and the Markdown source, to the root of its `main` branch. Do not place the entire folder inside another folder.
3. Open the repository's Settings → Pages. Under Build and deployment choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. GitHub will show the actual published URL. Typically `https://YOUR-USERNAME.github.io/research-portfolio/`. Verify that it opens without login before adding it to your CV or application website field.

The included JavaScript is already compiled. No GitHub Actions or npm installation is needed for hosting. Keep the existing GitHub profile and research repositories; link them to the new public website.

## Maintain content

Edit `research-portfolio.md` (canonical source); add Markdown companion documents to `documents/`. Install Python requirements (`python -m pip install -r requirements.txt`) and run `python tools/generate_content.py`. This regenerates the searchable data and standalone HTML documents. If changing interaction logic, edit `src/app.ts`, run `npm install` then `npm run build`, and commit the generated `assets/app.js`. For design changes edit `assets/style.css` and for layout edit `index.html`. Update chart datasets in `src/app.ts` and summary metrics in `index.html` if the research record changes. Use only verified results and keep limitations visible.

## Content notes

- Source: the latest supplied expanded portfolio, with the subsequent merged Scale AI / Terminal-Bench entry, submitted PRE manuscript and AI framing, four awards, and Oliver Solutions experience.
- Oliver Solutions dates and duties were supplied by the author. Industry context is from the Ontario regulator and Oliver's Learning. No time savings or proprietary data are claimed or disclosed.
- BrainEnergy overview, FAQ, references, and extended prepared talk text are included. The talk text is not a transcript. Synthetic results are explicitly distinguished from biological measurements.
- The referenced `bioinformatics.md` file was not supplied, so the rendered site shows the resource name without a broken link. Add the original file to `documents/` and regenerate to activate it. Do not publish unpublished or confidential content without permission. Confirm the completeness of all content before public deployment.
- The conceptual diagram is a navigation device, not an empirical network. Chart numbers come from the supplied research records, not independently repeated experiments.
- Vue is MIT licensed; see `vendor/VUE-LICENSE.txt`.
