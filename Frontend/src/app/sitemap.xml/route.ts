const routes = [
  { path: "", changeFrequency: "weekly", priority: "1.0" },
  { path: "/about", changeFrequency: "monthly", priority: "0.8" },
  { path: "/internship", changeFrequency: "monthly", priority: "0.8" },
  { path: "/skills", changeFrequency: "monthly", priority: "0.8" },
  { path: "/education", changeFrequency: "monthly", priority: "0.8" },
  { path: "/projects", changeFrequency: "monthly", priority: "0.8" },
  { path: "/faq", changeFrequency: "monthly", priority: "0.8" },
  { path: "/contact", changeFrequency: "monthly", priority: "0.8" },
  { path: "/sitemap.html", changeFrequency: "monthly", priority: "0.8" },
];

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const lastModified = new Date().toISOString();

  const urls = routes
    .map((route) => {
      const loc = escapeXml(siteUrl + route.path);

      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>${route.changeFrequency}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap-style.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
