# JTS quote form Worker

The website sends quote requests from [`site/quote-form.js`](../site/quote-form.js) to `POST https://jts-quote.dmitche.workers.dev/quote`. The Worker validates the request and emails it using Cloudflare’s `QUOTE_EMAIL` binding. The form displays the result in place.

## Fields and email delivery

- First name, last name, email and “How can we help you?” are required. Phone is optional.
- The email includes the submitted fields and the submission time in Central time. Replying to the message uses the customer’s email address.
- The configured recipient is `services.jts@gmail.com`. The sender is `quotes@forms.jts.services`. If either address changes, check the email binding and verify the new recipient or sending domain with Cloudflare as applicable.
- The Worker does not store submissions in a database or send a customer autoresponder. The owner’s inbox is the record of delivered requests.

## Deploy and verify

`wrangler.toml` tracks the Worker settings. Review the deployed Worker and its bindings in Cloudflare before changing them. Run `npx wrangler deploy` from `quote-worker/` using the account that owns `jts-quote`. This deploys independently of the static Pages site.

The `QUOTE_RATE_LIMIT` binding limits requests to five per minute per IP. Keep the frontend endpoint, the Worker’s allowed origins, server-side validation and the Cloudflare bindings aligned, especially when replacing a preview origin or adding a custom domain.

Test from the deployed website with a clearly labeled submission agreed with the owner. Check the in-page confirmation, receipt, optional phone behavior, timestamp and Reply-To. If delivery fails, check the browser’s request status, then the Worker logs and the email binding and recipient verification. Keep customer data and credentials out of Git and logs.
