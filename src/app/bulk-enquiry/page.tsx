import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BulkEnquiryBuilder } from "@/components/bulk-enquiry-builder";

export const metadata: Metadata = {
  title: "Build a Bulk Enquiry",
  description: "Prepare a structured TINKAAZ bulk supply and customized packaging enquiry for the team.",
};

export default function BulkEnquiryPage() {
  return <>
    <section className="builder-page-hero"><div className="page-container"><span className="eyebrow">Business enquiries / Get started</span><h1>Make your requirements<br/><em>easy to understand.</em></h1><p>Share the essentials of your product, quantity and packaging brief. We’ll format it into a message you can review and send to our team.</p><Link className="text-link" href="/bulk-supply">Explore bulk & B2B supply <ArrowRight size={15}/></Link></div></section>
    <section className="builder-page-section"><div className="page-container"><BulkEnquiryBuilder/><p className="builder-disclaimer">This enquiry builder does not confirm pricing, MOQ, stock, lead time or order acceptance. These details are confirmed directly by TINKAAZ.</p></div></section>
  </>;
}
