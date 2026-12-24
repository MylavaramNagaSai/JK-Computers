import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WhatsAppDock from "@/components/common/WhatsAppDock";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JK Computers Nellore | A-to-Z IT Solutions & Dell Exclusive (Estd. 2001)",
    template: "%s | JK Computers Nellore",
  },
  description:
    "Nellore's trusted A-to-Z IT powerhouse since 2001. Chip-level laptop & printer repairs, Authorized Dell Exclusive Store with 0% EMI, custom Intel & Ryzen PCs, genuine Canon & Epson inks, TP-Link Omada networking, CCTV, and Corporate IT AMCs across 3 branches.",
  keywords: [
    "JK Computers Nellore",
    "Dell Exclusive Store Nellore",
    "Laptop Repair Nellore",
    "Custom PC Builder Nellore",
    "Corporate IT AMC Nellore",
    "Printer Repair Canon Epson Nellore",
    "Computer Shop Trunk Road Nellore",
  ],
  openGraph: {
    title: "JK Computers Nellore — A-to-Z IT Solutions (Estd. 2001)",
    description:
      "25+ years of chip-level IT service, Dell Exclusive retail with 0% EMI, custom gaming & studio PCs, and Corporate AMCs across 3 Nellore branches.",
    url: "https://www.jkcomputers.in",
    siteName: "JK Computers Nellore",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakarta.className} antialiased bg-white text-slate-950 selection:bg-blue-600 selection:text-white`}
      >
        <Navbar />
        {children}
        <Footer />
        <WhatsAppDock />
      </body>
    </html>
  );
}
