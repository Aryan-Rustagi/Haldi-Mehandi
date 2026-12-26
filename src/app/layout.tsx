import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Inter } from "next/font/google";
import { EVENT_CONFIG } from "@/constants/event";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  preload: true,
  variable: "--font-cormorant",
});

const calligraphy = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-calligraphy",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  preload: true,
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: `${EVENT_CONFIG.bride.fullName} · ${EVENT_CONFIG.occasion}`,
  description: `You are warmly invited to celebrate the ${EVENT_CONFIG.occasion} of ${EVENT_CONFIG.bride.fullName} on ${EVENT_CONFIG.date.display}.`,
  appleWebApp: {
    capable: true,
    title: EVENT_CONFIG.bride.fullName,
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: `${EVENT_CONFIG.bride.fullName} · ${EVENT_CONFIG.occasion}`,
    description: `Celebrate Haldi, Mehendi & Dinner on ${EVENT_CONFIG.date.display}.`,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFDF6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${calligraphy.variable}`}
    >
      <body className="bg-ivory font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}


