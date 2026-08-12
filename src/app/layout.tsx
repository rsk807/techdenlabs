import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://techdenlab.com"),
  title: "TechDenLab | Premium Technology Learning & Mentorship",
  description: "Professional training and industry mentorship in Cloud Computing, AWS, DevOps, Cyber Security, Networking, Digital Forensics, and Emerging Technologies.",
  applicationName: "TechDenLab",
  authors: [{ name: "TechDenLab" }],
  publisher: "TechDenLab",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/techdenlab-logo.jpeg", type: "image/jpeg" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "TechDenLab | Premium Technology Learning & Mentorship",
    description: "Transform your technical skills into industry-ready expertise with Nishant Kumar.",
    url: "https://techdenlab.com",
    siteName: "TechDenLab",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/techdenlab-logo.jpeg",
        width: 1200,
        height: 630,
        alt: "TechDenLab Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechDenLab | Premium Technology Learning & Mentorship",
    description: "Transform your technical skills into industry-ready expertise.",
    creator: "TechDenLab",
    images: ["/techdenlab-logo.jpeg"],
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#060913',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} min-h-full`}
    >
      <body className="min-h-full flex flex-col antialiased" suppressHydrationWarning>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
