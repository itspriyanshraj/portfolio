import Breadcrumb from "@/app/Component/Breadcrumb/Breadcrumb";
import Education from "@/app/Component/Education/Education";

export const metadata = {
  title: "Education",
  description: "Priyansh's academic journey and educational background.",
};

export default function EducationPage() {
  return (
    <main>
      <Breadcrumb page="Education" />
      <Education />
    </main>
  );
}
