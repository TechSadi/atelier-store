import Link from "next/link";
import { BagIcon, HeartIcon, SearchIcon, UserIcon } from "@/components/icons";
import { primaryNav } from "@/lib/catalog";
import { MenuDrawer } from "./menu-drawer";

export function AnnouncementBar() {
  return (
    <div className="bg-surface-strong">
      <p className="container-page flex h-announcement items-center justify-center text-center text-2xs tracking-label uppercase">
        Complimentary shipping &amp; returns
        <span className="hidden sm:inline">&nbsp;— on every order</span>
      </p>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container-page header-grid">
        <div className="-ml-3 flex items-center">
          <MenuDrawer items={primaryNav} />
          <Link href="/search" className="btn-icon" aria-label="Search">
            <SearchIcon />
          </Link>
        </div>

        <Link
          href="/"
          className="wordmark text-lg leading-none lg:text-2xl"
          aria-label="Atelier — home"
        >
          Atelier
        </Link>

        <div className="-mr-3 flex items-center">
          <Link
            href="/account"
            className="btn-icon max-sm:hidden"
            aria-label="Account"
          >
            <UserIcon />
          </Link>
          <Link
            href="/wishlist"
            className="btn-icon max-sm:hidden"
            aria-label="Wishlist"
          >
            <HeartIcon />
          </Link>
          <Link href="/bag" className="btn-icon relative" aria-label="Shopping bag, 0 items">
            <BagIcon />
            <span
              aria-hidden="true"
              className="absolute top-[calc(50%+0.25rem)] left-1/2 -translate-x-1/2 -translate-y-1/2 text-[0.5625rem] font-semibold leading-none"
            >
              0
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
