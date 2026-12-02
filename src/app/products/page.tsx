import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleHelp } from "lucide-react";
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
      <section className="product-variations-section section-pad">
        <div className="page-container variations-layout">
          <SectionHeading
            eyebrow="Details, confirmed in conversation"
            title={<>Your requirements.<br /><em>Our starting point.</em></>}
          >
            <p>
              Specific scrubber weights, product specifications, packing and
              availability have not been published. Please confirm these
              directly before placing an order.
            </p>
          </SectionHeading>
          <Reveal className="variation-note">
            <CircleHelp size={22} strokeWidth={1.5} aria-hidden="true" />
            <h3>Looking for a particular variation?</h3>
            <p>Share the target weight, pack quantity or other specification in your enquiry. Our team can confirm what is currently available.</p>
            <Link className="text-link" href="/contact?interest=product">
              Enquire about variations <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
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
