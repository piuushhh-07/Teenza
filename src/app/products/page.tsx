import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Boxes, MapPin, Package, Scale } from "lucide-react";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Stainless Steel Scrubbers",
  description:
    "Explore TINKAAZ stainless steel scrubber product information and enquire about wholesale supply and weight variations.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product / 01"
        title="Stainless steel scrubbers."
        description="A practical everyday essential, available for business and wholesale enquiries. Tell us what you’re looking for and we’ll confirm the details with you."
        image="/images/steel-kitchen.jpg"
        imageAlt="Stainless-steel surfaces in a modern kitchen, shown as illustrative context"
      />
      <section className="product-detail-section section-pad">
        <div className="page-container product-detail-layout">
          <Reveal className="product-detail-image">
            <Image
              src="/images/industrial-workspace.jpg"
              alt="Industrial workbench and equipment, shown as illustrative context"
              fill
              sizes="(max-width: 760px) 100vw, 52vw"
            />
            <span className="image-tag">ILLUSTRATIVE IMAGE · ASK FOR PRODUCT PHOTOS</span>
          </Reveal>
          <Reveal className="product-detail-copy" delay={0.1}>
            <span className="eyebrow">The product</span>
            <h2>Made for a practical part of the day.</h2>
            <p>
              TINKAAZ supplies stainless steel scrubbers for business
              requirements. If you have a preferred weight, packing format or
              order quantity, include it in your enquiry so our team can
              discuss what is available.
            </p>
            <div className="product-facts">
              <div><span>Product</span><strong>Stainless steel scrubbers</strong></div>
              <div><span>Weight options</span><strong>Confirm with our team</strong></div>
              <div><span>Pack details</span><strong>Discuss your requirement</strong></div>
              <div><span>Availability</span><strong>Enquire for current details</strong></div>
            </div>
            <Link className="button button-dark" href="/contact?interest=product">
              Ask about the product <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="product-brief-section section-pad">
        <div className="page-container">
          <div className="product-brief-heading">
            <SectionHeading
              eyebrow="A clearer product enquiry"
              title={<>The details that help us<br /><em>understand your requirement.</em></>}
            >
              <p>Every business order is different. Share as much of this brief as you know; our team can help clarify the remaining details.</p>
            </SectionHeading>
            <span className="product-brief-index">BUYER GUIDE / 01</span>
          </div>
          <div className="product-brief-grid">
            <Reveal className="product-brief-item">
              <span className="product-brief-number">01</span>
              <span className="product-brief-icon"><Scale size={20} strokeWidth={1.5} aria-hidden="true" /></span>
              <h3>Target weight</h3>
              <p>Tell us the scrubber weight or specification you are looking for, if known.</p>
            </Reveal>
            <Reveal className="product-brief-item" delay={0.06}>
              <span className="product-brief-number">02</span>
              <span className="product-brief-icon"><Package size={20} strokeWidth={1.5} aria-hidden="true" /></span>
              <h3>Pack format</h3>
              <p>Share your preferred pack quantity, presentation or custom packaging needs.</p>
            </Reveal>
            <Reveal className="product-brief-item" delay={0.12}>
              <span className="product-brief-number">03</span>
              <span className="product-brief-icon"><Boxes size={20} strokeWidth={1.5} aria-hidden="true" /></span>
              <h3>Order quantity</h3>
              <p>An estimated requirement helps start the conversation about bulk supply.</p>
            </Reveal>
            <Reveal className="product-brief-item" delay={0.18}>
              <span className="product-brief-number">04</span>
              <span className="product-brief-icon"><MapPin size={20} strokeWidth={1.5} aria-hidden="true" /></span>
              <h3>Delivery destination</h3>
              <p>Include your city or destination so the team can discuss the next steps.</p>
            </Reveal>
          </div>
          <div className="product-brief-footer">
            <p>Product weights, pack specifications, MOQ, pricing and availability are confirmed directly by TINKAAZ.</p>
            <Link className="button button-dark" href="/contact?interest=product">Discuss your requirement <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="product-use-section">
        <div className="page-container use-layout">
          <div>
            <span className="eyebrow eyebrow-light">For business buyers</span>
            <h2>One conversation for product and pack.</h2>
          </div>
          <p>
            Planning a wholesale requirement, distribution enquiry or branded
            pack? Talk with us about the product and packaging together, and
            confirm specifications before you proceed.
          </p>
          <Link className="button button-light" href="/bulk-supply">
            Explore B2B supply <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <ContactCta
        title="Have a product requirement in mind?"
        copy="Tell us about your scrubber or wholesale enquiry."
      />
    </>
  );
}
