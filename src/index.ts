import { env } from "cloudflare:workers";

export default {
  async fetch(request): Promise<Response> {
    const url = new URL(request.url);

    // A tiny router: different paths, different answers
    if (url.pathname === "/") {
      return new Response(env.APP_NAME + " - " + env.APP_DESCRIPTION, {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    if (url.pathname === "/whoami") {
      // request.cf is filled in by Cloudflare at the edge
      const cf = request.cf ?? {};
      return Response.json({
        yourIp: request.headers.get("cf-connecting-ip"),
        country: cf.country,
        cloudflareDataCentre: cf.colo, // e.g. "NBO" for Nairobi
        asn: cf.asn,
        tlsVersion: cf.tlsVersion,
        httpProtocol: cf.httpProtocol,
      });
    }

    return new Response("Not found", { status: 404 });
  },
} satisfies ExportedHandler;
