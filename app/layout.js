import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// 👇 SEO FOUNDATION: Add your domain here
export const metadata = {
  metadataBase: new URL('https://www.ssinteriors.com'), // Change to your real domain later
  title: {
    default: "S.S Interiors | Premium Interior Design Studio",
    template: "%s | S.S Interiors" // This adds "| S.S Interiors" to every page title
  },
  description: "S.S Interiors specializes in transforming residential and commercial spaces into modern, functional masterpieces.",
  keywords: ["Interior Design", "Residential Design", "Commercial Interior", "S.S Interiors"],
};

export default function RootLayout({ children }) {
  // 👇 JSON-LD: Tells Google exactly what your business is (Local SEO)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InteriorDesigner",
    "name": "S.S Interiors",
    "image": "https://www.ssinteriors.com/logo.jpg",
    "telephone": "+1-555-123-4567",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Design Street",
      "addressLocality": "New York",
      "addressRegion": "NY",
      "postalCode": "10001",
      "addressCountry": "US"
    }
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-screen flex flex-col bg-[#F8F9FA]">
        {/* Inject the Google Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}