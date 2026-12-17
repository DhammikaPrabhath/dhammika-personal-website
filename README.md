# Dhammika Prabhath: personal website

A static site: plain HTML, CSS and JavaScript. No build step.

## Files
- `index.html`: all page content, plus the search-engine data in `<head>`
- `styles.css`: design. The colours are listed at the top of the file
- `script.js`: mobile menu and copy-email button
- `assets/`: photos, fonts, icons, social sharing image, CV
- `sitemap.xml`, `robots.txt`: for search engines
- `_headers`, `404.html`: used by Cloudflare Pages

## Publish with Cloudflare Pages
1. Create a GitHub repository and upload the contents of this folder.
2. In Cloudflare, open **Workers & Pages**, create a Pages project and import the repository.
3. Leave the build command blank and set the output directory to `/`.
4. Deploy, then add `dhammikaprabhath.com` under **Custom domains**.
5. Before changing nameservers, check that existing email and DNS records are kept.

If you use a different domain, replace `https://dhammikaprabhath.com/` in `index.html`, `sitemap.xml` and `robots.txt`.

## After it is live
1. Add the site to Google Search Console and submit `https://dhammikaprabhath.com/sitemap.xml`.
2. Do the same in Bing Webmaster Tools.
3. Add the website address to your LinkedIn, Google Scholar, ResearchGate and university profiles. These links help Google connect your name to the site.

## Add a new paper
In `index.html`, find `<ul class="papers">`, copy one `<li>...</li>` block and change the link, journal, title, authors and summary. Use the DOI link, for example `https://doi.org/10.3390/en18195226`. Then update the article count under Career achievements, add the paper to the `application/ld+json` block and change the date in `sitemap.xml`.
