/**
 * VARIANT 2: Heading with underline + optional bullet list + paragraph left, image right
 */

import React from "react";
import type { GenericVariantProps } from "../types";
import { GenericDescription } from "../components/GenericDescription";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { isExternalGenericCtaLink } from "../utils/cta-link";

/** Tight halo (~5px past the rounded frame); drop-shadow follows image alpha. */
const ACCENT_EDGE_GLOW_FILTER = [
  "drop-shadow(0 0 4px color-mix(in oklch, var(--accent) 78%, transparent))",
  "drop-shadow(0 0 12px color-mix(in oklch, var(--accent) 42%, transparent))",
].join(" ");

export function GenericVariant2({ section, anchorId, onCtaClick, onFallbackCtaClick }: GenericVariantProps) {
  const displayFeatures = (section.features ?? []).slice(0, 4);
  const ctaLinkTrim = (section.ctaLink || "").trim();
  const isExternalCta = isExternalGenericCtaLink(ctaLinkTrim);
  const useHashFallback =
    ctaLinkTrim.startsWith("#") && typeof onFallbackCtaClick === "function";
  const bgUrl = (section.backgroundImageUrl || "").trim();
  const showCta = !section.hideCta;

  return (
    <section
      id={anchorId}
      className="w-full overflow-x-hidden py-8 md:py-10 mb-24 md:mb-32 lg:mb-40"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div
        className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X}`}
      >
        <div
          className={`grid items-center gap-8 md:gap-10 lg:items-start ${bgUrl ? "lg:grid-cols-2 lg:gap-20" : ""}`}
        >
          {/* Content side (left) */}
          <div className="order-2 lg:order-1">
            <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-4`}>
              {section.title}
            </h2>
            <div
              className="w-full h-1 mb-8"
              style={{ backgroundColor: "var(--accent)" }}
              aria-hidden
            />
            {displayFeatures.length > 0 && (
              <ul className="list-disc pl-6 mb-6 text-[var(--text)] space-y-2 text-base md:text-lg leading-relaxed opacity-90">
                {displayFeatures.map((feature) => (
                  <li key={feature.title}>{feature.title}</li>
                ))}
              </ul>
            )}
            <GenericDescription
              description={section.description}
              className="text-base md:text-lg text-[var(--text)] mb-8 leading-relaxed opacity-90"
            />
            {showCta && section.ctaType && typeof onCtaClick === "function" ? (
              <button
                type="button"
                onClick={() => onCtaClick(section)}
                className="inline-block cursor-pointer rounded-md px-6 py-3 font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-8 md:py-4 border-0"
                style={{ backgroundColor: "var(--accent)" }}
              >
                {section.ctaText}
              </button>
            ) : showCta && useHashFallback ? (
              <button
                type="button"
                onClick={() => onFallbackCtaClick?.(section)}
                className="inline-block cursor-pointer rounded-md px-6 py-3 font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-8 md:py-4 border-0"
                style={{ backgroundColor: "var(--accent)" }}
              >
                {section.ctaText}
              </button>
            ) : showCta ? (
              <a
                href={section.ctaLink || "#"}
                {...(isExternalCta
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="inline-block cursor-pointer rounded-md px-6 py-3 font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-8 md:py-4"
                style={{ backgroundColor: "var(--accent)" }}
              >
                {section.ctaText}
              </a>
            ) : null}
          </div>
          {bgUrl ? (
          <div className="order-1 lg:order-2 min-w-0 py-5 md:py-7 lg:py-0">
            <div
              className="relative mx-auto w-full max-h-[480px] px-1"
              style={{ filter: ACCENT_EDGE_GLOW_FILTER }}
            >
              {/* Extra wrapper: drop-shadow must not be clipped by overflow-hidden on the frame */}
              <div className="relative overflow-visible">
                <div
                  className="relative mx-auto w-full max-h-[480px] overflow-hidden rounded-2xl"
                  style={{
                    boxShadow: `0 0 0 1px color-mix(in oklch, var(--accent) 32%, transparent)`,
                  }}
                >
                <img
                  src={bgUrl}
                  alt={section.title}
                  className="relative z-0 block h-full w-full object-cover object-center"
                  loading="eager"
                  decoding="async"
                />
                {/* Soft accent on the photo — radial + linear, inside clip */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-[1] rounded-2xl opacity-[0.55] mix-blend-soft-light"
                  style={{
                    background: `
                    radial-gradient(ellipse 95% 95% at 50% 50%, transparent 52%, color-mix(in srgb, var(--accent) 35%, transparent) 100%),
                    linear-gradient(165deg, color-mix(in srgb, var(--accent) 18%, transparent) 0%, transparent 38%, transparent 62%, color-mix(in srgb, var(--accent) 15%, transparent) 100%)
                  `,
                  }}
                />
                </div>
              </div>
            </div>
          </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
