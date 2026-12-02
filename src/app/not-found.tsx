import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found-page">
      <span className="eyebrow">Error / 404</span>
      <span className="not-found-number">404</span>
      <h1>This page isn’t<br /><em>where it should be.</em></h1>
      <p>The address may have changed, or the page may no longer be here.</p>
      <div className="not-found-actions">
        <Link className="button button-dark" href="/">
          <ArrowLeft size={15} aria-hidden="true" /> Back to home
        </Link>
        <Link className="text-link" href="/contact">
          Contact TINKAAZ <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
