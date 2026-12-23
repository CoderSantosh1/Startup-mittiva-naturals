import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import data from "@/data/data.json";
import Floating from "@/components/common/Floating/Floating";
import Footer from "@/components/common/Footer/Footer";
import Header from "@/components/common/Header/Header";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

const metadataData = data.common.Metadata;
const headerData = data.common.Header.variants.OrganicFarmHeader1;
const footerData = data.common.Footer.variants.OrganicFarmFooter1;

export const metadata: Metadata = {
  title: { default: metadataData.title, template: metadataData.titleTemplate },
  description: metadataData.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={metadataData.language} data-scroll-behavior="smooth" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">
        <noscript><style>{`.reveal{opacity:1;transform:none}`}</style></noscript>
        <Header data={headerData} />
        <main>{children}</main>
        <Footer data={footerData} header={headerData} />
        <Floating phone={headerData.contactPhone} />
      </body>
    </html>
  );
}
