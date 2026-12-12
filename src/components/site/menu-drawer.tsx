"use client";

import Link from "next/link";
import { useRef } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";

type NavItem = { label: string; href: string };

const secondaryNav: NavItem[] = [
  { label: "My account", href: "/account" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Book an appointment", href: "/services/appointments" },
  { label: "Client services", href: "/services" },
];

/**
 * Left-hand navigation drawer. A native modal <dialog> gives us the focus
 * trap, Escape-to-close and inert background for free.
 */
export function MenuDrawer({ items }: { items: NavItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        className="btn-icon w-auto grid-flow-col gap-2 px-3"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <MenuIcon />
        <span className="sr-only md:not-sr-only md:text-label">Menu</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        // A click on the ::backdrop lands on the <dialog> itself.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-full max-w-md bg-canvas p-0 text-ink shadow-overlay backdrop:bg-scrim -translate-x-full transition-[translate,overlay,display] transition-discrete duration-300 ease-luxe open:translate-x-0 starting:open:-translate-x-full"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-header items-center justify-between px-gutter">
            <span className="wordmark text-md">Atelier</span>
            <button
              type="button"
              className="btn-icon -mr-3"
              onClick={close}
              aria-label="Close menu"
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Primary" className="flex-1 overflow-y-auto px-gutter py-8">
            <ul className="flex flex-col gap-5">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="link-quiet font-display text-2xl"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="mt-12 flex flex-col gap-4 border-t pt-8">
              {secondaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="link-quiet text-sm text-ink-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="border-t px-gutter py-5 text-meta">
            Complimentary shipping and returns on every order.
          </p>
        </div>
      </dialog>
    </>
  );
}
