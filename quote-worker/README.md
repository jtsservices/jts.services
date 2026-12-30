# JTS Cloudflare deployment

The static website lives in [`site/`](../site/) and deploys independently to the `jts-services-draft` Cloudflare Pages project. For a local layout preview, run `python3 -m http.server 8000 --directory site` from the repository root.

This directory contains the quote Worker and Wrangler configuration. Run `npx wrangler deploy --config quote-worker/wrangler.jsonc` from the repository root with an authorized Cloudflare account. The Worker uses Cloudflare Email Sending and a rate limiter. The configured destination must be verified. Test form delivery through the deployed draft, since the Worker accepts requests from the JTS site and its Cloudflare Pages draft.
