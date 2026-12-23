import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: "../../public/fonts/manrope-latin.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-manrope",
  display: "swap",
});

const inter = localFont({
  src: "../../public/fonts/inter-latin.woff2",
  weight: "300 600",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Eternal Realty — Prayag Elysium | Bhavnagar",
    template: "%s | Eternal Realty",
  },
  description:
    "Eternal Realty India Private Limited presents Prayag Elysium in Bhavnagar, Gujarat — 1, 2 & 3 BHK residential apartments and commercial shops beside ISKCON Temple, Bhavnagar–Sidsar Road, near Leela Circle.",
  keywords: [
    "Eternal Realty Bhavnagar",
    "Prayag Elysium Bhavnagar",
    "Flats in Bhavnagar",
    "1 BHK flats in Bhavnagar",
    "2 BHK flats in Bhavnagar",
    "3 BHK flats in Bhavnagar",
    "Commercial shops in Bhavnagar",
  ],
  openGraph: {
    title: "Eternal Realty — Prayag Elysium",
    description:
      "1, 2 & 3 BHK residential apartments and commercial shops at Prayag Elysium, Bhavnagar, Gujarat.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F4F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${inter.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans bg-[#F5F4F0] text-[#191919] antialiased"
      >
        {children}
      </body>
    </html>
  );
}
