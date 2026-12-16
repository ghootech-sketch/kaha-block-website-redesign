import ColorLandingLink from "@/components/ColorLandingLink";
import { BUSINESS_FACTS } from "@/lib/business-facts";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { dictionaries, isValidLocale, Locale } from "@/lib/dictionary";
import { constructPageMetadata } from "@/lib/metadata";
import { PRODUCT_KEY_TO_SLUG } from "@/lib/products-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { preload } from "react-dom";
import dynamic from "next/dynamic";
import { Reveal, RevealGroup } from "@/components/ScrollReveal";
import type { FactoryVideoData } from "@/components/FactoryVideoGallery";

const ClientLogoMarquee = dynamic(
  () => import("@/components/ClientLogoMarquee"),
  { ssr: true }
);

const FactoryVideoGallery = dynamic(
  () => import("@/components/FactoryVideoGallery"),
  { ssr: true }
);

const GoogleReviews = dynamic(
  () => import("@/components/GoogleReviews"),
  { ssr: true }
);
import JsonLd from "@/components/JsonLd";
import {
  ShieldCheck,
  Truck,
  ArrowRight,
  Phone,
  MessageSquare,
  Layers,
  Sparkles,
  Award,
  Factory,
  Calendar,
  CreditCard,
  Home as HomeIcon,
  Building2,
  Warehouse,
  Landmark,
  ChevronDown,
} from "lucide-react";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    return {};
  }
  return constructPageMetadata("home", lang as Locale);
}

// =============================================================================
// HERO MASTER VISUAL ASSETS
// Unified hero artworks: Desktop (landscape) and Mobile (portrait 9:16)
// =============================================================================
const HERO_MAIN_IMAGE = "/images/hero/hero-main.webp";
const HERO_MOBILE_IMAGE = "/images/hero/hero-mobile.webp";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }
  const currentLang = lang as Locale;
  const dict = dictionaries[currentLang];
  const homeDict = dict.home;

  const featuredKeys = [
    "truepave",
    "half",
    "hexagonal",
    "topiUskup",
    "kanstein",
  ] as const;

  const homepageVideos: FactoryVideoData[] = [
    {
      id: "prod-07",
      videoSrc: "/videos/factory/factory-production-07.mp4",
      posterSrc: "/images/factory/factory-production-07.webp",
      title: currentLang === "en" ? "Red Paving Block Production" : "Produksi Paving Block Merah",
      tag: currentLang === "en" ? "Red Paving" : "Paving Merah",
    },
    {
      id: "prod-23",
      videoSrc: "/videos/factory/factory-production-23.mp4",
      posterSrc: "/images/factory/factory-production-23.webp",
      title: currentLang === "en" ? "Red Paving Block Molding Cycle" : "Siklus Pencetakan Paving Block Merah",
      tag: currentLang === "en" ? "Red Paving" : "Paving Merah",
    },
    {
      id: "prod-12",
      videoSrc: "/videos/factory/factory-production-12.mp4",
      posterSrc: "/images/factory/factory-production-12.webp",
      title: currentLang === "en" ? "Production Operations" : "Operasional Produksi",
    },
  ];

  const common = { alt: "", fill: true, priority: true, className: "object-cover object-center" };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: HERO_MAIN_IMAGE });
  const { props: mobileProps } = getImageProps({ ...common, src: HERO_MOBILE_IMAGE });
  const mobileFallbackSrc = "/_next/image?url=%2Fimages%2Fhero%2Fhero-mobile.webp&w=750&q=75";
  const desktopFallbackSrc = "/_next/image?url=%2Fimages%2Fhero%2Fhero-main.webp&w=1920&q=75";

  // Early Responsive LCP Preload via React DOM Resource Preloading
  preload(mobileFallbackSrc, {
    as: "image",
    media: "(max-width: 767px)",
    imageSrcSet: mobileProps.srcSet,
    imageSizes: "100vw",
    fetchPriority: "high",
  });
  preload(desktopFallbackSrc, {
    as: "image",
    media: "(min-width: 768px)",
    imageSrcSet: desktopSrcSet,
    imageSizes: "100vw",
    fetchPriority: "high",
  });

  return (
    <>
      <JsonLd page="home" lang={currentLang} />

      <div className="flex flex-col min-h-screen bg-surface">
        {/* =========================================================================
            SECTION 1: HERO MASTER SECTION (Cinematic Industrial, Black + Gold)
           ========================================================================= */}
        <section
          id="hero-section"
          data-navbar-hero="true"
          aria-labelledby="hero-title"
          className="relative isolate overflow-hidden bg-dark min-h-[580px] sm:min-h-[620px] lg:min-h-[100svh] lg:h-auto flex flex-col justify-center pt-20 sm:pt-24 lg:pt-26 xl:pt-28 pb-6 sm:pb-8 lg:pb-6"
        >
          {/* =======================================================================
              RESPONSIVE HERO VISUAL SCENE
              Mobile (< 768px): hero-mobile.webp (9:16 portrait artwork)
              Desktop / Tablet (>= 768px): hero-main.webp (landscape artwork)
             ======================================================================= */}
          <div className="absolute inset-0 z-0 pointer-events-none select-none">
            <picture className="block w-full h-full">
              <source media="(min-width: 768px)" sizes="100vw" srcSet={desktopSrcSet} />
              <img
                alt={mobileProps.alt}
                aria-hidden="true"
                srcSet={mobileProps.srcSet}
                sizes="100vw"
                src={mobileFallbackSrc}
                fetchPriority="high"
                loading="eager"
                decoding="sync"
                style={mobileProps.style}
                className="object-cover object-center w-full h-full"
              />
            </picture>

            {/* Single subtle full-width hero dark overlay with low opacity for clean, uniform readability */}
            <div className="absolute inset-0 bg-black/35 pointer-events-none" />
          </div>

          {/* Main Centered Container - Left content constrained to ~40-45% of viewport */}
          <div className="max-w-[1500px] mx-auto px-6 sm:px-8 xl:px-12 relative z-20 w-full flex-1 flex flex-col justify-center">
            {/* LEFT COLUMN: Hero Eyebrow, Master Headline, Supporting Copy, CTAs, Specification Trust Rail, Category Rail */}
            <div className="w-full max-w-[620px] xl:max-w-[680px] flex flex-col justify-center">
              {/* 1. Eyebrow: Small uppercase Royal Gold, wide letter spacing, thin Gold horizontal line */}
              <div className="flex items-center space-x-3 mb-3 lg:mb-4">
                <span className="h-[1.5px] w-7 sm:w-9 bg-accent" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs lg:text-[13px] font-bold uppercase tracking-[0.22em] text-accent font-heading">
                  {currentLang === "id"
                    ? "KOKOH DI SETIAP LANGKAH"
                    : "SOLID AT EVERY STEP"}
                </span>
              </div>

              {/* 2. Master Headline: Exact 3-Line Compact High Impact Hierarchy */}
              <h1
                id="hero-title"
                className="text-4xl sm:text-5xl lg:text-[58px] xl:text-[68px] 2xl:text-[76px] font-black tracking-tight font-heading leading-[1.12] sm:leading-[0.92] lg:leading-[0.94] uppercase mb-4 lg:mb-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
              >
                <span className="block whitespace-normal sm:whitespace-nowrap">
                  {currentLang === "id" ? (
                    <span className="text-accent">SUPPLIER</span>
                  ) : (
                    <><span className="text-accent">PAVING</span>{" "}<span className="text-white">BLOCK</span></>
                  )}
                </span>
                <span className="block text-white whitespace-normal sm:whitespace-nowrap">
                  {currentLang === "id" ? "PAVING BLOCK" : "SUPPLIER"}
                </span>
                <span className="block text-white whitespace-normal sm:whitespace-nowrap">
                  {currentLang === "id" ? "JABODETABEK" : "GREATER JAKARTA"}
                </span>
              </h1>

              {/* 3. Supporting Narrative Copy: 2-3 lines on desktop, warm white */}
              <p className="text-sm sm:text-base lg:text-[16px] xl:text-[17px] text-slate-200/95 font-sans leading-[1.6] mb-5 lg:mb-6 max-w-[500px] xl:max-w-[540px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
                {homeDict.hero.description}
              </p>

              {/* 4. CTA Row: Horizontal on desktop, Royal Gold primary with arrow + dark secondary with Gold border */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-5 lg:mb-6">
                <a
                  id="hero-primary-cta"
                  href={getWhatsAppUrl("primary", "quick-quote", currentLang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-dark px-6 sm:px-7 h-[56px] lg:h-[60px] font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xs font-heading group"
                >
                  <Phone className="w-4 h-4 mr-2.5 text-dark fill-dark/20 flex-shrink-0" aria-hidden="true" />
                  <span>
                    {currentLang === "id"
                      ? "CEK HARGA & STOK"
                      : "CHECK PRICE & STOCK"}
                  </span>
                  <ArrowRight className="w-4 h-4 ml-2.5 text-dark group-hover:translate-x-1 transition-transform flex-shrink-0" aria-hidden="true" />
                </a>

                <Link
                  id="hero-secondary-cta"
                  href={`/${currentLang}/products`}
                  className="inline-flex items-center justify-center bg-black/30 hover:bg-white/10 text-white border border-accent hover:border-accent-hover px-5 sm:px-6 h-[56px] lg:h-[60px] font-bold text-xs sm:text-sm tracking-widest uppercase transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs group font-heading"
                >
                  <span>
                    {currentLang === "id"
                      ? "LIHAT PRODUK"
                      : "VIEW PRODUCTS"}
                  </span>
                  <ArrowRight className="w-4 h-4 ml-2.5 text-accent group-hover:translate-x-1 transition-transform flex-shrink-0" aria-hidden="true" />
                </Link>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300/90 font-sans mb-5 lg:mb-6 -mt-1">
                {currentLang === "id"
                  ? "Untuk pengecekan lebih cepat, cukup siapkan lokasi proyek + perkiraan luas area."
                  : "For a faster check, simply prepare your project location + estimated area."}
              </p>

              <nav aria-label={currentLang === "id" ? "Harga dan jasa pemasangan" : "Pricing and installation"} className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-white">
                <Link prefetch={false} href={`/${currentLang}/harga-paving-block`} className="underline underline-offset-4 hover:text-accent">{currentLang === "id" ? "Harga paving block per m²" : "Paving block price per m²"}</Link>
                <Link prefetch={false} href={`/${currentLang}/jasa-pemasangan-paving-block`} className="underline underline-offset-4 hover:text-accent">{currentLang === "id" ? "Jasa pasang & borongan" : "Installation services"}</Link>
                <Link prefetch={false} href={`/${currentLang}/projects/production`} className="underline underline-offset-4 hover:text-accent">{currentLang === "id" ? "Pabrik paving block di Cisauk" : "Cisauk paving block factory"}</Link>
              </nav>

              {/* 5. Trust / Fact Rail - Architectural Specification Strip Directly Below CTAs */}
              <div className="pt-3.5 lg:pt-4 pb-2.5 sm:pb-3 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-0 lg:flex lg:items-center lg:divide-x lg:divide-white/15">
                {/* Fact 1: Sejak 2015 */}
                <div className="flex items-center space-x-2.5 lg:pr-4 xl:pr-5">
                  <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent flex-shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                      {currentLang === "id" ? "SEJAK" : "ESTABLISHED"}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white font-heading">
                      2015
                    </div>
                  </div>
                </div>

                {/* Fact 2: Area Pabrik 9.080 m² */}
                <div className="flex items-center space-x-2.5 lg:px-4 xl:px-5">
                  <Factory className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent flex-shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                      {currentLang === "id" ? "AREA PABRIK" : "FACILITY SIZE"}
                    </div>
                    <Link
                      href={`/${currentLang}/projects/production`}
                      className="text-xs sm:text-sm font-bold text-white font-heading whitespace-nowrap hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                    >
                      {BUSINESS_FACTS.operations.facilityAreaDisplay}
                    </Link>
                  </div>
                </div>

                {/* Fact 3: Mutu Beton K-250 • K-300 • K-400 */}
                <div className="flex items-center space-x-2.5 lg:px-4 xl:px-5">
                  <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent flex-shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                      {currentLang === "id" ? "MUTU BETON" : "CONCRETE GRADE"}
                    </div>
                    <Link
                      href={`/${currentLang}/blog/mutu-beton-k250-k300-k400-paving-block`}
                      className="text-xs sm:text-sm font-bold text-white font-heading whitespace-nowrap hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                    >
                      K-250 • K-300 • K-400
                    </Link>
                  </div>
                </div>

                {/* Fact 4: Layanan Jabodetabek */}
                <div className="flex items-center space-x-2.5 lg:pl-4 xl:pl-5">
                  <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent flex-shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                      {currentLang === "id" ? "LAYANAN" : "SERVICE AREA"}
                    </div>
                    <Link
                      href={`/${currentLang}/area-layanan`}
                      className="text-xs sm:text-sm font-bold text-white font-heading hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                    >
                      {currentLang === "id" ? "Jabodetabek" : "Greater Jakarta"}
                    </Link>
                  </div>
                </div>
              </div>

              {/* 6. Product Category Rail: Small uppercase, muted white, Gold leading line */}
              <div className="pt-2 sm:pt-2.5 flex flex-wrap items-center gap-y-1 text-[11px] sm:text-xs font-heading tracking-wider uppercase text-slate-300/90">
                <span className="w-5 h-[1.5px] bg-accent mr-3 flex-shrink-0" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3.5 gap-y-1">
                  {[
                    { 
                      label: currentLang === "id" ? "PAVING BLOCK BATA / TRUEPAVE" : "TRUEPAVE / RECTANGULAR PAVING", 
                      href: `/${currentLang}/products` 
                    },
                    { 
                      label: currentLang === "id" ? "PAVING BLOCK TAHU / HALF" : "HALF / TAHU PAVING", 
                      href: `/${currentLang}/products` 
                    },
                  ].map((cat, idx, arr) => (
                    <span key={cat.label} className="inline-flex items-center">
                      <Link
                        href={cat.href}
                        className="hover:text-accent text-slate-300/90 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent py-0.5"
                      >
                        {cat.label}
                      </Link>
                      {idx < arr.length - 1 && (
                        <span className="text-white/20 mx-2 sm:mx-2.5 select-none" aria-hidden="true">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 1.5: CLIENT & PARTNER LOGO MARQUEE
           ========================================================================= */}
        <ClientLogoMarquee dict={homeDict.clientLogos} />

        {/* =========================================================================
            SECTION 2: TRUST & CAPABILITY STATS
           ========================================================================= */}
        <section
          id="trust-stats-section"
          aria-labelledby="stats-heading"
          className="py-16 sm:py-20 lg:py-24 bg-white border-b border-stone-200/40"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="stats-heading" className="sr-only">
              {homeDict.trustStats.heading}
            </h2>

            <RevealGroup>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 divide-y md:divide-y-0 md:divide-x divide-stone-200/60">
                {/* Stat 1: Since 2015 */}
                <Reveal
                  staggerIndex={0}
                  className="pt-8 md:pt-0 md:pl-8 lg:pl-12 first:pt-0 first:md:pl-0 flex flex-col"
                >
                  <div className="flex items-center space-x-3 mb-5">
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                    <Sparkles className="w-4 h-4 text-accent" aria-hidden="true" />
                  </div>
                  <div className="text-4xl sm:text-5xl lg:text-6xl font-light font-heading text-slate-900 mb-4 tracking-tight">
                    {homeDict.trustStats.sinceValue}
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-widest font-heading text-slate-900 mb-3">
                    {homeDict.trustStats.sinceTitle}
                  </h3>
                  <p className="text-sm text-slate-500 font-sans leading-relaxed max-w-sm">
                    {homeDict.trustStats.sinceDesc}
                  </p>
                </Reveal>

                {/* Stat 2: Facility Size 9.080 m2 */}
                <Reveal
                  staggerIndex={1}
                  className="pt-8 md:pt-0 md:pl-8 lg:pl-12 flex flex-col"
                >
                  <div className="flex items-center space-x-3 mb-5">
                    <span className="w-8 h-px bg-primary" aria-hidden="true" />
                    <Factory className="w-4 h-4 text-primary" aria-hidden="true" />
                  </div>
                  <div className="text-4xl sm:text-5xl lg:text-6xl font-light font-heading text-slate-900 mb-4 tracking-tight">
                    {homeDict.trustStats.facilityValue}
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-widest font-heading text-slate-900 mb-3">
                    {homeDict.trustStats.facilityTitle}
                  </h3>
                  <p className="text-sm text-slate-500 font-sans leading-relaxed max-w-sm">
                    {homeDict.trustStats.facilityDesc}
                  </p>
                </Reveal>

                {/* Stat 3: Quality Options */}
                <Reveal
                  staggerIndex={2}
                  className="pt-8 md:pt-0 md:pl-8 lg:pl-12 flex flex-col"
                >
                  <div className="flex items-center space-x-3 mb-5">
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                    <Award className="w-4 h-4 text-accent" aria-hidden="true" />
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-light font-heading text-slate-900 mb-4 tracking-tight">
                    {homeDict.trustStats.qualityValue}
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-widest font-heading text-slate-900 mb-3">
                    {homeDict.trustStats.qualityTitle}
                  </h3>
                  <p className="text-sm text-slate-500 font-sans leading-relaxed max-w-sm">
                    {homeDict.trustStats.qualityDesc}
                  </p>
                </Reveal>
              </div>
            </RevealGroup>
          </div>
        </section>

        {/* =========================================================================
            SECTION 2.5: FACTORY PRODUCTION VIDEOS
           ========================================================================= */}
        <FactoryVideoGallery
          title={homeDict.factoryVideos.title}
          subtitle={homeDict.factoryVideos.subtitle}
          playLabelPrefix={homeDict.factoryVideos.playLabel}
          videos={homepageVideos}
          variant="premium"
        />

        {/* View More Production Videos CTA */}
        <div className="bg-dark pb-12 sm:pb-16 -mt-4 sm:-mt-6 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href={`/${currentLang}/projects/production#production-videos`}
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3 rounded-xl font-bold text-sm sm:text-base transition-all duration-200 cursor-pointer min-h-[44px] bg-stone-800 hover:bg-stone-700 text-white border border-stone-700 hover:border-accent/60 font-heading shadow-xs hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>
                {currentLang === "en"
                  ? "View More Production Videos"
                  : "Lihat Pabrik & Video Produksi Paving Block"}
              </span>
              <ArrowRight className="w-4 h-4 text-accent" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* =========================================================================
            SECTION 3: FEATURED PRODUCTS PREVIEW (5 Product Cards Balanced Grid)
           ========================================================================= */}
        <section
          id="featured-products-section"
          aria-labelledby="featured-heading"
          className="py-16 sm:py-20 lg:py-28 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealGroup>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
                <div className="max-w-2xl">
                  <Reveal delay={0}>
                    <div className="flex items-center space-x-3 mb-4">
                      <span className="w-8 h-px bg-accent" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 font-heading">
                        {homeDict.featuredProducts.eyebrow}
                      </span>
                    </div>
                  </Reveal>
                  <Reveal delay={0.08}>
                    <h2
                      id="featured-heading"
                      className="text-3xl md:text-4xl lg:text-5xl font-light font-heading text-slate-900 tracking-tight"
                    >
                      {homeDict.featuredProducts.title}
                    </h2>
                  </Reveal>
                  <Reveal delay={0.16}>
                    <p className="text-base text-slate-500 font-sans mt-4 max-w-xl leading-relaxed">
                      {homeDict.featuredProducts.subtitle}
                    </p>
                  </Reveal>
                </div>
                
                <Reveal delay={0.24} className="hidden md:block">
                  <Link
                    id="view-all-products-btn"
                    href={`/${currentLang}/products`}
                    className="inline-flex items-center justify-center bg-dark hover:bg-slate-800 text-white px-6 py-3 font-bold text-xs uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {homeDict.featuredProducts.viewAll}
                    <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                  </Link>
                </Reveal>
              </div>

              {/* Balanced 5 Product Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-12">
                {featuredKeys.map((key, index) => {
                  const product = dict.products.items[key];
                  const productSlug = PRODUCT_KEY_TO_SLUG[key];
                  const productDetailUrl = productSlug
                    ? `/${currentLang}/products/${productSlug}`
                    : `/${currentLang}/products`;
                  const colSpanClass =
                    index === 3
                      ? "lg:col-span-2 lg:col-start-2"
                      : "lg:col-span-2";

                  return (
                    <Reveal
                      key={key}
                      staggerIndex={index}
                      baseDelay={0.24}
                      className={`${colSpanClass} group flex flex-col h-full`}
                    >
                      {/* Visual Image */}
                      <Link
                        href={productDetailUrl}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 mb-5 flex items-center justify-center block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                      >
                        <Image
                          src={product.image}
                          alt={`${dict.products.imageAltPrefix} ${product.name}`}
                          fill
                          loading="lazy"
                          fetchPriority="low"
                          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                          className="object-contain p-4 sm:p-6 group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        {/* Elegant Mutu Badge */}
                        <div className="absolute top-4 right-4 bg-accent text-dark px-3 py-1.5 text-[10px] uppercase tracking-widest font-heading font-bold shadow-sm">
                          {product.badge}
                        </div>
                      </Link>

                      {/* Content Area - Minimal */}
                      <div className="flex flex-col flex-grow">
                        <div className="flex items-center space-x-2 mb-3">
                          <span className="w-4 h-px bg-accent" aria-hidden="true" />
                          <h3 className="text-xl font-medium font-heading text-slate-900">
                            <Link
                              href={productDetailUrl}
                              className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                            >
                              {product.name}
                            </Link>
                          </h3>
                        </div>
                        <ul className="space-y-2 text-xs text-slate-500 font-sans mb-6 pl-6 border-l border-stone-200 ml-2">
                          {product.quickSpecs?.slice(0, 3).map((spec, i) => (
                            <li key={i}>{spec}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Card Action Link */}
                      <div className="mt-auto pl-6 ml-2">
                        <Link
                          href={productDetailUrl}
                          className="inline-flex items-center text-[10px] uppercase tracking-widest font-bold text-slate-900 hover:text-primary transition-colors group/link focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                        >
                          <span className="border-b border-slate-900 group-hover/link:border-primary pb-0.5">{homeDict.featuredProducts.viewSpecs}</span>
                          <ArrowRight className="w-3 h-3 ml-2 transform group-hover/link:translate-x-1 transition-transform" aria-hidden="true" />
                        </Link>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              {/* Mobile CTA */}
              <Reveal delay={0.64} className="mt-12 text-center md:hidden">
                <Link
                  href={`/${currentLang}/products`}
                  className="inline-flex items-center justify-center bg-dark hover:bg-slate-800 text-white w-full py-4 font-bold text-xs uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {homeDict.featuredProducts.viewAll}
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Reveal>
            </RevealGroup>
          </div>
        </section>

        <ColorLandingLink lang={currentLang} />

        {/* =========================================================================
            SECTION 3.2: PRICING & PROJECT ESTIMATION CONVERSION BLOCK
           ========================================================================= */}
        <section
          id="pricing-conversion-section"
          aria-labelledby="pricing-heading"
          className="bg-dark text-white py-16 sm:py-20 lg:py-24 border-b border-stone-800 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-accent" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <RevealGroup>
              <Reveal delay={0}>
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <span className="w-8 h-px bg-accent" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent font-heading">
                    {homeDict.pricingConversion.eyebrow}
                  </span>
                  <span className="w-8 h-px bg-accent" aria-hidden="true" />
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h2
                  id="pricing-heading"
                  className="text-3xl sm:text-4xl md:text-5xl font-light font-heading text-white tracking-tight mb-4"
                >
                  {homeDict.pricingConversion.title}
                </h2>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="text-base sm:text-lg text-slate-300 font-sans max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
                  {homeDict.pricingConversion.subtitle}
                </p>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto mb-6">
                  <a
                    href={getWhatsAppUrl("primary", "pricing", currentLang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-bold text-sm sm:text-base transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-heading tracking-wide uppercase min-h-[48px]"
                  >
                    <Phone className="w-4 h-4 mr-2.5" aria-hidden="true" />
                    <span>{homeDict.pricingConversion.primaryCta}</span>
                  </a>

                  <a
                    href={getWhatsAppUrl("secondary", "project-estimate", currentLang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent hover:bg-white/5 text-white px-8 py-4 rounded-xl font-bold text-sm sm:text-base border border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white font-heading tracking-wide uppercase min-h-[48px]"
                  >
                    <MessageSquare className="w-4 h-4 mr-2.5 text-accent" aria-hidden="true" />
                    <span>{homeDict.pricingConversion.secondaryCta}</span>
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.32}>
                <p className="text-xs text-slate-400 font-sans italic max-w-xl mx-auto">
                  {homeDict.pricingConversion.disclaimer}
                </p>
                <Link
                  href={"/" + currentLang + "/harga-paving-block"}
                  className="mt-4 inline-flex items-center text-sm font-bold text-accent hover:text-white transition-colors"
                >
                  <span>
                    {currentLang === "id"
                      ? "Harga Paving Block per Meter & Satuan"
                      : "Paving Block Price per m² & Unit"}
                  </span>
                  <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                </Link>
              </Reveal>
            </RevealGroup>
          </div>
        </section>

        {/* =========================================================================
            SECTION 3.5: SOLUSI BERDASARKAN KEBUTUHAN AREA (4 Categories)
           ========================================================================= */}
        <section
          id="solutions-by-area-section"
          aria-labelledby="solutions-heading"
          className="py-16 sm:py-20 lg:py-28 bg-surface border-b border-stone-200/40"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealGroup>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                <div className="max-w-2xl">
                  <Reveal delay={0}>
                    <div className="flex items-center space-x-3 mb-4">
                      <span className="w-8 h-px bg-accent" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 font-heading">
                        {homeDict.solutionsByArea.eyebrow}
                      </span>
                    </div>
                  </Reveal>
                  <Reveal delay={0.08}>
                    <h2
                      id="solutions-heading"
                      className="text-3xl md:text-4xl lg:text-5xl font-light font-heading text-slate-900 tracking-tight"
                    >
                      {homeDict.solutionsByArea.title}
                    </h2>
                  </Reveal>
                </div>
                <Reveal delay={0.16} className="max-w-md">
                  <p className="text-sm text-slate-500 font-sans leading-relaxed">
                    {homeDict.solutionsByArea.subtitle}
                  </p>
                </Reveal>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mb-16">
                {homeDict.solutionsByArea.items.map((item, index) => {
                  let AreaIcon = HomeIcon;
                  if (item.id === "commercial") AreaIcon = Building2;
                  if (item.id === "industrial") AreaIcon = Warehouse;
                  if (item.id === "public") AreaIcon = Landmark;

                  return (
                    <Reveal
                      key={item.id}
                      staggerIndex={index}
                      baseDelay={0.24}
                      className="group flex flex-col pt-8 border-t border-stone-300 hover:border-slate-900 transition-colors duration-300"
                    >
                      <div className="mb-6 flex justify-between items-center">
                        <AreaIcon className="w-6 h-6 text-slate-400 group-hover:text-slate-900 transition-colors" aria-hidden="true" />
                        <span className="text-[10px] font-bold text-slate-400 font-mono">0{index + 1}</span>
                      </div>
                      <h3 className="text-xl font-medium font-heading text-slate-900 mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-500 font-sans leading-relaxed mb-8 flex-grow">
                        {item.desc}
                      </p>

                      <Link
                        href={item.id === "industrial" ? `/${currentLang}/blog/paving-block-parkir-pergudangan-kawasan-industri` : item.href}
                        className="inline-flex items-center text-[11px] uppercase tracking-widest font-bold text-slate-900 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent mt-auto"
                      >
                        <span className="border-b border-transparent group-hover:border-primary pb-0.5">
                          {item.id === "industrial" ? (currentLang === "id" ? "Panduan Perkerasan Industri" : "Industrial Paving Guide") : item.linkText}
                        </span>
                        <ArrowRight className="w-3 h-3 ml-2 transform group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                      </Link>
                    </Reveal>
                  );
                })}
              </div>

              <Reveal delay={0.56} className="border-t border-stone-200 pt-8 flex items-center justify-center space-x-3">
                <span className="w-4 h-px bg-slate-300" aria-hidden="true" />
                <p className="text-xs text-slate-500 font-sans tracking-wide">
                  <span className="font-bold text-slate-900 uppercase">
                    {currentLang === "id" ? "Catatan:" : "Note:"}{" "}
                  </span>
                  {homeDict.solutionsByArea.consultNote}
                </p>
                <span className="w-4 h-px bg-slate-300" aria-hidden="true" />
              </Reveal>
            </RevealGroup>
          </div>
        </section>

        {/* =========================================================================
            SECTION 4: INSTALLATION SERVICES (Supply & Install Package)
           ========================================================================= */}
        <section
          id="installation-services-section"
          aria-labelledby="installation-heading"
          className="py-16 sm:py-20 lg:py-28 bg-dark text-white border-t border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealGroup>
              <div className="flex flex-col md:flex-row justify-between mb-16 lg:mb-20 gap-10">
                <div className="max-w-xl">
                  <Reveal delay={0}>
                    <div className="flex items-center space-x-3 mb-6">
                      <span className="w-8 h-px bg-accent" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent font-heading">
                        {homeDict.installation.eyebrow}
                      </span>
                    </div>
                  </Reveal>
                  <Reveal delay={0.08}>
                    <h2
                      id="installation-heading"
                      className="text-3xl md:text-4xl lg:text-5xl font-light font-heading text-white tracking-tight leading-tight mb-6"
                    >
                      {homeDict.installation.title}
                    </h2>
                  </Reveal>
                  <Reveal delay={0.16}>
                    <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed">
                      {homeDict.installation.subtitle}
                    </p>
                  </Reveal>
                </div>

                <div className="max-w-md flex flex-col justify-end">
                  <div className="grid grid-cols-1 gap-8">
                    {/* Point 1: Integrated Package */}
                    <Reveal staggerIndex={0} baseDelay={0.24}>
                      <h3 className="text-lg font-medium font-heading text-white mb-2 flex items-center">
                        <Layers className="w-4 h-4 text-accent mr-3" aria-hidden="true" />
                        {homeDict.installation.point1Title}
                      </h3>
                      <p className="text-sm text-slate-400 font-sans leading-relaxed pl-7">
                        {homeDict.installation.point1Desc}
                      </p>
                    </Reveal>
                    {/* Point 2: From Raw Land to Neat Completion */}
                    <Reveal staggerIndex={1} baseDelay={0.24}>
                      <h3 className="text-lg font-medium font-heading text-white mb-2 flex items-center">
                        <ShieldCheck className="w-4 h-4 text-accent mr-3" aria-hidden="true" />
                        {homeDict.installation.point2Title}
                      </h3>
                      <p className="text-sm text-slate-400 font-sans leading-relaxed pl-7">
                        {homeDict.installation.point2Desc}
                      </p>
                    </Reveal>
                    {/* Point 3: Jabodetabek Coverage */}
                    <Reveal staggerIndex={2} baseDelay={0.24}>
                      <h3 className="text-lg font-medium font-heading text-white mb-2 flex items-center">
                        <Truck className="w-4 h-4 text-accent mr-3" aria-hidden="true" />
                        {homeDict.installation.point3Title}
                      </h3>
                      <p className="text-sm text-slate-400 font-sans leading-relaxed pl-7">
                        {homeDict.installation.point3Desc}
                      </p>
                    </Reveal>
                  </div>
                </div>
              </div>

              {/* Workflow Banner */}
              <Reveal
                delay={0.48}
                className="bg-black/60 border border-white/10 rounded-none p-8 sm:p-12 lg:p-16 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-2 h-full bg-accent" aria-hidden="true" />
                <div className="relative z-10">
                  <div className="mb-12">
                    <h3 className="text-2xl lg:text-3xl font-light font-heading text-white mb-3">
                      {homeDict.installation.workflowTitle}
                    </h3>
                    <p className="text-sm text-slate-400 font-sans max-w-2xl">
                      {homeDict.installation.workflowSubtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
                    {/* Step 1 */}
                    <div className="pt-6 sm:pt-0 sm:pl-6 lg:pl-8 first:pt-0 first:sm:pl-0 flex flex-col">
                      <span className="text-xs font-mono text-accent font-bold block mb-4">01</span>
                      <h4 className="text-base font-medium font-heading text-white mb-3">
                        {homeDict.installation.step1Title}
                      </h4>
                      <p className="text-xs text-slate-400 font-sans leading-relaxed flex-grow">
                        {homeDict.installation.step1Desc}
                      </p>
                    </div>

                    {/* Step 2 */}
                    <div className="pt-6 sm:pt-0 sm:pl-6 lg:pl-8 flex flex-col">
                      <span className="text-xs font-mono text-accent font-bold block mb-4">02</span>
                      <h4 className="text-base font-medium font-heading text-white mb-3">
                        {homeDict.installation.step2Title}
                      </h4>
                      <p className="text-xs text-slate-400 font-sans leading-relaxed flex-grow">
                        {homeDict.installation.step2Desc}
                      </p>
                    </div>

                    {/* Step 3 */}
                    <div className="pt-6 sm:pt-0 sm:pl-6 lg:pl-8 flex flex-col">
                      <span className="text-xs font-mono text-accent font-bold block mb-4">03</span>
                      <h4 className="text-base font-medium font-heading text-white mb-3">
                        {homeDict.installation.step3Title}
                      </h4>
                      <p className="text-xs text-slate-400 font-sans leading-relaxed flex-grow">
                        {homeDict.installation.step3Desc}
                      </p>
                    </div>

                    {/* Step 4 */}
                    <div className="pt-6 sm:pt-0 sm:pl-6 lg:pl-8 flex flex-col">
                      <span className="text-xs font-mono text-accent font-bold block mb-4">04</span>
                      <h4 className="text-base font-medium font-heading text-white mb-3">
                        {homeDict.installation.step4Title}
                      </h4>
                      <p className="text-xs text-slate-400 font-sans leading-relaxed flex-grow">
                        {homeDict.installation.step4Desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-bold font-heading uppercase tracking-wider">
                      <Link
                        href={`/${currentLang}/jasa-pemasangan-paving-block`}
                        className="inline-flex items-center text-accent hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent min-h-[36px]"
                      >
                        <span>{currentLang === "id" ? "Jasa Pasang Paving Block" : "Paving Installation Services"}</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5" aria-hidden="true" />
                      </Link>
                      <span className="text-white/20 hidden sm:inline" aria-hidden="true">|</span>
                      <Link
                        href={`/${currentLang}/area-layanan`}
                        className="inline-flex items-center text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent min-h-[36px]"
                      >
                        <span>{currentLang === "id" ? "Lihat Area Layanan" : "View Service Areas"}</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5" aria-hidden="true" />
                      </Link>
                      {[{ slug: "tangerang", name: "Tangerang" }, { slug: "depok", name: "Depok" }, { slug: "jakarta", name: "Jakarta" }, { slug: "bekasi", name: "Bekasi" }, { slug: "bogor", name: "Bogor" }].map((area) => (
                        <Link key={area.slug} href={`/${currentLang}/area-layanan/${area.slug}`} className="inline-flex items-center min-h-[36px] text-slate-300 hover:text-white underline underline-offset-4">
                          {currentLang === "id" ? `Paving Block ${area.name}` : `Paving blocks for ${area.name}`}
                        </Link>
                      ))}
                    </div>
                    <a
                      id="installation-consult-btn"
                      href={getWhatsAppUrl("secondary", "installation", currentLang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent min-h-[44px]"
                    >
                      <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
                      {homeDict.installation.cta}
                    </a>
                  </div>
                </div>
              </Reveal>
            </RevealGroup>
          </div>
        </section>

        {/* =========================================================================
            SECTION 5: HOW TO ORDER (4 Structured Steps)
           ========================================================================= */}
        <section
          id="ordering-process-section"
          aria-labelledby="ordering-heading"
          className="py-16 sm:py-20 lg:py-28 bg-white border-t border-stone-200/40"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealGroup>
              <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
                <Reveal delay={0}>
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 font-heading">
                      {homeDict.ordering.eyebrow}
                    </span>
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                  </div>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2
                    id="ordering-heading"
                    className="text-3xl md:text-4xl lg:text-5xl font-light font-heading text-slate-900 tracking-tight"
                  >
                    {homeDict.ordering.title}
                  </h2>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="text-sm sm:text-base text-slate-500 font-sans mt-4 max-w-xl mx-auto leading-relaxed">
                    {homeDict.ordering.subtitle}
                  </p>
                </Reveal>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 relative">
                <div className="hidden lg:block absolute top-4 left-[10%] right-[10%] h-[1px] bg-stone-200" aria-hidden="true" />
                
                {/* Step 1 */}
                <Reveal
                  staggerIndex={0}
                  baseDelay={0.24}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="w-8 h-8 rounded-full bg-white border border-accent text-accent font-mono text-xs font-bold flex items-center justify-center mb-6 relative z-10 group-hover:bg-accent group-hover:text-dark transition-colors duration-300">
                    {homeDict.ordering.step1Number}
                  </div>
                  <h3 className="text-base font-bold font-heading text-slate-900 mb-3">
                    {homeDict.ordering.step1Title}
                  </h3>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed max-w-xs">
                    {homeDict.ordering.step1Desc}
                  </p>
                </Reveal>

                {/* Step 2 */}
                <Reveal
                  staggerIndex={1}
                  baseDelay={0.24}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="w-8 h-8 rounded-full bg-white border border-accent text-accent font-mono text-xs font-bold flex items-center justify-center mb-6 relative z-10 group-hover:bg-accent group-hover:text-dark transition-colors duration-300">
                    {homeDict.ordering.step2Number}
                  </div>
                  <h3 className="text-base font-bold font-heading text-slate-900 mb-3">
                    {homeDict.ordering.step2Title}
                  </h3>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed max-w-xs">
                    {homeDict.ordering.step2Desc}
                  </p>
                </Reveal>

                {/* Step 3 */}
                <Reveal
                  staggerIndex={2}
                  baseDelay={0.24}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="w-8 h-8 rounded-full bg-white border border-accent text-accent font-mono text-xs font-bold flex items-center justify-center mb-6 relative z-10 group-hover:bg-accent group-hover:text-dark transition-colors duration-300">
                    {homeDict.ordering.step3Number}
                  </div>
                  <h3 className="text-base font-bold font-heading text-slate-900 mb-3">
                    {homeDict.ordering.step3Title}
                  </h3>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed max-w-xs">
                    {homeDict.ordering.step3Desc}
                  </p>
                </Reveal>

                {/* Step 4 */}
                <Reveal
                  staggerIndex={3}
                  baseDelay={0.24}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="w-8 h-8 rounded-full bg-white border border-accent text-accent font-mono text-xs font-bold flex items-center justify-center mb-6 relative z-10 group-hover:bg-accent group-hover:text-dark transition-colors duration-300">
                    {homeDict.ordering.step4Number}
                  </div>
                  <h3 className="text-base font-bold font-heading text-slate-900 mb-3">
                    {homeDict.ordering.step4Title}
                  </h3>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed max-w-xs">
                    {homeDict.ordering.step4Desc}
                  </p>
                </Reveal>
              </div>
            </RevealGroup>
          </div>
        </section>

        {/* =========================================================================
            SECTION 6: GALLERY PREVIEW (3 Documentation Cards with bilingual captions)
           ========================================================================= */}
        <section
          id="gallery-preview-section"
          aria-labelledby="gallery-heading"
          className="py-20 sm:py-24 lg:py-36 bg-surface border-t border-stone-200/40"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealGroup>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
                <div className="max-w-2xl">
                  <Reveal delay={0}>
                    <div className="flex items-center space-x-3 mb-4">
                      <span className="w-8 h-px bg-accent" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 font-heading">
                        {homeDict.gallery.eyebrow}
                      </span>
                    </div>
                  </Reveal>
                  <Reveal delay={0.08}>
                    <h2
                      id="gallery-heading"
                      className="text-3xl md:text-4xl lg:text-5xl font-light font-heading text-slate-900 tracking-tight"
                    >
                      {homeDict.gallery.title}
                    </h2>
                  </Reveal>
                  <Reveal delay={0.16}>
                    <p className="text-base text-slate-500 font-sans mt-4 max-w-xl leading-relaxed">
                      {homeDict.gallery.subtitle}
                    </p>
                  </Reveal>
                </div>
                
                <Reveal delay={0.24} className="hidden md:block">
                  <Link
                    id="view-gallery-btn"
                    href={`/${currentLang}/projects`}
                    className="inline-flex items-center justify-center bg-dark hover:bg-slate-800 text-white px-6 py-3 font-bold text-xs uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {homeDict.gallery.cta}
                    <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                  </Link>
                </Reveal>
              </div>

              {/* 3 Documentation Images without card borders */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                {/* Card 1: Produk */}
                <Reveal
                  staggerIndex={0}
                  baseDelay={0.24}
                  className="flex flex-col group"
                >
                  <div className="w-full aspect-[3/2] relative overflow-hidden bg-stone-200 mb-6 flex items-center justify-center">
                    <Image
                      src="/images/products/kaha-block-truepave.webp"
                      alt={homeDict.gallery.caption1}
                      fill
                      loading="lazy"
                      fetchPriority="low"
                      className="object-cover object-[center_40%] group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="w-4 h-px bg-accent" aria-hidden="true" />
                      <h3 className="text-lg font-medium font-heading text-slate-900">
                        {homeDict.gallery.caption1}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-500 font-sans leading-relaxed ml-6">
                      {homeDict.gallery.caption1Desc}
                    </p>
                  </div>
                </Reveal>

                {/* Card 2: Pemasangan */}
                <Reveal
                  staggerIndex={1}
                  baseDelay={0.24}
                  className="flex flex-col group"
                >
                  <div className="w-full aspect-[3/2] relative overflow-hidden bg-stone-200 mb-6 flex items-center justify-center">
                    <Image
                      src="/images/projects/kaha-block-dokumentasi-24.webp"
                      alt={homeDict.gallery.caption2}
                      fill
                      loading="lazy"
                      fetchPriority="low"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="w-4 h-px bg-accent" aria-hidden="true" />
                      <h3 className="text-lg font-medium font-heading text-slate-900">
                        {homeDict.gallery.caption2}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-500 font-sans leading-relaxed ml-6">
                      {homeDict.gallery.caption2Desc}
                    </p>
                  </div>
                </Reveal>

                {/* Card 3: Aplikasi Lapangan */}
                <Reveal
                  staggerIndex={2}
                  baseDelay={0.24}
                  className="flex flex-col group"
                >
                  <div className="w-full aspect-[3/2] relative overflow-hidden bg-stone-200 mb-6 flex items-center justify-center">
                    <Image
                      src="/images/projects/kaha-block-dokumentasi-03.webp"
                      alt={homeDict.gallery.caption3}
                      fill
                      loading="lazy"
                      fetchPriority="low"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="w-4 h-px bg-accent" aria-hidden="true" />
                      <h3 className="text-lg font-medium font-heading text-slate-900">
                        {homeDict.gallery.caption3}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-500 font-sans leading-relaxed ml-6">
                      {homeDict.gallery.caption3Desc}
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* Mobile CTA */}
              <Reveal delay={0.48} className="mt-12 text-center md:hidden">
                <Link
                  href={`/${currentLang}/projects`}
                  className="inline-flex items-center justify-center bg-dark hover:bg-slate-800 text-white w-full py-4 font-bold text-xs uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {homeDict.gallery.cta}
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Reveal>
            </RevealGroup>
          </div>
        </section>

        {/* =========================================================================
            SECTION 6.5: GOOGLE CUSTOMER REVIEWS (6 Real Customer Reviews Grid)
           ========================================================================= */}
        <GoogleReviews dict={homeDict.reviews} />

        {/* =========================================================================
            SECTION 7: BENEFITS & PAYMENT SYSTEM
           ========================================================================= */}
        <section
          id="benefits-payment-section"
          aria-labelledby="benefits-heading"
          className="py-16 sm:py-20 lg:py-28 bg-surface border-t border-stone-200/40"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealGroup>
              <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
                <Reveal delay={0}>
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 font-heading">
                      {homeDict.benefits.eyebrow}
                    </span>
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                  </div>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2
                    id="benefits-heading"
                    className="text-3xl md:text-4xl lg:text-5xl font-light font-heading text-slate-900 tracking-tight"
                  >
                    {homeDict.benefits.title}
                  </h2>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="text-sm sm:text-base text-slate-500 font-sans mt-4 max-w-xl mx-auto leading-relaxed">
                    {homeDict.benefits.subtitle}
                  </p>
                </Reveal>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                {/* Feature 1 */}
                <Reveal
                  staggerIndex={0}
                  baseDelay={0.24}
                  className="flex flex-col group"
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-6 text-accent">
                    <ShieldCheck className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="w-4 h-px bg-accent" aria-hidden="true" />
                    <h3 className="text-lg font-medium font-heading text-slate-900">
                      {homeDict.benefits.item1Title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-500 font-sans leading-relaxed ml-6">
                    {homeDict.benefits.item1Desc}
                  </p>
                </Reveal>

                {/* Feature 2 */}
                <Reveal
                  staggerIndex={1}
                  baseDelay={0.24}
                  className="flex flex-col group"
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-6 text-accent">
                    <Factory className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="w-4 h-px bg-accent" aria-hidden="true" />
                    <h3 className="text-lg font-medium font-heading text-slate-900">
                      {homeDict.benefits.item2Title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-500 font-sans leading-relaxed ml-6">
                    {homeDict.benefits.item2Desc}
                  </p>
                </Reveal>

                {/* Feature 3 */}
                <Reveal
                  staggerIndex={2}
                  baseDelay={0.24}
                  className="flex flex-col group"
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-6 text-accent">
                    <Truck className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="w-4 h-px bg-accent" aria-hidden="true" />
                    <h3 className="text-lg font-medium font-heading text-slate-900">
                      {homeDict.benefits.item3Title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-500 font-sans leading-relaxed ml-6">
                    {homeDict.benefits.item3Desc}
                  </p>
                </Reveal>

                {/* Feature 4 */}
                <Reveal
                  staggerIndex={3}
                  baseDelay={0.24}
                  className="flex flex-col group"
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-6 text-accent">
                    <CreditCard className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="w-4 h-px bg-accent" aria-hidden="true" />
                    <h3 className="text-lg font-medium font-heading text-slate-900">
                      {homeDict.benefits.item4Title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-500 font-sans leading-relaxed ml-6">
                    {homeDict.benefits.item4Desc}
                  </p>
                </Reveal>
              </div>
            </RevealGroup>
          </div>
        </section>

        {/* =========================================================================
            SECTION 7.5: FAQ HOMEPAGE (6 Questions)
           ========================================================================= */}
        <section
          id="faq-section"
          aria-labelledby="faq-heading"
          className="py-16 sm:py-20 lg:py-28 bg-white border-t border-stone-200/40"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealGroup>
              <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
                <Reveal delay={0}>
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 font-heading">
                      {homeDict.faq.eyebrow}
                    </span>
                    <span className="w-8 h-px bg-accent" aria-hidden="true" />
                  </div>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2
                    id="faq-heading"
                    className="text-3xl md:text-4xl lg:text-5xl font-light font-heading text-slate-900 tracking-tight"
                  >
                    {homeDict.faq.title}
                  </h2>
                </Reveal>
              </div>

              <div className="border-t border-stone-200">
                {homeDict.faq.items.map((item, index) => (
                  <Reveal key={index} staggerIndex={index} baseDelay={0.24} staggerInterval={0.06}>
                    <details
                      className="group border-b border-stone-200"
                    >
                      <summary className="flex items-center justify-between py-6 sm:py-8 cursor-pointer list-none select-none font-heading font-medium text-lg sm:text-xl text-slate-900 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent">
                        <span className="pr-4">{item.q}</span>
                        <span className="shrink-0 w-8 h-8 rounded-full border border-stone-300 flex items-center justify-center text-slate-400 group-hover:border-primary group-open:rotate-180 transition-all duration-300 group-open:text-primary">
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </summary>
                      <div className="pb-6 sm:pb-8 pr-12 text-sm sm:text-base text-slate-500 font-sans leading-relaxed">
                        {item.a}
                      </div>
                    </details>
                  </Reveal>
                ))}
              </div>
            </RevealGroup>
          </div>
        </section>

        {/* =========================================================================
            SECTION 8: FINAL CTA
           ========================================================================= */}
        <section
          id="final-cta-section"
          aria-labelledby="final-cta-heading"
          className="py-20 sm:py-28 lg:py-36 bg-dark text-white relative overflow-hidden"
        >
          {/* Architectural Line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-accent" aria-hidden="true" />

          <div className="relative max-w-4xl mx-auto px-4 text-center z-10">
            <RevealGroup>
              <Reveal delay={0}>
                <h2
                  id="final-cta-heading"
                  className="text-4xl sm:text-5xl lg:text-7xl font-light font-heading tracking-tight mb-8 text-white"
                >
                  {homeDict.finalCta.title}
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="text-sm sm:text-base text-slate-400 font-sans mb-12 max-w-2xl mx-auto leading-relaxed">
                  {homeDict.finalCta.subtitle}
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
                  <a
                    id="final-whatsapp-btn"
                    href={getWhatsAppUrl("primary", "quick-quote", currentLang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-10 py-4 font-bold text-xs uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Phone className="w-4 h-4 mr-3 text-white" aria-hidden="true" />
                    {homeDict.finalCta.ctaPrimary}
                  </a>

                  <Link
                    id="final-products-btn"
                    href={`/${currentLang}/products`}
                    className="inline-flex items-center justify-center bg-transparent hover:bg-white/5 text-white border border-white/20 px-10 py-4 font-bold text-xs uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {homeDict.finalCta.ctaSecondary}
                    <ArrowRight className="w-4 h-4 ml-3 text-accent" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </RevealGroup>
          </div>
        </section>
      </div>
    </>
  );
}
