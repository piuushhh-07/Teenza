import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ContactCta } from "@/components/contact-cta";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Buyer FAQs",
  description:
    "Answers to common questions about TINKAAZ stainless steel scrubbers, bulk enquiries, customized packaging and quotation requests.",
};

const groups = [
  {
    title: "Products & specifications",
    intro: "The details that help buyers assess a product requirement.",
    items: [
      {
        question: "What products does TINKAAZ focus on?",
        answer:
          "TINKAAZ focuses on stainless steel scrubbers and related customized packaging discussions for business buyers.",
      },
      {
        question: "Where can I find product weight, grade or pack-size details?",
        answer:
          "Product specifications are confirmed directly for the requirement. Share the target weight, material or grade expectations, pack format and intended use so the relevant details can be discussed. No unverified specification is published as a confirmed product fact here.",
      },
      {
        question: "Can I request product samples?",
        answer:
          "Please mention your sample requirement in the enquiry. Sample availability, format, charges and dispatch arrangements need to be confirmed by the TINKAAZ team.",
      },
    ],
  },
  {
    title: "Bulk & wholesale enquiries",
    intro: "For distributors, wholesalers and other business buyers.",
    items: [
      {
        question: "Can I enquire about bulk quantities?",
        answer:
          "Yes. Business buyers can share an estimated quantity and destination for discussion. Minimum order quantities, capacity and acceptance are confirmed individually; they are not assumed by the website.",
      },
      {
        question: "How do I receive a quotation?",
        answer:
          "Share the product requirement, estimated quantity, preferred packaging and delivery destination. TINKAAZ can then review the brief and discuss applicable pricing and terms directly with you.",
      },
      {
        question: "Do you supply outside Mumbai?",
        answer:
          "TINKAAZ is based in Mumbai, Maharashtra, India. Share your delivery destination in the enquiry so serviceability, shipping arrangements and timelines can be checked and confirmed.",
      },
    ],
  },
  {
    title: "Packaging & private label",
    intro: "Start a conversation about how your product should be presented.",
    items: [
      {
        question: "Can I discuss customized or private-label packaging?",
        answer:
          "You can share your packaging format, brand direction or artwork status. Feasibility, materials, printing methods, minimum quantities and production details must be confirmed for each brief.",
      },
      {
        question: "Do I need finished artwork before contacting you?",
        answer:
          "No. You can begin with an idea, reference or preferred pack format. If artwork is available, include it in your discussion so the requirements are clearer.",
      },
    ],
  },
  {
    title: "Enquiries & order process",
    intro: "What happens after you send your requirement?",
    items: [
      {
        question: "How does the website enquiry form work?",
        answer:
          "The form prepares a message for WhatsApp. You can review it before choosing to send it to TINKAAZ. It does not create an order, store a submission or confirm acceptance automatically.",
      },
      {
        question: "Are price, stock and delivery dates guaranteed on the website?",
        answer:
          "No. Pricing, availability, order terms and delivery timelines are confirmed directly after the requirement is reviewed. A website enquiry is a request for discussion, not an order confirmation.",
      },
      {
        question: "Where is TINKAAZ based and how can I get in touch?",
        answer:
          `TINKAAZ is based in ${site.location}. You can call ${site.phone} or use WhatsApp and the enquiry form to start a conversation.`,
      },
    ],
  },
];

export default function BuyerFaqPage() {
  return (
    <>
      <section className="faq-hero">
        <div className="page-container faq-hero-inner">
          <span className="eyebrow">Buyer information / FAQs</span>
          <h1>Clear answers.<br /><em>Better conversations.</em></h1>
          <p>Useful starting points for product, bulk supply and packaging enquiries. Final specifications and commercial terms are always confirmed directly.</p>
          <div className="faq-hero-actions">
            <Link className="button button-dark" href="/contact">Ask about your requirement <ArrowRight size={15} aria-hidden="true" /></Link>
            <span>For business buyers · Mumbai, India</span>
          </div>
        </div>
      </section>
      <section className="faq-content section-pad">
        <div className="page-container faq-layout">
          <aside className="faq-aside">
            <span className="eyebrow">Find your answer</span>
            <p>Browse by the part of your buying journey you are working through.</p>
            <nav aria-label="FAQ categories">
              {groups.map((group, index) => (
                <a href={`#faq-group-${index + 1}`} key={group.title}>
                  <span>0{index + 1}</span>{group.title}
                </a>
              ))}
            </nav>
            <div className="faq-direct-card">
              <MessageCircle size={19} aria-hidden="true" />
              <strong>Have a specific brief?</strong>
              <p>It may be easier to discuss the details directly.</p>
              <a href={whatsappHref("Hello TINKAAZ, I have a product or bulk supply enquiry.")} target="_blank" rel="noreferrer">WhatsApp TINKAAZ <ArrowRight size={14} aria-hidden="true" /></a>
            </div>
          </aside>
          <div className="faq-groups">
            {groups.map((group, index) => (
              <section className="faq-group" id={`faq-group-${index + 1}`} key={group.title}>
                <Reveal>
                  <span className="eyebrow">0{index + 1} / {group.items.length} questions</span>
                  <SectionHeading eyebrow="Buyer questions" title={<>{group.title}</>}>
                    <p>{group.intro}</p>
                  </SectionHeading>
                </Reveal>
                <div className="faq-list">
                  {group.items.map((item) => (
                    <details className="faq-item" key={item.question}>
                      <summary>{item.question}<span aria-hidden="true" /></summary>
                      <p>{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <ContactCta
        title="Still have a question?"
        copy="Tell us what you are looking for and we’ll discuss the details directly."
      />
    </>
  );
}
