import type { Metadata } from "next";
import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import Reveals from "./components/Reveals";
import { Analytics } from "@vercel/analytics/react";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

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
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="field min-h-screen antialiased">
        <Navbar />
        <Reveals />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
