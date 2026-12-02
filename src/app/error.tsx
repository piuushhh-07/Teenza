"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="error-page">
      <span className="eyebrow">Something went wrong</span>
      <h1>We couldn’t load<br /><em>this page.</em></h1>
      <p>Please try again. If the issue continues, contact our team directly.</p>
      <button className="button button-dark" onClick={() => reset()} type="button">
        Try again
      </button>
    </section>
  );
}
