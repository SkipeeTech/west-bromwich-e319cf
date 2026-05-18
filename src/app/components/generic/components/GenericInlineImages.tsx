import React from "react";

export type InlineImageLabel = {
  imageUrl: string;
  label: string;
  description?: string;
  href?: string;
  ctaText?: string;
};

/**
 * Renders 1-N inline content images as a responsive row with optional labels.
 */
export function GenericInlineImages({
  images,
  labels,
  className = "",
  centered = false,
}: {
  images?: string[];
  labels?: InlineImageLabel[];
  className?: string;
  centered?: boolean;
}) {
  const items: InlineImageLabel[] =
    labels && labels.length > 0
      ? labels
      : (images ?? []).map((url) => ({ imageUrl: url, label: "" }));

  if (items.length === 0) return null;

  const cols =
    items.length === 1
      ? "grid-cols-1"
      : items.length === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div
      className={`grid items-stretch gap-6 ${cols} ${centered ? "mx-auto max-w-6xl" : ""} ${className}`}
      role="list"
    >
      {items.slice(0, 6).map((item, i) => (
        <div
          key={`${item.imageUrl}-${item.label}-${i}`}
          role="listitem"
          className={`flex h-full flex-col ${centered ? "items-center text-center" : ""}`}
        >
          <div className="w-full overflow-hidden rounded-lg border border-[var(--accent)]/30 bg-[var(--bg)]">
            <img
              src={item.imageUrl}
              alt={item.label || ""}
              className="block aspect-[4/3] h-auto w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          {item.label ? (
            <h3 className="m-0 mt-3 text-base font-semibold text-[var(--text)] md:text-lg">
              {item.label}
            </h3>
          ) : null}
          {item.description ? (
            <p className="m-0 mt-2 flex-1 text-sm leading-relaxed text-[var(--text)] opacity-90 md:text-base">
              {item.description}
            </p>
          ) : (
            <div className="flex-1" />
          )}
          {item.href ? (
            <a
              href={item.href}
              className="mt-auto inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2.5 pt-4 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90 sm:w-auto"
            >
              {item.ctaText || "Learn more"}
            </a>
          ) : null}
        </div>
      ))}
    </div>
  );
}
