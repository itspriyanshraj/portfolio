import Breadcrumb from "@/app/Component/Breadcrumb/Breadcrumb";
import Projects from "@/app/Component/Projects/Projects";

export const metadata = {
  title: "Projects",
  description: "Explore Priyansh's portfolio projects and frontend work.",
};

export default function ProjectsPage() {
  return (
    <main>
      <Breadcrumb page="Projects" />
      <Projects />
    </main>
  );
}
