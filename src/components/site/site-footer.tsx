import Link from "next/link";
import { NewsletterForm } from "./newsletter-form";

const columns = [
  {
    title: "Client services",
    links: [
      { label: "Contact us", href: "/services/contact" },
      { label: "Shipping & delivery", href: "/services/shipping" },
      { label: "Returns & exchanges", href: "/services/returns" },
      { label: "Book an appointment", href: "/services/appointments" },
      { label: "FAQ", href: "/services/faq" },
    ],
  },
  {
    title: "The house",
    links: [
      { label: "Our story", href: "/about" },
      { label: "Craftsmanship", href: "/about/craft" },
      { label: "Sustainability", href: "/about/sustainability" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/legal/privacy" },
      { label: "Terms of sale", href: "/legal/terms" },
      { label: "Cookie settings", href: "/legal/cookies" },
      { label: "Accessibility", href: "/legal/accessibility" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="container-page grid gap-12 py-section lg:grid-cols-12 lg:gap-10">
        <section aria-labelledby="newsletter-title" className="lg:col-span-5">
          <h2 id="newsletter-title" className="text-label">
            Sign up for Atelier updates
          </h2>
          <p className="mt-3 max-w-prose text-base text-ink-soft">
            Be the first to hear about new collections, exclusive events and
            private sales.
          </p>
          <div className="mt-6 max-w-md">
            <NewsletterForm />
          </div>
        </section>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7"
        >
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-label">{column.title}</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-quiet text-sm text-ink-soft">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="container-page flex flex-col items-center gap-4 pb-10 lg:pb-14">
        <p
          aria-hidden="true"
          className="wordmark text-[clamp(2.5rem,12vw,10rem)] leading-none select-none"
        >
          Atelier
        </p>
        <p className="text-meta">© 2026 Atelier. All rights reserved.</p>
      </div>
    </footer>
  );
}
