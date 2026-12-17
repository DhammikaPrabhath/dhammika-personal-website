# Dhammika Prabhath — personal website starter

This is a responsive, static HTML/CSS/JavaScript academic portfolio starter.

## Files
- `index.html` — website content and structure
- `styles.css` — layout and visual design
- `script.js` — mobile navigation and current year
- `assets/` — place your profile photo and CV here

## Before publishing
1. Replace the profile-photo placeholder in `index.html` with your own image.
2. Replace `YOUR_EMAIL@example.com` and the LinkedIn / Google Scholar links with your real links.
3. Verify every education, employment and publication detail. Publication titles and DOI links are intentionally not invented.
4. Add a CV PDF to `assets/` and add a download link if desired.

## Preview locally
Open `index.html` in a browser. No build tools are required.

## Deploy with Cloudflare Pages (Git integration)
1. Create a GitHub repository and upload the contents of this folder.
2. In Cloudflare, open **Workers & Pages** and create a Pages project.
3. Choose **Import an existing Git repository** and select the repository.
4. For plain static HTML, leave the build command blank (or use `exit 0` if the dashboard requires one). Set the build output directory to `/`.
5. Deploy. Cloudflare will provide a `*.pages.dev` preview URL.
6. In the Pages project, open **Custom domains** → **Set up a custom domain** and add `dhammikaprabhath.com`.
7. For the apex domain, add the domain as a Cloudflare zone and follow the nameserver instructions. Do not change nameservers until you have checked that existing email and other DNS records are preserved.
8. Add `www.dhammikaprabhath.com` as a second custom domain if you want both hostnames to work.

Official docs:
https://developers.cloudflare.com/pages/
https://developers.cloudflare.com/pages/configuration/custom-domains/
