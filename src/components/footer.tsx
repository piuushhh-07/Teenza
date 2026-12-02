import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { routes, site, whatsappHref } from "@/lib/site";
import { Brand } from "./brand";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Brand light />
          <p>{site.tagline}</p>
        </div>
        <div className="footer-links">
          <span className="eyebrow eyebrow-muted">Explore</span>
          {routes.slice(1, 5).map((route) => (
            <Link href={route.href} key={route.href}>
              {route.label}
            </Link>
          ))}
        </div>
        <div className="footer-contact">
          <span className="eyebrow eyebrow-muted">Let’s talk business</span>
          <a href={`tel:${site.phoneLink}`}>
            <Phone size={15} aria-hidden="true" /> {site.phone}
          </a>
          <span>
            <MapPin size={15} aria-hidden="true" /> {site.location}
          </span>
          <a
            href={whatsappHref("Hello TINKAAZ, I would like to discuss a business enquiry.")}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp us <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} TINKAAZ. All rights reserved.</span>
        <span>Stainless steel scrubbers · Customized packaging solutions</span>
      </div>
    </footer>
  );
}
