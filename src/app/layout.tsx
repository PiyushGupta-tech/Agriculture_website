import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import TrustTicker from "@/components/TrustTicker";
import FloatingHelp from "@/components/FloatingHelp";
import { BRAND_NAME, BRAND_TAGLINE } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: `${BRAND_NAME} | Buy Agricultural Products Online`,
  description: `${BRAND_NAME} ${BRAND_TAGLINE} — seeds, crop protection, nutrition & farm equipment.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <StoreProvider>
          <Header />
          <TrustTicker />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <MobileNav />
          <FloatingHelp />
        </StoreProvider>
      </body>
    </html>
  );
}
