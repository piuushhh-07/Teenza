import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers3, Palette, Tags } from "lucide-react";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Customized Packaging Solutions",
  description:
    "Discuss customized packaging, private-label and branding requirements with TINKAAZ in Mumbai, India.",
};

const discussionPoints = [
  {
    icon: Layers3,
    title: "Pack format",
    text: "Talk through the pack format and quantity that fits your product and channel.",
  },
  {
    icon: Palette,
    title: "Brand presentation",
    text: "Share your visual direction and the information you want your pack to communicate.",
  },
  {
    icon: Tags,
    title: "Private label",
    text: "Discuss private-label requirements and confirm the details before proceeding.",
  },
];

export default function PackagingSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Packaging / 02"
        title="Your product. Your pack story."
        description="Customized packaging starts with understanding what you need your pack to do. Bring us your format, branding or private-label brief."
        image="/images/packaging-products.jpg"
        imageAlt="Reusable bottle in a minimal product presentation, shown as illustrative context"
      />
      <section className="packaging-intro section-pad">
        <div className="page-container packaging-intro-layout">
          <Reveal>
            <span className="eyebrow">Make it yours</span>
            <h2>Packaging is part of the <em>product conversation.</em></h2>
          </Reveal>
          <Reveal className="packaging-intro-copy" delay={0.1}>
            <p>
              TINKAAZ welcomes discussions about customized packaging for
              stainless steel scrubbers and related business requirements.
              Share what you have in mind—from a pack format to your branding
              direction—and we can clarify the possibilities together.
            </p>
            <p>
              Material, print method, minimum order quantities, lead times and
              artwork requirements are not specified here. These details are
              confirmed individually with our team.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="packaging-options-section section-pad">
        <div className="page-container">
          <div className="packaging-options-head">
            <SectionHeading
              eyebrow="The conversation"
              title={<>A thoughtful brief makes<br /><em>a better starting point.</em></>}
            />
            <Link className="text-link" href="/contact?interest=packaging">
              Share your packaging brief <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="packaging-points">
            {discussionPoints.map(({ icon: Icon, title, text }, index) => (
              <Reveal className="packaging-point" delay={index * 0.08} key={title}>
                <span className="packaging-point-index">0{index + 1}</span>
                <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="packaging-concepts-section section-pad">
        <div className="page-container">
          <div className="packaging-concepts-heading">
            <SectionHeading
              eyebrow="Packaging directions"
              title={<>A few ways to think<br /><em>about your pack.</em></>}
            >
              <p>Use these visual directions to start a conversation about how your product should be presented, grouped or branded.</p>
            </SectionHeading>
            <span className="packaging-concepts-note">VISUAL CONCEPTS / NOT PRODUCT SAMPLES</span>
          </div>
          <div className="packaging-concept-grid">
            <Reveal className="packaging-concept-card">
              <div className="concept-art concept-art-retail" aria-hidden="true">
                <div className="concept-pack concept-pack-retail"><span>TINKAAZ</span><i/><b>PRODUCT<br/>PRESENTATION</b><small>CONCEPT ONLY</small></div>
                <div className="concept-shadow"/>
              </div>
              <div className="concept-card-copy"><span>01 / PRESENTATION</span><h3>Retail-ready direction</h3><p>Explore how a pack could communicate product identity and key information at a glance.</p></div>
            </Reveal>
            <Reveal className="packaging-concept-card" delay={0.08}>
              <div className="concept-art concept-art-bulk" aria-hidden="true">
                <div className="concept-carton"><span>BUSINESS SUPPLY</span><i/><b>PACK FORMAT</b><small>CONCEPT ONLY</small></div>
                <div className="concept-shadow"/>
              </div>
              <div className="concept-card-copy"><span>02 / DISTRIBUTION</span><h3>Bulk supply direction</h3><p>Discuss grouping, identification and the information needed for your business channel.</p></div>
            </Reveal>
            <Reveal className="packaging-concept-card" delay={0.16}>
              <div className="concept-art concept-art-private" aria-hidden="true">
                <div className="concept-pack concept-pack-private"><span>YOUR BRAND</span><i/><b>PRIVATE LABEL</b><small>CONCEPT ONLY</small></div>
                <div className="concept-shadow"/>
              </div>
              <div className="concept-card-copy"><span>03 / BRANDING</span><h3>Private-label direction</h3><p>Bring your artwork or brand idea to discuss a distinctive product presentation.</p></div>
            </Reveal>
          </div>
          <p className="packaging-concepts-disclaimer">These are illustrative design concepts, not photographs or confirmation of available packaging formats, materials, print methods or production capabilities. Final feasibility and specifications must be confirmed with TINKAAZ.</p>
        </div>
      </section>
      <section className="packaging-image-break">
        <div className="packaging-break-image">
          <Image
            src="/images/warehouse.jpg"
            alt="Cartons arranged on warehouse shelving as illustrative supply-chain context"
            fill
            sizes="(max-width: 760px) 100vw, 52vw"
          />
        </div>
        <div className="packaging-break-copy">
          <Reveal>
            <span className="eyebrow">Private label & branding</span>
            <h2>A pack that feels like <em>your brand.</em></h2>
            <p>
              If you are exploring a private-label or branded presentation,
              start with your idea. Artwork, print details and feasibility can
              then be discussed and confirmed.
            </p>
            <Link className="text-link" href="/contact?interest=packaging">
              Talk through your idea <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="packaging-brief section-pad">
        <div className="page-container brief-layout">
          <div>
            <span className="eyebrow">To help us understand</span>
            <h2>Bring your brief.<br /><em>We’ll take it from there.</em></h2>
          </div>
          <div className="brief-list">
            <p><span>01</span> Product and intended channel</p>
            <p><span>02</span> Pack format or quantity in mind</p>
            <p><span>03</span> Branding direction or artwork status</p>
            <p><span>04</span> Any important timeline or specification</p>
          </div>
        </div>
      </section>
      <ContactCta
        title="Have a packaging idea to explore?"
        copy="Share your brief and we’ll discuss the details with you."
      />
    </>
  );
}
