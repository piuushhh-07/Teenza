import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";
import "./globals.css";
import "./mobile-polish.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: site.siteUrl ? new URL(site.siteUrl) : undefined,
  title: {
    default: "TINKAAZ | Stainless Steel Scrubbers & Packaging Solutions",
    template: "%s | TINKAAZ",
  },
  description:
    "TINKAAZ supplies stainless steel scrubbers and customized packaging solutions for wholesale and business enquiries in Mumbai, India.",
  applicationName: "TINKAAZ",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "TINKAAZ",
    title: "TINKAAZ | Stainless Steel Scrubbers & Packaging Solutions",
    description:
      "Reliable Supply. Tailored Solutions. Lasting Partnerships. Connect with TINKAAZ for product and packaging enquiries.",
    ...(site.siteUrl ? { images: ["/images/industrial-workspace.jpg"] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "TINKAAZ | Stainless Steel Scrubbers & Packaging Solutions",
    description:
      "Reliable Supply. Tailored Solutions. Lasting Partnerships. Connect with TINKAAZ for product and packaging enquiries.",
    ...(site.siteUrl ? { images: ["/images/industrial-workspace.jpg"] } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className={manrope.variable}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
