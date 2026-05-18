/**
 * VARIANT 1: Full-bleed centered overlay hero (subpages + optional home layout).
 */

import React from "react";
import { useHeroData } from "../hooks/useHeroData";
import { HeroHeadline } from "../components/HeroHeadline";
import { HeroSubhead } from "../components/HeroSubhead";
import { HeroCTAs } from "../components/HeroCTAs";
import { SectionContainer } from "../../layouts/SectionContainer";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import { HeroSlideshowBackground } from "../components/HeroSlideshowBackground";
import type { HeroVariantProps } from "../types";

export function HeroVariant1({ siteData, Button }: HeroVariantProps) {
  const {
    headline,
    subhead,
    heroTagline,
    cta1,
    cta2,
    heroImageSrc,
    spacing,
    gridMaxWidth,
    microVariations,
    isSubpageHero,
    heroSlideshowEnabled,
    heroSlideshowImages,
    heroSlideshowIntervalMs,
  } = useHeroData(siteData);

  const slideshowActive =
    !isSubpageHero &&
    Array.isArray(heroSlideshowImages) &&
    heroSlideshowImages.length >= 2 &&
    heroSlideshowEnabled;

  const heroSectionTokens = siteData.sectionTokens?.hero || {};
  const heroStyleVars: React.CSSProperties = {
    "--bg": heroSectionTokens.backgroundColor || undefined,
    "--text": heroSectionTokens.textColor || undefined,
    "--font-family": heroSectionTokens.fontFamily || undefined,
    "--font-weight": heroSectionTokens.fontWeight
      ? String(heroSectionTokens.fontWeight)
      : undefined,
    "--accent": heroSectionTokens.primaryColor || undefined,
    "--accent2": heroSectionTokens.secondaryColor || undefined,
  } as React.CSSProperties;

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden !mb-0 !pt-0 !pb-0 max-md:min-h-0 md:min-h-[calc(100svh-var(--sk-fixed-header-height,4rem))]"
      style={{
        ...heroStyleVars,
        paddingTop: "0px",
      }}
    >
      <div className="relative z-0 w-full max-md:aspect-[16/10] md:absolute md:inset-0 md:aspect-auto">
        {slideshowActive ? (
          <HeroSlideshowBackground
            images={heroSlideshowImages}
            intervalMs={heroSlideshowIntervalMs}
            overlayClassName={isSubpageHero ? "bg-black/45" : "bg-black/35"}
          />
        ) : (
          <>
            <ResponsiveCmsImage
              src={heroImageSrc}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center"
              sizes="100vw"
              disableFadeIn
              fetchPriority="high"
              loading="eager"
              decoding="async"
            />
            <div
              className={`absolute inset-0 ${isSubpageHero ? "bg-black/45" : "bg-black/35"}`}
              aria-hidden
            />
          </>
        )}
      </div>

      <div className="absolute inset-0 z-10 flex items-center justify-center px-4 max-md:aspect-[16/10] sm:px-6 md:aspect-auto">
        <SectionContainer
          siteData={siteData}
          maxWidth={gridMaxWidth}
          background="transparent"
          marginBottom={false}
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center gap-4 py-0 text-center md:gap-5">
            <div className="flex flex-col gap-2 md:gap-2.5">
              <HeroHeadline
                headline={headline}
                spacing={spacing.sm}
                multiplier={1}
                sizePreset={isSubpageHero ? "overlay-subpage" : "overlay-home"}
              />
              {heroTagline ? (
                <HeroSubhead
                  subhead={heroTagline}
                  spacing={spacing.sm}
                  sizePreset="overlay-tagline"
                />
              ) : null}
              {subhead ? (
                <HeroSubhead subhead={subhead} sizePreset="overlay-body" />
              ) : null}
            </div>

            {!isSubpageHero ? (
              <div className="flex flex-col items-center gap-4 pt-1">
                <HeroCTAs
                  cta1={cta1}
                  cta2={cta2}
                  ctaOrder={microVariations.ctaOrder}
                  Button={Button}
                  siteData={siteData}
                />
              </div>
            ) : null}
          </div>
        </SectionContainer>
      </div>
    </section>
  );
}
