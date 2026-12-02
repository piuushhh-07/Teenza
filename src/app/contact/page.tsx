import type { Metadata } from "next";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { Reveal } from "@/components/reveal";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Contact TINKAAZ in Mumbai for stainless steel scrubber, customized packaging and wholesale enquiries.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const { interest } = await searchParams;
  const initialInterest =
    interest === "product"
      ? "Stainless steel scrubbers"
      : interest === "packaging"
        ? "Customized packaging"
        : "";

  return (
    <section className="contact-page">
      <div className="contact-page-heading page-container">
        <span className="eyebrow">Contact / Enquiries</span>
        <h1>Tell us what<br /><em>you have in mind.</em></h1>
        <p>Share a few details and prepare a message to continue with our team on WhatsApp.</p>
      </div>
      <div className="page-container contact-layout">
        <div className="contact-details">
          <Reveal>
            <span className="eyebrow">A direct line to TINKAAZ</span>
            <h2>We’re here to<br /><em>hear you out.</em></h2>
            <p>For a product, packaging or bulk supply conversation, choose whichever contact route works for you.</p>
          </Reveal>
          <div className="contact-methods">
            <Reveal className="contact-method">
              <span className="contact-method-icon"><Phone size={18} aria-hidden="true" /></span>
              <div><span>Call us</span><a href={`tel:${site.phoneLink}`}>{site.phone}</a></div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Reveal>
            <Reveal className="contact-method" delay={0.06}>
              <span className="contact-method-icon"><MapPin size={18} aria-hidden="true" /></span>
              <div><span>Based in</span><strong>{site.location}</strong></div>
            </Reveal>
            <Reveal className="contact-method" delay={0.12}>
              <span className="contact-method-icon contact-method-whatsapp">W</span>
              <div><span>WhatsApp</span><a href={whatsappHref("Hello TINKAAZ, I would like to discuss a business enquiry.")} target="_blank" rel="noreferrer">Start a conversation</a></div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Reveal>
          </div>
          <div className="contact-note">
            <span className="eyebrow">A quick note</span>
            <p>Specifications, quantities, pricing and availability are confirmed directly with our team.</p>
          </div>
        </div>
        <div className="contact-form-panel">
          <div className="contact-form-heading">
            <span className="eyebrow">Request a quote / Enquire</span>
            <h2>Start with the essentials.</h2>
            <p>Fields marked <span aria-hidden="true">*</span> are required.</p>
          </div>
          <EnquiryForm initialInterest={initialInterest} />
        </div>
      </div>
    </section>
  );
}
