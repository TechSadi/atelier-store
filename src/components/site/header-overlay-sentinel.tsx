"use client";

import { useEffect, useRef } from "react";

/**
 * Place inside a `[data-header-overlay]` hero (which must be positioned).
 * While the hero's bottom edge is still below the header, the header stays
 * transparent; once it scrolls under, `html[data-header-solid]` is set and the
 * header turns solid. Cleans up on unmount so other pages get a solid header.
 */
export function HeaderOverlaySentinel() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sentinel = ref.current;
    if (!sentinel) return;
    const root = document.documentElement;
    const headerHeight =
      document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const scrolledPast =
          !entry.isIntersecting && entry.boundingClientRect.top < headerHeight;
        root.toggleAttribute("data-header-solid", scrolledPast);
      },
      { rootMargin: `-${headerHeight}px 0px 0px 0px` },
    );
    observer.observe(sentinel);

    return () => {
      observer.disconnect();
      root.removeAttribute("data-header-solid");
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
    />
  );
}
