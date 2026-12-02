import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="page-hero-image">
        <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 760px) 100vw, 46vw" />
        <span className="page-hero-image-note">Illustrative stock photo</span>
      </div>
    </section>
  );
}
