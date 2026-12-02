import Link from "next/link";

type BrandProps = {
  light?: boolean;
};

export function Brand({ light = false }: BrandProps) {
  return (
    <Link
      href="/"
      aria-label="TINKAAZ home"
      className={`brand-mark${light ? " brand-mark-light" : ""}`}
    >
      <span className="brand-word">TINKAAZ</span>
      <span className="brand-caption">SUPPLY · SOLUTIONS</span>
    </Link>
  );
}
