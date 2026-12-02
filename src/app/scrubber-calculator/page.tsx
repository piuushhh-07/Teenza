import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ScrubberCalculator } from "@/components/scrubber-calculator";

export const metadata: Metadata = {
  title: "Scrubber Material Calculator",
  description:
    "Estimate stainless steel scrubber material requirements for bulk orders. Adjust quantity, material per piece, wastage and optional costs.",
};

export default function ScrubberCalculatorPage() {
  return (
    <>
      <section className="calculator-page-hero">
        <div className="page-container">
          <span className="eyebrow">Tools / Bulk planning</span>
          <h1>Plan your order.<br /><em>Know your material.</em></h1>
          <p>Estimate the material quantity for a scrubber order, add an optional wastage allowance and explore indicative costs using your own rates.</p>
          <Link className="text-link" href="/contact">Need help with specifications? <ArrowRight size={15} /></Link>
        </div>
      </section>
      <section className="calculator-section">
        <div className="page-container">
          <ScrubberCalculator />
          <p className="calculator-footnote">This tool provides an estimate based only on the values you enter. It is not a product specification, stock confirmation or formal quotation from TINKAAZ.</p>
        </div>
      </section>
    </>
  );
}
