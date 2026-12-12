/**
 * Placeholder catalogue for the storefront.
 *
 * Static data until products and collections move into the database. Shapes
 * are kept close to what a real catalogue table would return so components
 * don't need to change when that happens.
 */

export type Media = {
  src: string;
  alt: string;
  /** How the image sits in a product tile: packshots float, lifestyle shots fill. */
  fit?: "contain" | "cover";
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  /** Price in whole US dollars. */
  price: number;
  image: Media;
  badge?: string;
  colours?: number;
};

export type Collection = {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  image: Media;
};

/** Build an Unsplash CDN URL. next/image resizes it per breakpoint. */
function unsplash(id: string, width = 1600) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
}

const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number) {
  return priceFormat.format(amount);
}

export function productHref(product: Product) {
  return `/products/${product.slug}`;
}

export function collectionHref(slug: string) {
  return `/collections/${slug}`;
}

/* ---------------------------------------------------------------------------
 * Editorial imagery
 * ------------------------------------------------------------------------- */

export const editorial = {
  heroWomen: {
    src: unsplash("1554412933-514a83d2f3c8", 2000),
    alt: "Model in a black ruffled coat and wide-brimmed hat against a red and white backdrop",
  },
  heroMen: {
    src: unsplash("1600091166971-7f9faad6c1e2", 2000),
    alt: "Checked dinner jacket with black silk bow tie on a mannequin",
  },
  women: {
    src: unsplash("1581044777550-4cfa60707c03"),
    alt: "Model in a voluminous pink polka-dot dress in a golden field",
  },
  men: {
    src: unsplash("1552374196-1ab2a1c593e8"),
    alt: "Model in a camel overcoat and white trousers seated on a wooden stool",
  },
  riviera: {
    src: unsplash("1496747611176-843222e1e57c", 2400),
    alt: "Floral wrap dress caught in the sea breeze, a woven bag in hand, on a seaside promenade",
  },
  giftStory: {
    src: unsplash("1539109136881-3be0616acf4b"),
    alt: "Model in a pale blue coat with a blush leather bag on a cathedral square",
  },
  atelier: {
    src: unsplash("1445205170230-053b83016050", 2000),
    alt: "Rail of knitwear and outerwear in warm, natural tones under soft lights",
  },
} satisfies Record<string, Media>;

/* ---------------------------------------------------------------------------
 * Collections
 * ------------------------------------------------------------------------- */

export const featuredCollections: Collection[] = [
  {
    slug: "tailoring",
    title: "Tailoring",
    kicker: "Men",
    description: "Sharp shoulders, soft construction. Suiting cut in Italian wool.",
    image: {
      src: unsplash("1617137968427-85924c800a22"),
      alt: "Man in a navy suit and brown leather shoes walking past a glass facade",
    },
  },
  {
    slug: "leather-goods",
    title: "Leather Goods",
    kicker: "Women",
    description: "Top handles and shoulder bags in grained calfskin, made to be carried for years.",
    image: {
      src: unsplash("1594223274512-ad4803739b7c"),
      alt: "Teal leather top-handle bag with a gold clasp beside reading glasses",
    },
  },
  {
    slug: "fine-jewellery",
    title: "Fine Jewellery",
    kicker: "Gifts",
    description: "Freshwater pearls, white gold and pavé settings for the moments that matter.",
    image: {
      src: unsplash("1515562141207-7a88fb7ce338"),
      alt: "Strand of pearls with a diamond clasp resting in a red jewellery box",
    },
  },
];

/* ---------------------------------------------------------------------------
 * Products
 * ------------------------------------------------------------------------- */

export const newArrivals: Product[] = [
  {
    id: "p-101",
    slug: "mira-satchel-grained-leather",
    name: "Mira satchel in grained leather",
    category: "Handbags",
    price: 2450,
    badge: "New",
    colours: 3,
    image: {
      src: unsplash("1605733513597-a8f8341084e6", 1200),
      alt: "Grey grained leather satchel with twin buckle straps",
      fit: "cover",
    },
  },
  {
    id: "p-102",
    slug: "silk-twill-bomber",
    name: "Silk twill bomber jacket",
    category: "Ready-to-wear",
    price: 3200,
    badge: "New",
    image: {
      src: unsplash("1591047139829-d91aecb6caea", 1200),
      alt: "Copper silk bomber jacket on a hanger",
      fit: "cover",
    },
  },
  {
    id: "p-103",
    slug: "round-metal-sunglasses",
    name: "Round metal sunglasses",
    category: "Eyewear",
    price: 520,
    colours: 2,
    image: {
      src: unsplash("1511499767150-a48a237f0083", 1200),
      alt: "Round gold-rimmed sunglasses with dark green lenses",
      fit: "cover",
    },
  },
  {
    id: "p-104",
    slug: "heart-pendant-white-gold",
    name: "Heart pendant in white gold",
    category: "Fine jewellery",
    price: 4800,
    badge: "Personalise",
    image: {
      src: unsplash("1588444837495-c6cfeb53f32d", 1200),
      alt: "Open heart pendant set with diamonds on a fine white gold chain",
      fit: "cover",
    },
  },
  {
    id: "p-105",
    slug: "cognac-leather-backpack",
    name: "Cognac leather backpack",
    category: "Bags",
    price: 2150,
    image: {
      src: unsplash("1622560480605-d83c853bc5c3", 1200),
      alt: "Cognac brown leather backpack with front zip pocket",
      fit: "cover",
    },
  },
  {
    id: "p-106",
    slug: "cotton-jersey-sweatshirt",
    name: "Cotton jersey sweatshirt",
    category: "Ready-to-wear",
    price: 890,
    colours: 4,
    image: {
      src: unsplash("1620799140408-edc6dcb6d633", 1200),
      alt: "White cotton crew-neck sweatshirt laid flat",
      fit: "cover",
    },
  },
  {
    id: "p-107",
    slug: "floral-brocade-pump-105",
    name: "Floral brocade pump 105",
    category: "Shoes",
    price: 1150,
    badge: "New",
    image: {
      src: unsplash("1543163521-1bf539c55dd2", 1200),
      alt: "Pair of blue floral brocade stiletto pumps on a pale blue set",
      fit: "cover",
    },
  },
  {
    id: "p-108",
    slug: "lambskin-biker-jacket",
    name: "Lambskin biker jacket",
    category: "Ready-to-wear",
    price: 5400,
    image: {
      src: unsplash("1551028719-00167b16eac5", 1200),
      alt: "Black lambskin biker jacket with silver zips",
      fit: "cover",
    },
  },
];

export const giftEdit: Product[] = [
  {
    id: "p-201",
    slug: "chain-hoop-earrings",
    name: "Chain hoop earrings",
    category: "Fine jewellery",
    price: 1350,
    image: {
      src: unsplash("1617038220319-276d3cfab638", 1200),
      alt: "Gold chain-link hoop earrings resting on a pebble",
      fit: "cover",
    },
  },
  {
    id: "p-202",
    slug: "pave-link-bracelet",
    name: "Pavé link bracelet",
    category: "Fine jewellery",
    price: 6200,
    image: {
      src: unsplash("1611591437281-460bfbe1220a", 1200),
      alt: "Rose gold bracelet of interlocking pavé links",
      fit: "cover",
    },
  },
  {
    id: "p-203",
    slug: "bifold-wallet-calfskin",
    name: "Bi-fold wallet in calfskin",
    category: "Small leather goods",
    price: 590,
    badge: "Personalise",
    image: {
      src: unsplash("1627123424574-724758594e93", 1200),
      alt: "Brown calfskin bi-fold wallet",
      fit: "cover",
    },
  },
  {
    id: "p-204",
    slug: "classic-36mm-watch",
    name: "Classic 36mm watch",
    category: "Watches",
    price: 2900,
    image: {
      src: unsplash("1524592094714-0f0654e20314", 1200),
      alt: "Minimal white-dial watch with a taupe leather strap held in a hand",
      fit: "cover",
    },
  },
  {
    id: "p-205",
    slug: "crochet-knit-poncho",
    name: "Crochet knit poncho",
    category: "Ready-to-wear",
    price: 1780,
    image: {
      src: unsplash("1434389677669-e08b4cac3105", 1200),
      alt: "Ivory crochet knit poncho with fringe hem on a wooden hanger",
      fit: "cover",
    },
  },
  {
    id: "p-206",
    slug: "woven-top-handle-bag",
    name: "Woven top handle bag",
    category: "Handbags",
    price: 2600,
    badge: "New",
    image: {
      src: unsplash("1590874103328-eac38a683ce7", 1200),
      alt: "Coral leather and woven wicker top-handle bag",
      fit: "cover",
    },
  },
  {
    id: "p-207",
    slug: "nylon-day-backpack",
    name: "Nylon day backpack",
    category: "Bags",
    price: 1250,
    colours: 2,
    image: {
      src: unsplash("1553062407-98eeb64c6a62", 1200),
      alt: "Navy nylon backpack standing on a pale floor",
      fit: "cover",
    },
  },
  {
    id: "p-208",
    slug: "leather-derby-shoe",
    name: "Leather derby shoe",
    category: "Shoes",
    price: 980,
    image: {
      src: unsplash("1614252235316-8c857d38b5f4", 1200),
      alt: "Close-up of a brown leather derby shoe with tan laces",
      fit: "cover",
    },
  },
];

/* ---------------------------------------------------------------------------
 * Navigation
 * ------------------------------------------------------------------------- */

export const primaryNav = [
  { label: "New In", href: "/collections/new-in" },
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "Handbags", href: "/collections/handbags" },
  { label: "Jewellery", href: "/collections/fine-jewellery" },
  { label: "Gifts", href: "/collections/gifts" },
];
