# JTS Services website

The site is plain HTML, CSS and JavaScript. Work on the default branch, `cloudflare-site`. Historical site files are on `legacy-site`. GitHub Pages was still configured to publish from `master` with `jts.services` as its custom domain when these notes were written. Check the current settings before changing either branch or the domain.

## Where to make changes

- [`site/`](site/) holds the public website. Edit `site/index.html` for copy and section markup and `site/styles.css` for layout. See the [image notes](site/assets/README.md) for the hero and before-and-after gallery.
- [`site/quote-form.js`](site/quote-form.js) submits the form to the Cloudflare Worker and displays the result on the page. See the [Worker README](quote-worker/README.md) for the endpoint, email delivery and testing.
- Preview the site locally with `python3 -m http.server 8000 --directory site`, then open `http://localhost:8000`. A real form submission can email the owner. Coordinate an end-to-end test before sending one.

## Deploy the website

The [Cloudflare Pages preview](https://jts-services-draft.pages.dev/) uses the `jts-services-draft` Direct Upload project. The [deployment workflow](.github/workflows/deploy-pages.yml) publishes `site/` when a push to `cloudflare-site` changes files there. GitHub Actions needs the repository secrets `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. The token needs Cloudflare Pages Edit permission for the account that owns this project. After setting the secrets, run **Deploy website to Cloudflare Pages** manually from the Actions tab on `cloudflare-site` to verify setup.

The GitHub source branch is `cloudflare-site`. The workflow passes `main` to Wrangler because the existing Pages project uses `main` for its production URL. If you need to upload manually, upload the contents of `site/` with `index.html` at the upload root. Deploy Worker changes separately using the [Worker README](quote-worker/README.md).

After deploying, open the preview on a phone and desktop. Check that the hero and carousel load, the carousel controls work, and the form shows success or a useful error without leaving the page. The owner previously confirmed the form reached the correct inbox with the expected fields.

## Move the live domain

The Pages preview and the live domain are separate until the custom domain cutover. Verify what serves `jts.services` and `www.jts.services` before changing anything. Set up and verify the custom domain in the Cloudflare Pages project, record the current DNS targets for rollback, and coordinate retiring the previous host or GitHub Pages mapping. Check HTTPS, both hostnames, and one agreed test submission after the switch. Keep Zoho’s existing inbound mail records in place. Treat changes to web hosting and business email as separate operations.

This repository is public. Keep credentials, customer submissions and raw photo archives out of Git.
