import Breadcrumb from "@/app/Component/Breadcrumb/Breadcrumb";
import About from "@/app/Component/About/About";

export const metadata = {
  title: "About",
  description: "Learn about Priyansh, his developer journey, tools, and education.",
};

export default function AboutPage() {
  return (
    <main>
      <Breadcrumb page="About" />
      <About />
    </main>
  );
}
