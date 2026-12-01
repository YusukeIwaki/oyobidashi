import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const urls = ["/", "/setup/", "/agent-notifications/", "/privacy/", "/terms/"].map((path) => new URL(path, site).href);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
