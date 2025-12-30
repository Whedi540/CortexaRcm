import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://cortexarcmsite.com"),
  title: {
    default: "Cortexa RCM | Expert Medical Billing & RCM Services",
    template: "%s | Cortexa RCM",
  },
  description:
    "Cortexa RCM provides expert medical billing and revenue cycle management services for healthcare providers. Ensure accurate claims, faster reimbursements, and HIPAA-compliant billing solutions.",
  keywords: [
    "medical billing",
    "revenue cycle management",
    "RCM services",
    "healthcare billing",
    "HIPAA compliant billing",
    "Cortexa RCM",
  ],
  authors: [{ name: "Cortexa RCM Team", url: "https://cortexarcmsite.com" }],
  creator: "Cortexa RCM",
  publisher: "Cortexa RCM",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  openGraph: {
    title: "Cortexa RCM | Expert Medical Billing & RCM Services",
    description:
      "Trusted medical billing company providing accurate, compliant, and efficient revenue cycle management services for healthcare providers.",
    url: "https://cortexarcmsite.com",
    siteName: "Cortexa RCM",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cortexa RCM Team at Work",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cortexa RCM | Expert Medical Billing & RCM Services",
    description:
      "Professional medical billing and revenue cycle management services for healthcare providers. Accurate, compliant, and HIPAA-ready solutions by Cortexa RCM.",
    images: ["/og-image.jpg"],
    creator: "@CortexaRCM",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
