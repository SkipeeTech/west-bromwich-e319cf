/**
 * VARIANT 0: Hero-style with Background Image OR text + labeled tile row
 */

import React from "react";
import type { GenericVariantProps } from "../types";
import { GenericDescription } from "../components/GenericDescription";
import { GenericInlineImages } from "../components/GenericInlineImages";
import { SectionContainer } from "../../layouts/SectionContainer";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import { hasSiteLayout } from "../../../layout/resolve-section-layout";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { isExternalGenericCtaLink } from "../utils/cta-link";
import { GenericVideoEmbed } from "../components/GenericVideoEmbed";

export function GenericVariant0({
  section,
  anchorId,
  onCtaClick,
  onFallbackCtaClick,
}: GenericVariantProps) {
  const labeledTiles =
    Array.isArray(section.inlineImageLabels) && section.inlineImageLabels.length > 0
      ? section.inlineImageLabels
      : undefined;
  const hasTileRow = Boolean(labeledTiles?.length) || (section.inlineImages?.length ?? 0) > 0;
  const bgUrl = (section.backgroundImageUrl || "").trim();
  const useTextTileLayout = hasTileRow && !bgUrl;
  const useCompactTextLayout = !bgUrl && !hasTileRow;

  const ctaLinkTrim = (section.ctaLink || "").trim();
  const isExternalCta = isExternalGenericCtaLink(ctaLinkTrim);
  const useHashFallback =
    ctaLinkTrim.startsWith("#") && typeof onFallbackCtaClick === "function";
  const showCta = !section.hideCta;

  const ctaNode = showCta ? (
    section.ctaType && typeof onCtaClick === "function" ? (
      <button
        type="button"
        onClick={() => onCtaClick(section)}
        className="inline-block cursor-pointer rounded-md border-0 bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
      >
        {section.ctaText}
      </button>
    ) : useHashFallback ? (
      <button
        type="button"
        onClick={() => onFallbackCtaClick?.(section)}
        className="inline-block cursor-pointer rounded-md border-0 bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
      >
        {section.ctaText}
      </button>
    ) : (
      <a
        href={section.ctaLink || "#"}
        {...(isExternalCta ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="inline-block rounded-md bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
      >
        {section.ctaText}
      </a>
    )
  ) : null;

  if (useTextTileLayout || useCompactTextLayout) {
    return (
      <section
        id={anchorId}
        className={`mb-12 w-full bg-[var(--bg)] py-12 md:mb-16 md:py-16 ${CONTENT_PADDING_X}`}
      >
        <div
          className={`mx-auto w-full max-w-[1280px] ${useCompactTextLayout || useTextTileLayout ? "flex flex-col items-center text-center" : ""}`}
        >
          <h2
            className={`${SECTION_MAIN_TITLE_CLASS} mb-6 ${useCompactTextLayout || useTextTileLayout ? "" : "text-left"}`}
          >
            {section.title}
          </h2>
          <GenericDescription
            description={section.description}
            className={`max-w-3xl text-base leading-relaxed text-[var(--text)] opacity-90 sm:text-lg ${
              useCompactTextLayout || useTextTileLayout ? "mx-auto" : "mb-8 text-left"
            }`}
          />
          {section.mediaEmbedUrl ? (
            <GenericVideoEmbed embedUrl={section.mediaEmbedUrl} />
          ) : null}
          {useTextTileLayout ? (
            <GenericInlineImages
              labels={labeledTiles}
              images={section.inlineImages}
              centered
              className="mt-8"
            />
          ) : null}
          {ctaNode ? (
            <div className="mt-8 flex w-full shrink-0 justify-center">{ctaNode}</div>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section
      id={anchorId}
      className="relative mt-8 w-full overflow-hidden md:mt-0 min-h-[min(70svh,560px)] py-14 md:min-h-[min(65svh,600px)] md:py-16 xl:min-h-0 xl:py-20"
    >
      {bgUrl ? (
        <div className="absolute inset-0 z-0">
          <ResponsiveCmsImage
            src={bgUrl}
            alt=""
            className="h-full w-full object-cover"
            sizes="100vw"
            disableFadeIn
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-[var(--bg)]/50" />
        </div>
      ) : null}

      <SectionContainer
        siteData={{}}
        marginBottom={false}
        paddingClass="flex w-full flex-col items-center justify-center py-0"
      >
        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center gap-8 text-center md:max-w-4xl">
          <h2 className={SECTION_MAIN_TITLE_CLASS}>{section.title}</h2>
          <GenericDescription
            description={section.description}
            className="mx-auto w-full max-w-3xl text-base leading-relaxed text-[var(--text)] opacity-90 sm:text-lg"
          />
          {section.mediaEmbedUrl ? (
            <GenericVideoEmbed embedUrl={section.mediaEmbedUrl} />
          ) : null}
          {ctaNode ? (
            <div className="mt-2 flex w-full shrink-0 justify-center">{ctaNode}</div>
          ) : null}
        </div>
      </SectionContainer>
    </section>
  );
}
