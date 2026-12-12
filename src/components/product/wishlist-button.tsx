"use client";

import { useState } from "react";
import { HeartIcon } from "@/components/icons";

/** Local-only toggle until wishlists are persisted per account. */
export function WishlistButton({ productName }: { productName: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      className="btn-icon"
      aria-pressed={saved}
      aria-label={`Save ${productName} to wishlist`}
      onClick={() => setSaved((value) => !value)}
    >
      <HeartIcon fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
