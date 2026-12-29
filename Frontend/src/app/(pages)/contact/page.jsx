import Breadcrumb from "@/app/Component/Breadcrumb/Breadcrumb";
import Contact from "@/app/Component/Contact/Contact";

export const metadata = {
  title: "Contact",
  description: "Contact Priyansh for web development and UI/UX work.",
};

export default function ContactPage() {
  return (
    <main>
      <Breadcrumb page="Contact" />
      <Contact />
    </main>
  );
}
