import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import {
  collectionHref,
  editorial,
  featuredCollections,
  giftEdit,
  newArrivals,
  primaryNav,
} from "@/lib/catalog";
import { ProductRail } from "./product-rail";
import { SectionHeading } from "./section-heading";

/* ---------------------------------------------------------------------------
 * Intro statement + category shortcuts
 * ------------------------------------------------------------------------- */

export function CategoryIntro() {
  return (
    <section aria-labelledby="intro-title" className="section">
      <SectionHeading id="intro-title" kicker="The collection" title="Dressed for the hours after dark">
        Tailoring with a softer hand, evening silks cut close to the body and
        leather goods finished by artisans in our Florentine workshop.
      </SectionHeading>
      <nav aria-label="Shop by category" className="container-page">
        <ul className="scroll-x gap-8 md:justify-center">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="nav-link inline-block py-2">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * New arrivals rail
 * ------------------------------------------------------------------------- */

export function NewArrivals() {
  return (
    <section aria-labelledby="new-in-title" className="pb-section">
      <SectionHeading
        id="new-in-title"
        align="split"
        kicker={`${newArrivals.length} pieces`}
        title="New in"
        action={{ label: "View all", href: collectionHref("new-in") }}
      />
      <ProductRail label="New arrivals">
        {newArrivals.map((product) => (
          <li key={product.id}>
            <ProductCard
              product={product}
              sizes="(min-width: 80rem) 24vw, (min-width: 64rem) 30vw, (min-width: 40rem) 44vw, 72vw"
            />
          </li>
        ))}
      </ProductRail>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * Women / Men split
 * ------------------------------------------------------------------------- */

const splitPanels = [
  { kicker: "Women", title: "The new silhouette", href: collectionHref("women"), image: editorial.women },
  { kicker: "Men", title: "Soft tailoring", href: collectionHref("men"), image: editorial.men },
];

export function SplitFeature() {
  return (
    <section aria-label="Shop women and men" className="grid gap-0.5 md:grid-cols-2">
      {splitPanels.map((panel) => (
        <Link
          key={panel.kicker}
          href={panel.href}
          className="group relative block aspect-4/5 overflow-hidden text-inverse lg:aspect-3/4"
        >
          <Image
            src={panel.image.src}
            alt={panel.image.alt}
            fill
            sizes="(min-width: 48rem) 50vw, 100vw"
            className="object-cover transition-transform duration-1000 ease-luxe group-hover:scale-[1.02]"
          />
          <div aria-hidden="true" className="absolute inset-0 scrim-b" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-8 text-center lg:pb-14">
            <p className="text-label">{panel.kicker}</p>
            <h2 className="font-display text-2xl">{panel.title}</h2>
            <span className="mt-1 text-label underline decoration-1 underline-offset-[0.35em] transition-colors group-hover:decoration-transparent">
              Shop now
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * Full-bleed campaign banner
 * ------------------------------------------------------------------------- */

export function EditorialBanner() {
  return (
    <section
      aria-labelledby="riviera-title"
      className="relative mt-section grid min-h-[36rem] overflow-hidden text-inverse md:min-h-[85svh]"
    >
      <Image
        src={editorial.riviera.src}
        alt={editorial.riviera.alt}
        fill
        sizes="100vw"
        className="object-cover object-[25%_50%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-black/75 via-black/30 via-40% to-transparent to-70% md:bg-linear-to-l md:via-transparent md:from-black/45 md:to-55%"
      />
      <div className="relative container-page flex items-end pb-12 md:items-center md:justify-end md:pb-0">
        <div className="max-w-sm">
          <p className="text-label">Cruise 2027</p>
          <h2 id="riviera-title" className="mt-4 text-display">
            Riviera
          </h2>
          <p className="mt-4 text-base text-inverse/85">
            Sun-washed florals, woven leather and linen cut to move with the sea
            breeze. Now arriving in boutiques.
          </p>
          <Link href={collectionHref("riviera")} className="btn btn-inverse mt-8">
            Discover the collection
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * Gift edit: product grid with a 2×2 story tile
 * ------------------------------------------------------------------------- */

export function GiftEdit() {
  return (
    <section aria-labelledby="gifts-title" className="section">
      <SectionHeading
        id="gifts-title"
        kicker="Holiday 2026"
        title="The Gift Edit"
        action={{ label: "Shop all gifts", href: collectionHref("gifts") }}
      >
        Considered pieces for the people who matter, wrapped by hand in our
        signature box.
      </SectionHeading>

      <ul className="grid-products">
        {/* 8 products + a 2×2 tile fill whole rows at 2, 3 and 4 columns. */}
        <li className="relative col-span-2 row-span-2 min-h-[28rem] overflow-hidden text-inverse">
          <Link href={collectionHref("gifts-for-her")} className="group block h-full">
            <Image
              src={editorial.giftStory.src}
              alt={editorial.giftStory.alt}
              fill
              sizes="(min-width: 80rem) 50vw, (min-width: 48rem) 66vw, 100vw"
              className="object-cover object-top transition-transform duration-1000 ease-luxe group-hover:scale-[1.02]"
            />
            <div aria-hidden="true" className="absolute inset-0 scrim-b" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 lg:p-10">
              <p className="text-label">Gifts for her</p>
              <p className="font-display text-2xl">A city wardrobe</p>
              <span className="mt-2 text-label underline decoration-1 underline-offset-[0.35em] transition-colors group-hover:decoration-transparent">
                Explore
              </span>
            </div>
          </Link>
        </li>
        {giftEdit.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * Featured collections
 * ------------------------------------------------------------------------- */

export function FeaturedCollections() {
  return (
    <section aria-labelledby="collections-title" className="section bg-surface">
      <SectionHeading id="collections-title" kicker="Explore" title="Featured collections" />
      <ul className="container-page scroll-x gap-4 md:grid md:grid-cols-3 md:gap-6 lg:gap-10 [&>li]:max-md:w-[78vw]">
        {featuredCollections.map((collection) => (
          <li key={collection.slug}>
            <Link href={collectionHref(collection.slug)} className="group block">
              <div className="relative aspect-3/4 overflow-hidden bg-surface-strong">
                <Image
                  src={collection.image.src}
                  alt={collection.image.alt}
                  fill
                  sizes="(min-width: 48rem) 33vw, 78vw"
                  className="object-cover transition-transform duration-1000 ease-luxe group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col gap-2 pt-5">
                <p className="text-meta">{collection.kicker}</p>
                <h3 className="font-display text-xl">{collection.title}</h3>
                <p className="text-base text-ink-soft">{collection.description}</p>
                <span className="mt-1 text-label underline decoration-1 underline-offset-[0.35em] transition-colors group-hover:decoration-transparent">
                  Explore
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * House story
 * ------------------------------------------------------------------------- */

export function HouseStory() {
  return (
    <section aria-labelledby="house-title" className="grid lg:grid-cols-2">
      <div className="relative aspect-4/5 lg:aspect-auto lg:min-h-[48rem]">
        <Image
          src={editorial.atelier.src}
          alt={editorial.atelier.alt}
          fill
          sizes="(min-width: 64rem) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex items-center px-gutter py-section lg:px-16 xl:px-24">
        <div className="max-w-prose">
          <p className="text-label">The house</p>
          <h2 id="house-title" className="mt-4 font-display text-2xl">
            Made by hand, <br className="max-sm:hidden" />
            made to last
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-base text-ink-soft">
            <p>
              Every Atelier piece begins on a cutting table in Florence, where
              a small team of pattern makers, tailors and leather artisans work
              much as they did when the workshop opened its doors.
            </p>
            <p>
              We choose natural fibres and vegetable-tanned leathers, finish
              seams by hand and repair what we make, for as long as you wear it.
            </p>
          </div>
          <Link href="/about/craft" className="btn btn-secondary mt-10">
            Discover our craft
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
 * Client services
 * ------------------------------------------------------------------------- */

const services = [
  {
    title: "Complimentary shipping",
    body: "Free express delivery and returns on every order, in signature packaging.",
    link: { label: "Delivery details", href: "/services/shipping" },
  },
  {
    title: "Book an appointment",
    body: "Shop in person or by video with a client advisor at a time that suits you.",
    link: { label: "Book now", href: "/services/appointments" },
  },
  {
    title: "Personalisation",
    body: "Hot-stamped initials on leather goods and engraving on fine jewellery.",
    link: { label: "Learn more", href: "/services/personalisation" },
  },
  {
    title: "Care & repair",
    body: "Our workshop restores and repairs Atelier pieces for life.",
    link: { label: "Our promise", href: "/services/care" },
  },
];

export function ClientServices() {
  return (
    <section aria-labelledby="services-title" className="section">
      <div className="container-page">
        <h2 id="services-title" className="text-label">
          Atelier services
        </h2>
        <ul className="mt-8 grid border-t sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li
              key={service.title}
              className="flex flex-col gap-3 border-b py-8 sm:odd:pr-8 lg:border-b-0 lg:px-8 lg:first:pl-0 lg:last:pr-0 lg:not-first:border-l"
            >
              <h3 className="text-sm font-semibold">{service.title}</h3>
              <p className="flex-1 text-base text-ink-soft">{service.body}</p>
              <Link href={service.link.href} className="link self-start text-label">
                {service.link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
