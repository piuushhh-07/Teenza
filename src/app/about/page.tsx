import type { Metadata } from "next";
import Image from "next/image";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about TINKAAZ, a Mumbai-based business for stainless steel scrubbers and customized packaging solutions.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="A considered way to do business"
        title="Built around the details that matter."
        description="TINKAAZ brings product supply and packaging conversations together, with an approach grounded in clarity, listening and long-term business relationships."
        image="/images/industrial-workspace.jpg"
        imageAlt="Industrial workspace with equipment and a workbench"
      />
      <section className="about-intro section-pad">
        <div className="page-container about-intro-layout">
          <Reveal>
            <span className="eyebrow">Who we are</span>
            <h2>Business, built on <em>understanding.</em></h2>
          </Reveal>
          <Reveal className="about-intro-copy" delay={0.1}>
            <p>
              TINKAAZ is a Mumbai-based business focused on stainless steel
              scrubbers and customized packaging solutions. We work with
              businesses to understand what they need, discuss relevant product
              and packaging options, and make the next step clear.
            </p>
            <p>
              Every enquiry is an opportunity to listen first. Requirements
              vary from one business to another, so product details, weights,
              packaging specifications and availability are confirmed in
              conversation—not assumed.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="about-image-band">
        <Image
          src="/images/industrial-team.jpg"
          alt="People working together on an industrial project"
          fill
          sizes="100vw"
        />
        <div className="about-image-shade" />
        <div className="about-image-caption">
          <span className="eyebrow eyebrow-light">Our point of view</span>
          <p>Reliable supply.<br />Tailored solutions.<br /><em>Lasting partnerships.</em></p>
        </div>
      </section>
      <section className="values-section section-pad">
        <div className="page-container">
          <SectionHeading
            eyebrow="What guides us"
            title={<>A simple approach.<br /><em>Held to a high standard.</em></>}
          >
            <p>These are the principles we bring to every business conversation.</p>
          </SectionHeading>
          <div className="values-grid">
            <Reveal className="value-item"><span>01</span><h3>Listen closely</h3><p>Start by understanding the context behind each product or packaging requirement.</p></Reveal>
            <Reveal className="value-item" delay={0.08}><span>02</span><h3>Be clear</h3><p>Keep specifications, availability and next steps open for discussion and confirmation.</p></Reveal>
            <Reveal className="value-item" delay={0.16}><span>03</span><h3>Think long term</h3><p>Build business relationships with consistency, respect and clear communication.</p></Reveal>
          </div>
        </div>
      </section>
      <section className="mission-section">
        <div className="page-container mission-layout">
          <div className="mission-visual">
            <Image
              src="/images/industrial-tools.jpg"
              alt="Carefully arranged industrial tools"
              fill
              sizes="(max-width: 760px) 100vw, 42vw"
            />
            <span className="mission-visual-caption">TINKAAZ · MUMBAI, INDIA</span>
          </div>
          <div className="mission-copy">
            <Reveal>
              <span className="eyebrow">Our direction</span>
              <h2>Make essential supply feel <em>straightforward.</em></h2>
              <p>
                Our vision is to be a thoughtful, dependable business partner
                for buyers seeking stainless steel scrubbers and packaging
                solutions. Our mission is to make each enquiry clear, informed
                and shaped around the requirement at hand.
              </p>
              <h3>Our quality commitment</h3>
              <p>
                We discuss product specifications and packaging requirements
                openly, and confirm the details that matter before an order
                moves forward. Specific standards or certifications should be
                requested and verified directly.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <ContactCta
        title="Let’s start with what you need."
        copy="Share your requirement with our team in Mumbai."
      />
    </>
  );
}
