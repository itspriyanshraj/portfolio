import Breadcrumb from "@/app/Component/Breadcrumb/Breadcrumb";
import FAQ from "@/app/Component/FAQ/FAQ";

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Priyansh's portfolio, skills, and web development work.",
};

export default function FAQPage() {
  return (
    <main>
      <Breadcrumb page="FAQ" />
      <FAQ />
    </main>
  );
}
