import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  children,
  light = false,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  light?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`section-heading${light ? " section-heading-light" : ""}${align === "center" ? " section-heading-center" : ""}`}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children ? <div className="section-heading-copy">{children}</div> : null}
    </div>
  );
}
