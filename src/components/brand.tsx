import Image from "next/image";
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
      <Image
        src="/images/tinkaaz-logo.webp"
        alt="TINKAAZ"
        width={52}
        height={52}
        priority
        style={{ width: 52, height: 52, objectFit: "contain" }}
      />
      <span className="brand-caption">SUPPLY · SOLUTIONS</span>
    </Link>
  );
}
