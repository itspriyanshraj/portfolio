import Breadcrumb from "@/app/Component/Breadcrumb/Breadcrumb";
import Sitemap from "@/app/Component/Sitemap/Sitemap";

export const metadata = {
  title: "Sitemap",
  description: "Explore all portfolio pages and quickly navigate through Priyansh's website.",
};

export default function SitemapPage() {
  return (
    <main>
      <Breadcrumb page="Sitemap" />
      <Sitemap />
    </main>
  );
}
