"use client";

import { useRef, type ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons";

/**
 * Edge-to-edge horizontal product scroller. Touch and trackpads scroll it
 * natively; on pointer devices, arrow buttons page it by one viewport.
 */
export function ProductRail({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const scroller = useRef<HTMLUListElement>(null);

  const page = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.75, behavior: "smooth" });
  };

  return (
    <div className="group/rail relative">
      <ul
        ref={scroller}
        aria-label={label}
        className="scroll-x gap-0.5 scroll-smooth [&>li]:w-[72vw] sm:[&>li]:w-[44vw] lg:[&>li]:w-[30vw] xl:[&>li]:w-[24vw] 3xl:[&>li]:w-[20vw]"
      >
        {children}
      </ul>

      {(
        [
          [-1, "Previous products", "left-gutter rotate-180"],
          [1, "Next products", "right-gutter"],
        ] as const
      ).map(([direction, text, position]) => (
        <button
          key={direction}
          type="button"
          onClick={() => page(direction)}
          aria-label={text}
          className={`btn-icon absolute top-[calc(50%-3rem)] hidden bg-canvas opacity-0 transition-opacity group-hover/rail:opacity-100 focus-visible:opacity-100 pointer-fine:grid hover:bg-surface-strong ${position}`}
        >
          <ArrowRightIcon />
        </button>
      ))}
    </div>
  );
}
