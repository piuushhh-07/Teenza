import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Globe2, Store } from "lucide-react";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bulk & B2B Supply",
  description:
    "Contact TINKAAZ for wholesale, distributor, manufacturer and export enquiries for stainless steel scrubbers and packaging solutions.",
};

const enquiryTypes = [
  {
    icon: Store,
    title: "Wholesale buyers",
    copy: "Discuss product requirements, target quantities and packaging needs for your business.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Distributors & partners",
    copy: "Tell us about your market, the products you are exploring and how you would like to work together.",
  },
  {
    icon: Globe2,
    title: "Export enquiries",
    copy: "Share your destination market and requirements. Any export capability, documentation and terms must be confirmed directly.",
  },
];

export default function BulkSupplyPage() {
  return (
    <>
      <PageHero
        eyebrow="Business / 03"
        title="Good supply starts with a clear brief."
        description="A direct route for wholesale buyers, distributors, manufacturers and export enquiries to start a conversation with TINKAAZ."
        image="/images/warehouse.jpg"
        imageAlt="Organized warehouse shelving and business inventory"
      />
      <section className="b2b-intro section-pad">
        <div className="page-container b2b-intro-layout">
          <Reveal>
            <span className="eyebrow">Wholesale & business supply</span>
            <h2>Built for a conversation<br />about <em>your requirements.</em></h2>
          </Reveal>
          <Reveal className="b2b-intro-copy" delay={0.1}>
            <p>
              Whether you are sourcing stainless steel scrubbers, exploring
              packaging or looking for a business supply partner, we welcome
              enquiries with the details that matter to you.
            </p>
            <p>
              Quantities, product weights, availability, pricing, lead times,
              trade terms and export arrangements are confirmed individually.
              No fixed terms or operating capacity are assumed on this page.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="b2b-enquiry-section section-pad">
        <div className="page-container">
          <SectionHeading
            eyebrow="Who can get in touch"
            title={<>Different businesses.<br /><em>One helpful first step.</em></>}
          >
            <p>Tell us what you are looking for and include enough detail for a useful first conversation.</p>
          </SectionHeading>
          <div className="b2b-cards">
            {enquiryTypes.map(({ icon: Icon, title, copy }, index) => (
              <Reveal className="b2b-card" delay={index * 0.08} key={title}>
                <span className="b2b-card-icon"><Icon size={21} strokeWidth={1.5} aria-hidden="true" /></span>
                <span className="b2b-card-index">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <Link
                  className="text-link"
                  href="/contact"
                  aria-label={`Contact TINKAAZ about ${title.toLowerCase()}`}
                >
                  Start an enquiry <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="b2b-checklist-section">
        <div className="b2b-checklist-image">
          <Image
            src="/images/logistics.jpg"
            alt="Logistics and goods prepared for a business supply discussion"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
          />
        </div>
        <div className="b2b-checklist-copy">
          <Reveal>
            <span className="eyebrow eyebrow-light">Make the first exchange count</span>
            <h2>Useful details to include.</h2>
            <ul>
              <li><span>01</span> Your company and location</li>
              <li><span>02</span> Product, packaging or partner enquiry</li>
              <li><span>03</span> Expected quantity or relevant specification</li>
              <li><span>04</span> Target market and timeline, if applicable</li>
            </ul>
          </Reveal>
        </div>
      </section>
      <section className="b2b-contact section-pad">
        <div className="page-container b2b-contact-layout">
          <div>
            <span className="eyebrow">Based in Mumbai</span>
            <h2>Let’s talk about<br /><em>working together.</em></h2>
            <p>{site.location}</p>
          </div>
          <Reveal className="b2b-contact-actions">
            <a className="button button-dark" href={`tel:${site.phoneLink}`}>
              Call {site.phone} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              className="text-link"
              href={whatsappHref("Hello TINKAAZ, I have a bulk or B2B supply enquiry.")}
              target="_blank"
              rel="noreferrer"
            >
              Message on WhatsApp <ArrowRight size={15} aria-hidden="true" />
            </a>
            <Link className="text-link" href="/contact">
              Use the enquiry form <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
      <ContactCta
        title="A clear first enquiry makes a difference."
        copy="Tell us what your business needs and our team will be in touch through your chosen channel."
      />
    </>
  );
}
