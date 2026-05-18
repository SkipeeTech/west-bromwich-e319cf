/**
 * Gallery grid — 3-column image grid (no carousel).
 */

import React from "react";
import { useSliderImagesData } from "../hooks/useSliderImagesData";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { getSectionStyleVars } from "../../../utils/section-tokens";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import type { SliderImagesVariantProps } from "../types";

export function SliderImagesVariant1({ siteData }: SliderImagesVariantProps) {
  const {
    sliderImages,
    sliderImagesSectionTitle,
    sliderImagesSectionSubtitle,
    sliderImagesSectionDescription,
  } = useSliderImagesData(siteData);

  if (sliderImages.length === 0) return null;

  const styleVars = getSectionStyleVars(siteData.sectionTokens?.sliderImages);

  return (
    <section
      id="slider-images"
      className={`w-full bg-[var(--bg)] py-12 md:py-16 mb-16 md:mb-24 ${CONTENT_PADDING_X}`}
      style={{ ...styleVars, background: "var(--bg)" }}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {(sliderImagesSectionTitle ||
          sliderImagesSectionSubtitle ||
          sliderImagesSectionDescription) && (
          <div className="mx-auto mb-10 max-w-3xl text-center">
            {sliderImagesSectionSubtitle ? (
              <p className="mb-2 font-[family-name:var(--font-family)] text-sm uppercase tracking-wider text-[var(--text)] opacity-80">
                {sliderImagesSectionSubtitle}
              </p>
            ) : null}
            {sliderImagesSectionTitle ? (
              <h2 className={`${SECTION_MAIN_TITLE_CLASS} m-0`}>
                {sliderImagesSectionTitle}
              </h2>
            ) : null}
            {sliderImagesSectionDescription ? (
              <p className="mt-4 text-base leading-relaxed text-[var(--text)] opacity-90 sm:text-lg">
                {sliderImagesSectionDescription}
              </p>
            ) : null}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sliderImages.map((item, index) => (
            <figure key={item.id ?? index} className="m-0 overflow-hidden rounded-lg">
              <img
                src={item.imageUrl}
                alt={item.caption || "Gallery image"}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              {item.caption ? (
                <figcaption className="bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--text)]">
                  {item.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
