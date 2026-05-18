/**
 * Hook to extract and normalize hero data from siteData
 */

import { useLocation } from "react-router-dom";
import { getIndustryIcons } from "@/app/utils/industry-icons";
import { findPageByPath, isHomePath, normalizePagePath } from "@/app/utils/page-utils";
import { getHeroImageSrc } from "../utils/hero-utils";
import type { HeroData } from "../types";

export function useHeroData(siteData: any): HeroData {
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };

  const microVariations = siteData.microVariations || {
    textAlign: "left",
    ctaOrder: "primary-secondary",
    accentPosition: "top",
    mediaPosition: "left",
    emphasis: "balanced",
    imageLayout: "single",
  };

  const spacing = {
    xs: "6px",
    sm: "12px",
    md: "18px",
    lg: "24px",
    xl: "36px",
    xxl: "60px",
  };

  const gridMaxWidth = "1440px";
  const iconNames = getIndustryIcons(siteData.businessName || "");
  const location = useLocation();
  const currentPage = findPageByPath(siteData?.pages, location.pathname);
  const path = normalizePagePath(location.pathname);
  const isSubpageHero = Boolean(
    currentPage?.heroImageUrl && !isHomePath(path)
  );

  const cta1 =
    siteData.heroCtas?.[0]?.label ?? siteData.cta1 ?? siteData.ctaText ?? "Get Free Quote";
  const cta2 = siteData.heroCtas?.[1]?.label ?? siteData.cta2 ?? "Learn More";
  const heroBullets = Array.isArray(siteData.heroBullets)
    ? siteData.heroBullets.map((s: unknown) => String(s).trim()).filter(Boolean)
    : [];
  const trustItems =
    heroBullets.length > 0
      ? []
      : Array.isArray(siteData.trustItems)
        ? siteData.trustItems.map((s: unknown) => String(s).trim()).filter(Boolean)
        : [];
  const services = siteData.services || [];

  if (isSubpageHero && currentPage) {
    const firstGeneric = (siteData.genericSections ?? []).find(
      (s: { pageId?: string }) => s.pageId === currentPage.id
    );
    const heroTagline =
      typeof currentPage.heroSubtitle === "string"
        ? currentPage.heroSubtitle.trim()
        : "";
    const subhead =
      (typeof currentPage.heroDescription === "string" &&
        currentPage.heroDescription.trim()) ||
      (typeof firstGeneric?.description === "string" &&
        firstGeneric.description.trim()) ||
      siteData.subhead ||
      "Quality service you can trust";

    return {
      headline:
        currentPage.title ||
        siteData.headline ||
        siteData.businessName ||
        "Your Business",
      subhead,
      heroTagline,
      subtitle: siteData.location || siteData.subtitle || "",
      cta1,
      cta2,
      trustItems: [],
      heroBullets: [],
      services,
      heroImageSrc: getHeroImageSrc(currentPage.heroImageUrl),
      iconNames,
      spacing,
      gridMaxWidth,
      sectionIndices,
      microVariations,
      isSubpageHero: true,
    };
  }

  const headline =
    siteData.headline ||
    siteData.tagline ||
    `${siteData.businessName || "Your Business"}\nProfessional Services`;

  const heroDescriptionText =
    typeof siteData.heroDescription === "string"
      ? siteData.heroDescription.trim().slice(0, 400)
      : "";
  const subhead =
    heroDescriptionText || siteData.tagline || "Quality service you can trust";

  const subtitle = siteData.location || siteData.subtitle || "";
  const heroImageSrc = getHeroImageSrc(siteData.heroImageUrl);
  const heroSlideshowEnabled =
    siteData.heroSlideshowEnabled === true ||
    (Array.isArray(siteData.heroSlideshowImages) &&
      siteData.heroSlideshowImages.length >= 2);
  const heroSlideshowImages = Array.isArray(siteData.heroSlideshowImages)
    ? siteData.heroSlideshowImages
        .map((u: unknown) => getHeroImageSrc(String(u).trim()))
        .filter(Boolean)
    : [];
  const heroSlideshowIntervalMs =
    typeof siteData.heroSlideshowIntervalMs === "number" &&
    siteData.heroSlideshowIntervalMs >= 1000
      ? siteData.heroSlideshowIntervalMs
      : 2000;

  return {
    headline,
    subhead,
    heroTagline: "",
    subtitle,
    cta1,
    cta2,
    trustItems,
    heroBullets,
    services,
    heroImageSrc,
    heroSlideshowEnabled,
    heroSlideshowImages,
    heroSlideshowIntervalMs,
    iconNames,
    spacing,
    gridMaxWidth,
    sectionIndices,
    microVariations,
    isSubpageHero: false,
  };
}
