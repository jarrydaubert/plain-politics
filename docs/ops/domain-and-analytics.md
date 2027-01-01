# Domain and analytics

Vercel hosts `plainpolitics.co.uk`. Cloudflare handles DNS and Email Routing for `info@plainpolitics.co.uk`. Check the apex site, the `www` redirect and contact delivery after relevant changes. Use [vercel.json](../../vercel.json) for deployment settings and [.env.example](../../.env.example) for variable names. Keep provider credentials private.

The root layout includes Vercel Web Analytics and consent-gated Google Analytics. `NEXT_PUBLIC_ENABLE_ANALYTICS=false` disables both. Use `NEXT_PUBLIC_GA_ID` for the public GA4 measurement ID.

## Verify

1. With a fresh browser profile, choose Essential only. Check that GA4 stays unloaded.
2. Allow analytics and verify a page view. Withdraw consent in Analytics settings and check subsequent requests and cookies.
3. Verify Vercel traffic independently in the dashboard and network panel. A rendered component alone cannot establish delivery.
4. Check the [privacy rules](../methodology/privacy-baseline.md) against actual requests. Keep raw captures private.
