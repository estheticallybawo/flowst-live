import type { Metadata, Viewport } from "next";
import { Unbounded, Albert_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
const unbounded = Unbounded({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-unbounded", display: "swap" });
const albertSans = Albert_Sans({ subsets: ["latin"], weight: ["400","500","600"], variable: "--font-albert", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Flowst | Learning experiences that adapt", template: "%s" },
  description: "Flowst is the intelligence layer by Pebbles, creating personalized, immersive, adaptive experiences across school, home, and artistic expression.",
  applicationName: "Flowst",
  keywords: ["adaptive learning","active learning","teacher-governed AI","creative learning","personalized learning"],
  authors: [{ name: "Flowst" }],
  openGraph: { type: "website", url: SITE_URL, siteName: "Flowst", title: "Flowst | Learning experiences that adapt", description: "The first intelligent learning product by Pebbles, across school, home, and artistic expression.", images: [{ url: "/assets/brand/flowsthero.png", width: 1731, height: 1009, alt: "Flowst learning experience" }] },
  twitter: { card: "summary_large_image", title: "Flowst | Learning experiences that adapt", description: "The first intelligent learning product by Pebbles, across school, home, and artistic expression.", images: ["/assets/brand/flowsthero.png"] },
  icons: { icon: "/favicon.ico" },
};
export const viewport: Viewport = { themeColor: "#F7FAFF", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${unbounded.variable} ${albertSans.variable}`}><body>{children}</body></html>;
}
