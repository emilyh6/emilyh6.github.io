# Emily Hsu's portfolio
## Pre-Launch Checklist
```
npm run build
npm run check:content
npm run test:e2e
npm run lhci
```
### Content

[ ] No TODO anywhere, then delete continue-on-error from the content step
[ ] Track role titles and headlines final, and consistent with each resume's header
[ ] Each project: real role, period, status, cover with alt text
[ ] About copy written
[ ] Nothing from work beyond public-facing screenshots

### Privacy and security

[ ] Two-factor on GitHub and on the contact mailbox
[ ] Only embed origins you chose appear in iframes

### Live site

[ ] Settings → Pages shows HTTPS enforced
[ ] Every URL type loads: /, each track, a project, About, Resume
[ ] A nonsense URL shows your 404 page
[ ] Canonical and og:url match the final URL form; sitemap-index.xml and robots.txt load
[ ] The Paw embed runs on the deployed origin: input, audio, fullscreen
[ ] The Dance League chart state you intend to show actually works there

### Manual accessibility

[ ] Keyboard-only pass of every page: focus visible, skip link works, one tab stop per card
[ ] Overlay text legible over each real cover, measured, in both color schemes
[ ] 200% zoom and a 320px viewport: no sideways scrolling or clipped text
[ ] Reduced-motion emulation: no animation
[ ] Screen reader spot check on one track page and one project page

### Cross-device

[ ] Real phone: touch fallback layout, embeds, tap targets
[ ] At least two browser engines (Chromium plus Firefox or Safari)

### Previews and resumes

[ ] Paste each track URL and one project URL into a draft message and check the preview
[ ] Every link in each resume PDF opens the right page, and the URL is also visible as text
[ ] Each resume links to its own track page

### After launch

[ ] Optional scheduled workflow to check external links (itch.io and so on), since CI doesn't
[ ] Re-scrape previews if you change a share image
[ ] Revisit the Lighthouse thresholds after a few real runs