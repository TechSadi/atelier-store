import Link from "next/link";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  kicker?: string;
  title: string;
  children?: ReactNode;
  action?: { label: string; href: string };
  align?: "center" | "split";
};

/**
 * Section title block. "center" for editorial moments, "split" puts the title
 * left and a "View all" style link right, for product rails.
 */
export function SectionHeading({
  id,
  kicker,
  title,
  children,
  action,
  align = "center",
}: SectionHeadingProps) {
  if (align === "split") {
    return (
      <div className="container-page mb-6 flex items-end justify-between gap-6 lg:mb-10">
        <div>
          {kicker ? <p className="text-meta">{kicker}</p> : null}
          <h2 id={id} className="mt-1 text-title">
            {title}
          </h2>
        </div>
        {action ? (
          <Link href={action.href} className="link text-label">
            {action.label}
          </Link>
        ) : null}
      </div>
    );
  }

  return (
    <div className="container-content mb-8 flex flex-col items-center gap-3 text-center lg:mb-12">
      {kicker ? <p className="text-label">{kicker}</p> : null}
      <h2 id={id} className="font-display text-2xl">
        {title}
      </h2>
      {children ? (
        <p className="max-w-prose text-base text-ink-soft">{children}</p>
      ) : null}
      {action ? (
        <Link href={action.href} className="link mt-2 text-label">
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}
