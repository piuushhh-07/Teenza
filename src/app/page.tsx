import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, PackageCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { site, whatsappHref } from "@/lib/site";

const heroImage = "/images/industrial-workspace.jpg";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-image">
          <Image
            src={heroImage}
            alt="Industrial workbench and equipment in a considered workspace"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-content page-container">
          <Reveal className="hero-copy">
            <span className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" /> Mumbai, India · B2B supply
            </span>
            <h1>Everyday essentials.<br /><em>Thoughtfully supplied.</em></h1>
            <p>
              Stainless steel scrubbers and customized packaging solutions for
              businesses that value a dependable, straightforward partnership.
            </p>
            <div className="hero-actions">
              <Link className="button button-light" href="/contact">
                Discuss your requirements <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className="hero-secondary-link" href="/products">
                Explore products <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <div className="hero-note">
            <span className="hero-note-line" />
            <span>{site.tagline}</span>
          </div>
          <a className="hero-scroll" href="#introduction" aria-label="Scroll to introduction">
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="intro-section section-pad" id="introduction">
        <div className="page-container intro-layout">
          <Reveal className="intro-kicker">
            <span className="eyebrow">01 — The TINKAAZ approach</span>
            <span className="intro-index">Supply,<br />with intent.</span>
          </Reveal>
          <Reveal className="intro-copy" delay={0.08}>
            <h2>Good business starts with <em>clear conversations.</em></h2>
            <p>
              TINKAAZ brings stainless steel scrubbers and customized packaging
              solutions into one considered business conversation. We work with
              buyers to understand their requirements and discuss the right way
              forward—without unnecessary complexity.
            </p>
            <Link className="text-link" href="/about">
              Get to know us <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal className="intro-stats" delay={0.12}>
            <div><strong>01</strong><span>Clear point of contact</span></div>
            <div><strong>02</strong><span>Product & packaging conversations</span></div>
            <div><strong>03</strong><span>Business enquiries welcome</span></div>
          </Reveal>
        </div>
      </section>

      <section className="capabilities-section section-pad">
        <div className="page-container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="02 — What we do"
              title={<>Two disciplines.<br /><em>One reliable conversation.</em></>}
            >
              <p>Product supply and packaging discussions shaped around your business requirements.</p>
            </SectionHeading>
            <span className="section-count">01 / 02</span>
          </div>
          <div className="capability-grid">
            <Reveal className="capability-card capability-product">
              <div className="capability-card-image">
                <Image
                  src="/images/steel-kitchen.jpg"
                  alt="Stainless-steel surfaces in a modern kitchen setting"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <span className="stock-image-note">Illustrative image</span>
              <div className="capability-overlay" />
              <div className="capability-content">
                <span className="eyebrow eyebrow-light">01 / Product</span>
                <h3>Stainless steel<br />scrubbers</h3>
                <p>Discuss product options and weight variations directly with our team.</p>
                <Link className="circle-link" href="/products" aria-label="Explore stainless steel scrubbers">
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
            <Reveal className="capability-card capability-packaging" delay={0.1}>
              <div className="capability-card-image">
                <Image
                  src="/images/packaging-products.jpg"
                  alt="Reusable bottle in a minimal product presentation"
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              </div>
              <span className="stock-image-note">Illustrative image</span>
              <div className="capability-overlay" />
              <div className="capability-content">
                <span className="eyebrow eyebrow-light">02 / Packaging</span>
                <h3>Customized<br />packaging</h3>
                <p>Explore pack presentation, branding and private-label requirements.</p>
                <Link className="circle-link" href="/packaging-solutions" aria-label="Explore packaging solutions">
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="principles-section section-pad">
        <div className="page-container principles-layout">
          <Reveal className="principles-heading">
            <span className="eyebrow">03 — How we work</span>
            <h2>Less noise.<br /><em>More understanding.</em></h2>
            <p>Good supply relationships are built on clear expectations and attention to the details that matter to your business.</p>
            <Link className="text-link" href="/bulk-supply">
              For wholesale & B2B <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="principle-list">
            <Reveal className="principle-row">
              <span className="principle-icon"><Boxes size={20} strokeWidth={1.5} aria-hidden="true" /></span>
              <div><h3>Start with the requirement</h3><p>Share your product, quantity or packaging needs; we’ll clarify details with you.</p></div>
              <span className="principle-number">01</span>
            </Reveal>
            <Reveal className="principle-row" delay={0.08}>
              <span className="principle-icon"><PackageCheck size={20} strokeWidth={1.5} aria-hidden="true" /></span>
              <div><h3>Discuss the right fit</h3><p>Talk through product variations and packaging possibilities before moving ahead.</p></div>
              <span className="principle-number">02</span>
            </Reveal>
            <Reveal className="principle-row" delay={0.16}>
              <span className="principle-icon"><Sparkles size={20} strokeWidth={1.5} aria-hidden="true" /></span>
              <div><h3>Keep the process clear</h3><p>Open communication keeps decisions and next steps easy to understand.</p></div>
              <span className="principle-number">03</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="product-feature">
        <div className="product-feature-image">
          <Image
            src="/images/steel-kitchen.jpg"
            alt="Contemporary stainless steel kitchen work surface"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
          />
        </div>
        <div className="product-feature-copy">
          <Reveal>
            <span className="eyebrow eyebrow-light">04 — Product focus</span>
            <h2>A familiar essential.<br /><em>A better supply conversation.</em></h2>
            <p>
              Explore stainless steel scrubbers for wholesale and business
              requirements. Weight variations and availability are confirmed
              directly with our team.
            </p>
            <Link className="button button-light" href="/products">
              View product information <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <span className="feature-caption">ILLUSTRATIVE IMAGE · PRODUCT DETAILS ON REQUEST</span>
        </div>
      </section>

      <section className="buyer-tool-section section-pad">
        <div className="page-container buyer-tool-layout">
          <div><span className="eyebrow">05 — For business buyers</span><h2>Bring your requirements.<br/><em>We’ll help shape the brief.</em></h2><p>Tell us what you need, the quantity you have in mind and how you want it packed. Prepare a clear enquiry before speaking with our team.</p><Link className="button button-dark" href="/bulk-enquiry">Build a bulk enquiry <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
          <div className="buyer-tool-aside"><span className="buyer-tool-number">01 / 03</span><div><strong>Choose your requirement</strong><span>Product supply, packaging or both.</span></div><div><strong>Add quantity and destination</strong><span>Share an estimate or leave details open.</span></div><div><strong>Continue on WhatsApp</strong><span>Review your enquiry before sending.</span></div></div>
        </div>
      </section>

      <section className="home-quote section-pad">
        <div className="page-container quote-layout">
          <Reveal>
            <span className="eyebrow">06 — Start a conversation</span>
            <h2>Tell us what your business needs.</h2>
            <p>From a product enquiry to a packaging brief, we’re ready to listen.</p>
          </Reveal>
          <Reveal className="quote-actions" delay={0.12}>
            <Link className="button button-dark" href="/contact">
              Make an enquiry <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link className="text-link" href="/packaging-solutions">
              Explore packaging <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a
              className="quote-whatsapp"
              href={whatsappHref("Hello TINKAAZ, I would like to discuss a business enquiry.")}
              target="_blank"
              rel="noreferrer"
            >
              Or message us on WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
