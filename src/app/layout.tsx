import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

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
  title: "Techden Lab | Premium Technology Learning & Mentorship",
  description: "Professional training and industry mentorship in Cloud Computing, AWS, DevOps, Cyber Security, Networking, Digital Forensics, and Emerging Technologies.",
  applicationName: "Techden Lab",
  authors: [{ name: "Techden Lab" }],
  publisher: "Techden Lab",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/techdenlab-logo.jpeg", type: "image/jpeg" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Techden Lab | Premium Technology Learning & Mentorship",
    description: "Transform your technical skills into industry-ready expertise with Nishant Kumar.",
    url: "https://techdenlab.com",
    siteName: "Techden Lab",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/techdenlab-logo.jpeg",
        width: 1200,
        height: 630,
        alt: "Techden Lab Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Techden Lab | Premium Technology Learning & Mentorship",
    description: "Transform your technical skills into industry-ready expertise.",
    creator: "Techden Lab",
    images: ["/techdenlab-logo.jpeg"],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
