import Image from "next/image";
import Link from "next/link";
import { HeaderOverlaySentinel } from "@/components/site/header-overlay-sentinel";
import { collectionHref, editorial } from "@/lib/catalog";

/**
 * Campaign hero: a full-bleed diptych on tablet/desktop, a single portrait
 * frame on phones. The header floats over it (see `data-header-overlay`).
 */
export function Hero() {
  return (
    <section
      data-header-overlay
      aria-labelledby="hero-title"
      className="hero max-lg:min-h-[calc(100svh-var(--announcement-h))]"
    >
      <div className="absolute inset-0 grid md:grid-cols-2">
        <div className="relative">
          <Image
            src={editorial.heroWomen.src}
            alt={editorial.heroWomen.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 48rem) 50vw, 100vw"
            className="object-cover object-[50%_20%]"
          />
        </div>
        <div className="relative max-md:hidden">
          <Image
            src={editorial.heroMen.src}
            alt={editorial.heroMen.alt}
            fill
            sizes="50vw"
            className="object-cover object-[50%_25%]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 via-45% to-black/25 to-100%" />

      <div className="relative container-page flex flex-col items-center self-end pb-14 text-center lg:pb-20">
        <p className="text-label">Autumn–Winter 2026</p>
        <h1 id="hero-title" className="mt-4 text-display">
          After Dark
        </h1>
        <p className="mt-4 max-w-sm text-base text-inverse/85">
          Sculpted wool, liquid silk and the art of the evening line.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={collectionHref("women")} className="btn btn-inverse min-w-40">
            Shop women
          </Link>
          <Link
            href={collectionHref("men")}
            className="btn min-w-40 border-inverse text-inverse hover:bg-inverse hover:text-ink"
          >
            Shop men
          </Link>
        </div>
      </div>

      <HeaderOverlaySentinel />
    </section>
  );
}
