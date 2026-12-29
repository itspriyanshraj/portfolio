import type { Metadata } from "next";
import "./globals.css";
import Header from "./Component/Header/Header";
import Footer from "./Component/Footer/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Priyansh Portfolio",
    template: "%s | Priyansh Portfolio",
  },
  description:
    "Priyansh's personal portfolio showcasing web development, UI/UX design, internships, skills, education, and contact details.",
  keywords: [
    "Priyansh",
    "portfolio",
    "web developer",
    "Next.js",
    "frontend developer",
    "UI UX designer",
  ],
  authors: [{ name: "Priyansh" }],
  creator: "Priyansh",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Priyansh Portfolio",
    description:
      "Modern portfolio for Priyansh, a developer and UI/UX designer.",
    type: "website",
    images: ["/icon-512.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
