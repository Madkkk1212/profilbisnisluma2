import type { Metadata } from "next";
import "@/app/globals.css";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";

export const metadata: Metadata = {
  title: "Luma | Strategic Business, Brand, and Operations Partner",
  description:
    "Luma adalah company profile modern untuk bisnis yang ingin menata strategi, operasional, brand, dan struktur organisasi dengan lebih profesional.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
