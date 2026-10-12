export function ProductHeroImage({ src, alt, label, product }: { src: string; alt: string; label: string; product: "school" | "home" | "games" | "projects" | "adaptation" | "airs"; }) {
  return (
    <figure className="product-hero-art" data-product={product}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      <figcaption>{label}</figcaption>
    </figure>
  );
}
