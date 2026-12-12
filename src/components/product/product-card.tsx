import Image from "next/image";
import Link from "next/link";
import { formatPrice, productHref, type Product } from "@/lib/catalog";
import { WishlistButton } from "./wishlist-button";

type ProductCardProps = {
  product: Product;
  /** Rendered width hint for next/image; defaults to the 2 → 3 → 4 column grid. */
  sizes?: string;
};

export function ProductCard({
  product,
  sizes = "(min-width: 80rem) 25vw, (min-width: 48rem) 33vw, 50vw",
}: ProductCardProps) {
  const href = productHref(product);

  return (
    <article className="group relative">
      <div className="tile-media" data-fit={product.image.fit}>
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes={sizes}
          className="transition-transform duration-700 ease-luxe group-hover:scale-[1.03]"
        />
        <div className="absolute top-2 right-2 z-10 bg-canvas/80">
          <WishlistButton productName={product.name} />
        </div>
      </div>

      <div className="tile-body">
        {/* Badge line is always reserved so names align across a row. */}
        <p className="-mb-2 text-meta lg:-mb-3" aria-hidden={!product.badge}>
          {product.badge ?? "\u00a0"}
        </p>
        <h3>
          {/* Stretched link: the whole card is clickable, the heart stays its own target. */}
          <Link href={href} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-ink-soft">{formatPrice(product.price)}</p>
          {product.colours ? (
            <p className="text-meta">{product.colours} colours</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
