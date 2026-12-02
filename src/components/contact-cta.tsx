import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { whatsappHref } from "@/lib/site";

export function ContactCta({
  title = "Let’s make your next supply conversation simpler.",
  copy = "Tell us what you need. We’ll take it from there, one conversation at a time.",
}: {
  title?: string;
  copy?: string;
}) {
  return (
    <section className="contact-cta">
      <div>
        <span className="eyebrow eyebrow-muted">A good place to start</span>
        <h2>{title}</h2>
        <p>{copy}</p>
      </div>
      <div className="contact-cta-actions">
        <Link className="button button-light" href="/contact">
          Get in touch <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <a
          className="text-link text-link-light"
          href={whatsappHref("Hello TINKAAZ, I would like to discuss a business enquiry.")}
          target="_blank"
          rel="noreferrer"
        >
          Message us on WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
