"use client";

import { useId, useState } from "react";

/**
 * Newsletter sign-up. There is no mailing-list backend yet, so a valid
 * submission only confirms on the client.
 */
export function NewsletterForm() {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <p role="status" className="text-base text-ink-soft">
        Thank you. You&rsquo;ll hear from us soon.
      </p>
    );
  }

  return (
    <form
      className="flex items-end gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="flex-1">
        <label htmlFor={`${id}-email`} className="text-meta">
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="name@example.com"
          className="field"
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Subscribe
      </button>
    </form>
  );
}
