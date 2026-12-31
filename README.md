# Domain Health Checker

A Cloudflare Worker that checks a domain's email protection and website security headers, using only public information.

**Live:** https://domain-health.brandonokoth9.workers.dev

## What it checks

- **Email:** SPF, DMARC and MX records, read over DNS over HTTPS (Cloudflare's 1.1.1.1 resolver)
- **Website:** six security headers on the homepage (HSTS, CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy)
- **Speed:** results are cached for one hour in Workers KV. Add `&fresh=1` to skip the cache.

## Endpoints

| Path | What it does |
|---|---|
| `/` | A simple web page: type a domain, read the result |
| `/check?domain=example.com` | The same check as JSON |
| `/whoami` | Shows how Cloudflare sees the request: country, data centre, ASN, TLS and HTTP version |
| `/explain?domain=example.com` | A plain-English summary of the same check, written by Workers AI through AI Gateway (cached for one hour, limited to 30 requests an hour) |

## Run it yourself

```
cf auth login
cf kv namespaces create --title domain-health-cache
```

Put the new namespace `id` in `cloudflare.config.ts` (the `CACHE` binding), then:

```
cf dev      # run locally
cf deploy   # publish to your Cloudflare account
```

## How the AI part works
My code collects the facts (DNS records and headers). The model only turns those facts into three short parts: Verdict, Main issues and Next step. The call goes through Cloudflare AI Gateway, which logs each request, caches identical ones and rate-limits visitors. Prompt experiments and what I learned are in [PROMPT-LOG.md](PROMPT-LOG.md).


## Known limits

- It checks that a header exists, not that it is strong. A CSP with `unsafe-inline` still counts as present.
- It does not yet count SPF DNS lookups (the limit is 10).
- A domain that does not exist is reported as "no records" instead of "does not exist".
- The summary wording can vary between runs, and the model can occasionally add advice that is not in the facts. Treat it as an explanation, not as the source of truth.

## Use it responsibly

It only reads public DNS records and one homepage response. Test your own domains and well-known sites, and do not probe systems you have no permission to test.

## Built with

Cloudflare Workers, Workers KV, Workers AI, AI Gateway, static assets, and the `cf` CLI.