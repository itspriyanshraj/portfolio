import Breadcrumb from "@/app/Component/Breadcrumb/Breadcrumb";
import Skills from "@/app/Component/Skills/Skills";

export const metadata = {
  title: "Skills",
  description: "Explore Priyansh's technical skills and development tools.",
};

export default function SkillsPage() {
  return (
    <main>
      <Breadcrumb page="Skills" />
      <Skills />
    </main>
  );
}
