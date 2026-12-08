import type { Metadata, Viewport } from "next";
import { Gelasio, Inter, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const gelasio = Gelasio({
  variable: "--font-gelasio",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const description =
  "Vivoki assesses your teams, lets them practice real work in job simulations, closes gaps with an AI tutor, and verifies readiness with AI interviews, on one connected platform.";

/** Absolute base for the OG image URL: the Vercel production domain when deployed, localhost otherwise. */
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Vivoki — From AI readiness to real capability",
  description,
  applicationName: "Vivoki",
  authors: [{ name: "Tejas More" }],
  robots: { index: false, follow: false },
  openGraph: {
    title: "Vivoki — From AI readiness to real capability",
    description,
    siteName: "Vivoki",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vivoki — From AI readiness to real capability",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#110045",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${gelasio.variable} ${inter.variable} ${sora.variable}`}>
      <body className="min-h-full bg-white font-sans text-navy antialiased">
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
