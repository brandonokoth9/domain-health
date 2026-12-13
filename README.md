# Domain Health Checker

A Cloudflare Worker I'm building step by step to check a domain's email and web security (SPF, DMARC, MX, security headers, TLS).

**Live:** https://domain-health.brandonokoth9.workers.dev

## What it does today
- `/` returns the app name and description, read from configuration variables (bindings).
- `/whoami` shows what Cloudflare's edge knows about the visitor: IP, country, ASN, the data centre that answered, TLS version and HTTP protocol.

## Built with
Cloudflare Workers, the `cf` CLI, TypeScript.

## Run it locally
    npm install
    cf dev

## What I learned (week 1)
Workers run in isolates and must return a Response for every request; configuration lives in `cloudflare.config.ts` and is read in code with `import { env } from "cloudflare:workers"`; a brand-new workers.dev subdomain needs a few minutes before its HTTPS certificate is issued.

## Next
DNS-over-HTTPS lookups through 1.1.1.1 to check SPF, DMARC and MX records.
