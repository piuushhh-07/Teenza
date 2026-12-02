export const site = {
  name: "TINKAAZ",
  descriptor: "Stainless Steel Scrubbers | Customized Packaging Solutions",
  tagline: "Reliable Supply. Tailored Solutions. Lasting Partnerships.",
  phone: "+91 93075 05773",
  phoneLink: "+919307505773",
  whatsapp: "919307505773",
  location: "Mumbai, Maharashtra, India",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : ""),
};

export const routes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/packaging-solutions", label: "Packaging" },
  { href: "/bulk-supply", label: "Bulk & B2B" },
  { href: "/bulk-enquiry", label: "Build an Enquiry" },
  { href: "/contact", label: "Contact" },
  { href: "/buyer-faq", label: "Buyer FAQs" },
] as const;

export function whatsappHref(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
