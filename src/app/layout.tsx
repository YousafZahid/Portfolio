import type { Metadata } from "next";
import "./globals.css";
import { Inter, Inter_Tight } from "next/font/google";
import Navbar from "./components/Navbar";
import { Analytics } from "@vercel/analytics/react";

const tight = Inter_Tight({ weight: ["500", "600"], subsets: ["latin"], variable: "--font-tight", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-azure-three-42.vercel.app"),
  title: "Yousaf Zahid | Full Stack Python Developer",
  description:
    "Full stack developer. Sole developer of four products, lead developer on a translation platform that tripled its revenue. Picks up products fast and keeps them growing. Python (Django, FastAPI) and React/Next.js.",
  keywords:
    "Full Stack Developer, Next.js, React, Node.js, Python, Django, FastAPI, SaaS, AI, Pakistan, Yousaf Zahid",
  openGraph: {
    title: "Yousaf Zahid | Full Stack Python Developer",
    description:
      "Sole developer of four products. Lead developer on a translation platform that tripled its revenue.",
    url: "/",
    siteName: "Yousaf Zahid",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yousaf Zahid | Full Stack Python Developer",
    description:
      "Sole developer of four products. Lead developer on a translation platform that tripled its revenue.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${tight.variable} ${inter.variable}`}>
      <body className="night min-h-screen antialiased">
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
