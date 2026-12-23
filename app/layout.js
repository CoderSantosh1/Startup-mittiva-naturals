import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Floating from "@/components/Floating";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata = {
  title: { default: "Mittiva — Rooted in good soil", template: "%s | Mittiva" },
  description: "Naturally grown produce, soil care and farm services from Mittiva.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">
        <noscript><style>{`.reveal{opacity:1;transform:none}`}</style></noscript>
        <Header />
        <main>{children}</main>
        <Footer />
        <Floating />
      </body>
    </html>
  );
}
