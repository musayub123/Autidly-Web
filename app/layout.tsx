import "@/styles/global.css";
import type { Metadata } from "next";
import { ModalProvider } from "@/components/Modal/ModalContext";
import { InterFont } from "@/fonts/fonts";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  metadataBase: new URL("https://autidly.com"),
  title: {
    default: "Autidly – Contractor & Subcontractor Insurance + Document Automation",
    template: "%s | Autidly",
  },
  description:
    "Autidly centralizes contractor and subcontractor insurance certificates, licenses, and compliance documents. Collect, verify, track expirations, and automate reminders—no spreadsheets.",
  applicationName: "Autidly",
  generator: "Next.js",
  category: "business",
  keywords: [
    "contractor compliance",
    "subcontractor insurance",
    "COI tracking",
    "certificate of insurance",
    "construction compliance software",
    "document automation",
    "vendor onboarding",
    "risk management",
    "Airtable alternative for docs",
    "insurance expiration reminders",
    "license tracking",
    "construction SaaS"
  ],
  authors: [{ name: "Autidly" }],
  creator: "Autidly",
  publisher: "Autidly",
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "https://autidly.com/",
      // add more locales if/when you localize:
      // "es": "https://autidly.com/es/",
    },
  },
  openGraph: {
    type: "website",
    url: "https://autidly.com/",
    siteName: "Autidly",
    title: "Autidly - Contractor & Subcontractor Compliance Automation",
    description:
      "Collect COIs, track expirations, and stay audit-ready with Autidly.",
    images: [
      {
        url: "logo.png", // 1200×630 recommended
        width: 1200,
        height: 630,
        alt: "Autidly dashboard showing automated COI tracking",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@autidly", // update or remove if none
    creator: "@autidly",
    title: "Autidly – Contractor & Subcontractor Compliance Automation",
    description:
      "Centralize COIs and compliance docs. Automate expiry alerts. Be audit-ready.",
    images: ["logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      // fine-tune crawling:
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  // Useful for sitemap discovery by crawlers
  other: {
    "msapplication-TileColor": "#ffffff",
    "theme-color": "#e2aa00",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ModalProvider>
      <html lang="en">
        <head>
          <link rel="shortcut icon" href="favicon.ico" type="image/x-icon" />
          <link rel="apple-touch-icon" href="/favicon.ico" />
        </head>
        <body className={InterFont.className}>
          <Toaster richColors position="top-center" />
          {children}
        </body>
      </html>
    </ModalProvider>
  );
}
