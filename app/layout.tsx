import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  // TODO: replace with the production domain before launch
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "OMEN — See it before it happens.",
  description:
    "On-chain narrative & sentiment intelligence. OMEN reads the market before the crowd does. Early access coming soon.",
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/logo.png" }],
  },
  verification: {
    other: {
      "virtual-protocol-site-verification": "3dacaa8a4f7e84019cace57e4955e0b7",
    },
  },
  openGraph: {
    title: "OMEN — See it before it happens.",
    description:
      "On-chain narrative & sentiment intelligence. OMEN reads the market before the crowd does.",
    images: ["/banner.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@omenterminal",
    title: "OMEN — See it before it happens.",
    description:
      "On-chain narrative & sentiment intelligence. OMEN reads the market before the crowd does.",
    images: ["/banner.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
