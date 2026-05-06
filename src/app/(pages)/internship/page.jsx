import Breadcrumb from "@/app/Component/Breadcrumb/Breadcrumb";
import Internship from "@/app/Component/Internship/Internship";

export const metadata = {
  title: "Internship",
  description: "View Priyansh's internship experience and certificates.",
};

export default function InternshipPage() {
  return (
    <main>
      <Breadcrumb page="Internship" />
      <Internship />
    </main>
  );
}
