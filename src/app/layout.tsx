import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "De Sleutelspecialist 24 - Lokale Slotenmaker",
  description: "Buitengesloten? De Sleutelspecialist 24 is binnen 30 minuten ter plaatse. Vaste prijzen, geen callcenter. Direct een betrouwbare slotenmaker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="antialiased min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
