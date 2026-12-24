import StockStamp from "@/components/StockStamp";
import ColorLandingLink from "@/components/ColorLandingLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { dictionaries, isValidLocale, Locale } from "@/lib/dictionary";
import { constructPageMetadata } from "@/lib/metadata";
import { getAllProducts, isProductOnHold } from "@/lib/products-data";
import { BUSINESS_FACTS } from "@/lib/business-facts";
import { notFound } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import SalesHeroActions from "@/components/SalesHeroActions";
import LandingProof from "@/components/LandingProof";
import QualityValueStrip from "@/components/QualityValueStrip";
import Link from "next/link";
import { Phone, ChevronDown, MessageSquare, ArrowDown, ArrowRight } from "lucide-react";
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
  return constructPageMetadata("products", lang as Locale);
}

export default async function Products({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }
  const currentLang = lang as Locale;
  const dict = dictionaries[currentLang].products;
  const products = getAllProducts(currentLang, true);
  const productFaqs = [...dict.faq.items];
  if (currentLang === "id") productFaqs.unshift({
    q: "Bagaimana memilih tempat jual paving block terdekat?",
    a: "Untuk mencari paving block terdekat, periksa lokasi produksi, area pengiriman, spesifikasi produk, dan stok. Kaha Block berproduksi di Cisauk, Kabupaten Tangerang, serta melayani Jabodetabek dengan gratis pengiriman dan penurunan. Kirim lokasi dan kebutuhan Anda untuk cek pilihan produk serta harga.",
  });

  return (
    <>
      <JsonLd page="products" lang={currentLang} faqs={productFaqs} />

      <PageHero
        variant="sales"
        compactMobile
        eyebrow={dict.eyebrow}
        title={dict.title}
        description={
          <>
            {currentLang === "id" ? "Paving block langsung pabrik Cisauk: pilihan model, ketebalan 6/8/10 cm dan mutu sesuai kebutuhan proyek." : "Factory-direct paving blocks: choose models, 6/8/10 cm thicknesses and concrete grades for your project."}
            <br />
            <span className="text-accent font-bold block mt-2">{dict.availability}</span>
          </>
        }

      >
        <SalesHeroActions lang={currentLang} topic="products" />
        <Link prefetch={false} href={`/${currentLang}/harga-paving-block#estimasi-material`} className="mt-2 inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4">
          {currentLang === "id" ? "Hitung harga paving block per m² sesuai luas proyek" : "Calculate material costs by project area"}
        </Link>
      </PageHero>
      {/* =========================================================================
          2. PRODUCT GRID SECTION (Surface Background)
         ========================================================================= */}
      <section id="catalog-models" aria-labelledby="quick-paving-title" className="scroll-mt-28 bg-surface border-b border-stone-200/40 py-6 sm:py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5 max-w-3xl">
            <h2 id="quick-paving-title" className="text-xl sm:text-2xl font-bold font-heading text-slate-900">{currentLang === "en" ? "Choose your model and request a quote" : "Pilih model paving & cek harga sesuai spesifikasi"}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{currentLang === "en" ? "Starting material price: " : "Harga mulai material: "}<strong>{BUSINESS_FACTS.pricing.materialStartingPriceDisplay[currentLang]}</strong>. {currentLang === "en" ? "Ask for your chosen thickness, grade, colour and area. Installation is quoted separately." : "Tanyakan harga model, tebal, mutu K-250/K-300/K-400 sesuai ketersediaan, warna dan luas. Jasa pasang dihitung terpisah."}</p>
          </div>
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {products.map((product) => {
              const productDetailUrl = `/${currentLang}/products/${product.slug}`;
              const anchorId = product.anchorId;
              const outOfStock = isProductOnHold(product.slug);

              return (
                <ScrollReveal
                  key={product.slug}
                  immediate
                  className="bg-white rounded-xl overflow-hidden shadow-xs border border-gray-200/80 border-t-2 border-t-accent/60 hover:border-accent hover:shadow-md transition-all duration-300 group flex flex-col h-full scroll-mt-28"
                  id={anchorId}
                >
                  {/* 3:2 Product Image Container */}
                  <Link prefetch={false}
                    href={productDetailUrl}
                    className="relative aspect-[4/3] max-h-[180px] w-full bg-stone-100 overflow-hidden block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Image
                      src={product.image}
                      alt={`${dict.imageAltPrefix} ${product.name}`}
                      fill
                      loading="lazy"
                      fetchPriority="low"
                      sizes="(max-width: 379px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                      className="object-contain p-3 sm:p-4 group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    {outOfStock && <StockStamp lang={currentLang} />}
                    <div className="absolute top-2 right-2 bg-accent text-slate-900 px-2 py-1 rounded-md text-[10px] font-mono font-bold shadow-xs">
                      {product.badge}
                    </div>
                  </Link>

                  {/* Card Content */}
                  <div className="p-3 sm:p-4 flex-grow flex flex-col justify-between">
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-2 font-heading">
                        <Link prefetch={false}
                          href={productDetailUrl}
                          className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                        >
                          {product.name}
                        </Link>
                      </h2>

                      {/* Normalized 3-Line Quick Specifications */}
                      <ul className="space-y-1.5 text-slate-700 font-sans text-xs sm:text-sm mb-2">
                        {product.quickSpecs.map((spec, i) => {
                          const parts = spec.split(":");
                          const isPendingConfirm =
                            spec.includes("Konfirmasi sebelum pemesanan") ||
                            spec.includes("Confirm before ordering");

                          return (
                            <li key={i} className="flex items-start">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mt-1.5 mr-2 shrink-0" aria-hidden="true" />
                              <span className="leading-snug">
                                {parts.length > 1 ? (
                                  <>
                                    <strong className="text-slate-900 font-semibold">{parts[0]}:</strong>{" "}
                                    <span className={isPendingConfirm ? "text-amber-800 font-medium" : ""}>
                                      {parts.slice(1).join(":")}
                                    </span>
                                  </>
                                ) : (
                                  spec
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    {/* Bottom-Aligned CTAs: Detail Specs Link + WhatsApp Order */}
                    <div className="mt-auto pt-2 space-y-2">
                      <Link prefetch={false}
                        href={productDetailUrl}
                        className="inline-flex items-center justify-center w-full min-h-[40px] bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200/90 rounded-xl font-semibold text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-heading"
                      >
                        <span>{dict.detailsLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5 text-accent" aria-hidden="true" />
                      </Link>
                      {!outOfStock && (<a 
                        id={`catalog-product-whatsapp-${product.slug}`}
                        href={getWhatsAppUrl("primary", `product:${product.name}`, currentLang)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-full min-h-[44px] bg-primary text-white py-2 px-2 sm:px-3 rounded-lg font-bold text-xs sm:text-sm hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-heading text-center shadow-xs"
                      >
                        <Phone className="w-3.5 h-3.5 mr-1.5 shrink-0" aria-hidden="true" />
                        {dict.orderCta}
                      </a>)}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-4 text-sm leading-relaxed text-slate-700">
            <p className="font-semibold">{BUSINESS_FACTS.operations.deliveryPolicy.freeDeliveryAndOffloading[currentLang]}</p>
            <p className="mt-1">{BUSINESS_FACTS.purchaseTerms.testedQuality[currentLang]} · {BUSINESS_FACTS.operations.machineryType[currentLang]}</p>
            <Link href={`/${currentLang}/jasa-pemasangan-paving-block`} className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary underline">{currentLang === "en" ? "Need material and installation?" : "Butuh borongan material + pemasangan?"}</Link>
          </div>
          {/* Product Navigator Panel */}
          {dict.navigator && (
            <ScrollReveal immediate className="mt-5 rounded-lg border border-stone-200/60 bg-white p-3 sm:p-4">
              <div className="flex items-center justify-between gap-3 mb-2 pb-2 border-b border-slate-100">
                <div className="flex items-center space-x-2 text-slate-900">
                  <ArrowDown className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider font-heading">
                    {dict.navigator.title}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
                {/* Category 1: Paving Block */}
                <div className="bg-slate-50/80 rounded-xl p-2.5 sm:p-3 border border-slate-200/70">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2.5 font-heading">
                    {dict.navigator.pavingBlockCategory}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {dict.navigator.pavingItems.map((item) => (
                      <a
                        key={item.targetId}
                        href={`#${item.targetId}`}
                        className="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-900 hover:border-accent hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Category 2: Supporting Products */}
                <div className="bg-slate-50/80 rounded-xl p-2.5 sm:p-3 border border-slate-200/70">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2.5 font-heading">
                    {dict.navigator.supportingCategory}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {dict.navigator.supportingItems.map((item) => (
                      <a
                        key={item.targetId}
                        href={`#${item.targetId}`}
                        className="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-900 hover:border-accent hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* Clean Bilingual Disclaimer Note Under Grid */}
          <div className="mt-5 sm:mt-6 text-center max-w-3xl mx-auto px-4">
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic bg-white/90 border border-slate-200 rounded-2xl py-3.5 px-6 shadow-2xs">
              {dict.disclaimer}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-dark text-white border-b border-stone-800 py-5 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <span className="text-xs font-bold tracking-[0.18em] uppercase text-accent font-heading">
                {currentLang === "id" ? "HARGA & PERHITUNGAN PROYEK" : "PRICING & PROJECT ESTIMATE"}
              </span>
              <h2 className="mt-2 text-xl sm:text-2xl font-bold font-heading">
                {currentLang === "id"
                  ? "Harga paving block per m², pilihan model & stok"
                  : "Paving block price per m², models & stock"}
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                {currentLang === "id"
                  ? "Material mulai " + BUSINESS_FACTS.pricing.materialStartingPriceDisplay.id + "*. Harga akhir mengikuti model, ketebalan, mutu, volume dan lokasi. Jasa pasang dihitung terpisah."
                  : "Material starts from " + BUSINESS_FACTS.pricing.materialStartingPriceDisplay.en + "*. Final price depends on model, thickness, grade, volume and location. Installation is quoted separately."}
              </p>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              <a id="catalog-price-whatsapp" href={getWhatsAppUrl("primary", "products", currentLang)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#166534] px-6 py-3 font-bold text-white hover:bg-[#14532d] focus-visible:ring-2 focus-visible:ring-white">{currentLang === "id" ? "Tanyakan Harga & Stok Produk" : "Ask About Product Price & Stock"}</a>
              <a href="#catalog-models" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/30 px-4 text-sm font-semibold text-white hover:bg-white/10">{currentLang === "id" ? "Lihat Model & Spesifikasi" : "Browse Models & Specifications"}</a>
              <Link href={`/${currentLang}/harga-paving-block`} className="text-sm text-white underline text-center">{currentLang === "id" ? "Harga paving block per m² & simulasi material" : "Paving block prices & material estimates"}</Link>
            </div>
          </div>
        </div>
      </section>
      <LandingProof lang={currentLang} />
      <ColorLandingLink lang={currentLang} />

      <div className="bg-white px-4 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <QualityValueStrip lang={currentLang} />
        </div>
      </div>

      {/* =========================================================================
          2A-PRICING. PANDUAN HARGA PAVING BLOCK PER METER 2026 (Answer-First Section)
         ========================================================================= */}
      <section className="bg-white py-16 sm:py-20 border-b border-stone-200/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col gap-8">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-slate-900 tracking-tight mb-4">
                {currentLang === "en"
                  ? "2026 Paving Block Price per Square Meter Guide"
                  : "Panduan Harga Paving Block per m² 2026"}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed">
                {currentLang === "en"
                  ? `Paving blocks in 2026 start from ${BUSINESS_FACTS.pricing.materialStartingPriceDisplay.en}*. Kaha Block supplies directly from its Cisauk factory, with K-250/K-300/K-400 options and free delivery & offloading across Greater Jakarta. Send the product type, estimated area, and project location via WhatsApp for current stock and a project-specific quote.`
                  : `Harga paving block 2026 tersedia mulai ${BUSINESS_FACTS.pricing.materialStartingPriceDisplay.id}*. Kaha Block memasok langsung dari pabrik Cisauk, tersedia pilihan mutu K-250/K-300/K-400 serta gratis pengiriman & penurunan untuk Jabodetabek. Kirim tipe produk, perkiraan luas area, dan lokasi proyek via WhatsApp untuk cek stok dan estimasi harga sesuai proyek.`}
              </p>
            </div>

            <div className="bg-surface p-6 sm:p-8 rounded-xl border border-slate-200/80">
              <h3 className="text-lg sm:text-xl font-bold font-heading text-slate-900 mb-3">
                {currentLang === "en"
                  ? "How much does paving block cost per square meter in 2026?"
                  : "Berapa harga material paving block per m² pada 2026?"}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed mb-4">
                {currentLang === "en"
                  ? `Paving block material starts from ${BUSINESS_FACTS.pricing.materialStartingPriceDisplay.en}*. The final price is determined by the following factors:`
                  : `Harga material paving block tersedia mulai ${BUSINESS_FACTS.pricing.materialStartingPriceDisplay.id}*. Harga akhir ditentukan oleh faktor-faktor berikut:`}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{currentLang === "en" ? "Paving Model & Design" : "Model & Pola Paving Block"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{currentLang === "en" ? "Thickness (6cm / 8cm / 10cm)" : "Ketebalan (6 cm / 8 cm / 10 cm)"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{currentLang === "en" ? "Concrete Grade (K-250 / K-300 / K-400)" : "Mutu Beton (K-250 / K-300 / K-400)"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{currentLang === "en" ? "Total Order Volume (m²)" : "Volume Pemesanan Keseluruhan"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{currentLang === "en" ? "Project Delivery Location" : "Lokasi Pengiriman Proyek"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{currentLang === "en" ? "Material Only vs Full Installation Package" : "Paket Material Saja vs Jasa Pemasangan Lengkap"}</span>
                </li>
              </ul>
              <p className="mt-5 text-xs sm:text-sm text-slate-500 font-sans italic">
                {currentLang === "en" ? BUSINESS_FACTS.pricing.scope.en : BUSINESS_FACTS.pricing.scope.id}
              </p>
              <a
                id="catalog-project-price-whatsapp"
                href={getWhatsAppUrl("primary", "pricing", currentLang)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
                <span>{currentLang === "en" ? "Check Price for My Project" : "Cek Harga Sesuai Luas Proyek"}</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================================================
          2A. DIRECT FACTORY PRICING STARTING CONVERSION BLOCK
         ========================================================================= */}
      <section className="bg-dark text-white border-b border-stone-800 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="bg-stone-900/90 border border-stone-700/80 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-md text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent font-heading block mb-2">
              {dict.pricingBlock?.eyebrow || (currentLang === "en" ? "DIRECT FACTORY QUOTATION" : "PENAWARAN HARGA LANGSUNG PABRIK")}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white font-heading tracking-tight mb-3">
              {dict.pricingBlock?.title || (currentLang === "en"
                ? `Paving Block Material Prices Starting from ${BUSINESS_FACTS.pricing.materialStartingPriceDisplay.en}*`
                : `Harga Material Paving Block Mulai ${BUSINESS_FACTS.pricing.materialStartingPriceDisplay.id}*`)}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto mb-8">
              {dict.pricingBlock?.subtitle || (currentLang === "en" ? "For pricing based on specific models, volume, and project location, consult your requirements directly with the Kaha Block team." : "Untuk harga sesuai model, volume, dan lokasi proyek, konsultasikan kebutuhan Anda langsung dengan tim Kaha Block.")}
            </p>
            <div className="flex items-center justify-center max-w-md mx-auto mb-4">
              <a
                href={getWhatsAppUrl("primary", "pricing", currentLang)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-heading tracking-wide uppercase min-h-[44px]"
              >
                <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
                <span>{dict.pricingBlock?.primaryCta || (currentLang === "en" ? "Request Best Project Price" : "Minta Harga Terbaik")}</span>
              </a>
            </div>
            <p className="text-xs text-slate-400 font-sans italic max-w-xl mx-auto">
              {dict.pricingBlock?.disclaimer || `*${currentLang === "en" ? BUSINESS_FACTS.pricing.scope.en : BUSINESS_FACTS.pricing.scope.id}`}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================================================
          2B. COMMERCIAL INTENT & DIRECT PRODUCER SECTION
         ========================================================================= */}
      {dict.commercialSection && (
        <section className="bg-white border-b border-stone-200/40 py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="bg-surface border border-stone-200/80 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary font-heading block mb-2">
                {dict.commercialSection.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-light text-slate-900 font-heading tracking-tight mb-3">
                {dict.commercialSection.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
                {dict.commercialSection.desc}
              </p>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* =========================================================================
          2C. FACTORY DIRECT DELIVERY & INSTALLATION BANNER (Local Geo Relevance)
         ========================================================================= */}
      {dict.deliveryService && (
        <section id="delivery-installation" className="bg-stone-50 border-b border-stone-200/40 py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="bg-white border border-stone-200/80 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8">
              <div className="flex-1 space-y-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary font-heading">
                  {dict.deliveryService.eyebrow}
                </span>
                <h3 className="text-2xl sm:text-3xl font-light text-slate-900 font-heading tracking-tight">
                  {dict.deliveryService.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
                  {dict.deliveryService.desc}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 font-sans italic">
                  {dict.deliveryService.installNote}
                </p>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 text-xs font-bold font-heading uppercase tracking-wider">
                  <Link
                    href={`/${currentLang}/jasa-pemasangan-paving-block`}
                    className="inline-flex items-center text-primary hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent min-h-[36px]"
                  >
                    <span>{currentLang === "id" ? "Info Jasa Pemasangan" : "Installation Info"}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                  </Link>
                  <span className="text-slate-300 hidden sm:inline" aria-hidden="true">|</span>
                  <Link
                    href={`/${currentLang}/area-layanan`}
                    className="inline-flex items-center text-slate-700 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent min-h-[36px]"
                  >
                    <span>{currentLang === "id" ? "Lihat Area Layanan" : "View Service Areas"}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="shrink-0 w-full md:w-auto">
                <a
                  href={getWhatsAppUrl("primary", "quick-quote", currentLang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-6 sm:px-8 py-3.5 rounded-xl font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-heading tracking-wide uppercase shadow-xs min-h-[44px]"
                >
                  <MessageSquare className="w-4 h-4 mr-2" aria-hidden="true" />
                  {dict.deliveryService.ctaConsult}
                </a>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* =========================================================================
          3. BUYING CONSIDERATION SECTION (White Editorial Section)
         ========================================================================= */}
      {dict.beforeOrder && (
        <section className="bg-white border-b border-stone-200/40 py-16 sm:py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center max-w-3xl mx-auto mb-10 md:mb-14 flex flex-col items-center">
              <div className="flex items-center space-x-3 mb-4">
                <span className="w-8 h-px bg-accent" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 font-heading">
                  {dict.beforeOrder.eyebrow}
                </span>
                <span className="w-8 h-px bg-accent" aria-hidden="true" />
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-slate-900 font-heading tracking-tight mb-4">
                {dict.beforeOrder.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-500 font-sans leading-relaxed">
                {dict.beforeOrder.subtitle}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {dict.beforeOrder.items.map((item, idx) => (
                <ScrollReveal
                  key={item.number}
                  delay={idx * 0.04}
                  className="flex flex-col group border border-stone-200/40 p-6 sm:p-8 hover:border-accent/40 transition-colors bg-surface/50"
                >
                  <div className="mb-4">
                    <span className="text-3xl font-light font-heading text-slate-300 group-hover:text-accent transition-colors block mb-4">
                      {item.number}
                    </span>
                    <div className="h-px w-8 bg-accent" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-medium text-slate-900 font-heading mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          4. PRODUCT FAQ (Surface Accordion Section)
         ========================================================================= */}
      {dict.faq && (
        <section className="bg-surface py-16 sm:py-20 lg:py-28 border-b border-stone-200/40">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center max-w-3xl mx-auto mb-10 md:mb-14 flex flex-col items-center">
              <div className="flex items-center space-x-3 mb-4">
                <span className="w-8 h-px bg-accent" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 font-heading">
                  {dict.faq.eyebrow}
                </span>
                <span className="w-8 h-px bg-accent" aria-hidden="true" />
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-slate-900 font-heading tracking-tight mb-4">
                {dict.faq.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-500 font-sans leading-relaxed">
                {dict.faq.subtitle}
              </p>
            </ScrollReveal>

            <div className="space-y-4">
              {productFaqs.map((item, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.03}>
                  <details className="group border border-stone-200/40 bg-white p-5 sm:p-6 transition-all duration-200 hover:border-accent/40">
                    <summary className="font-medium text-base sm:text-lg text-slate-900 cursor-pointer list-none flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded select-none hover:text-primary">
                      <span className="pr-4 font-heading">{item.q}</span>
                      <ChevronDown className="w-5 h-5 text-slate-500 shrink-0 group-open:rotate-180 transition-transform duration-200" aria-hidden="true" />
                    </summary>
                    <div className="mt-3.5 pt-3.5 border-t border-stone-100 text-sm sm:text-base text-slate-500 font-sans leading-relaxed">
                      <p>{item.a}</p>
                    </div>
                  </details>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          5. FINAL CONSULTATION CTA (Dark Background)
         ========================================================================= */}
      <section className="bg-dark text-white relative overflow-hidden py-16 sm:py-20 lg:py-28">
        <div className="absolute top-0 left-0 w-full h-1 bg-accent" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up" className="flex flex-col items-center">
            <div className="flex items-center space-x-3 mb-4">
              <span className="w-8 h-px bg-accent" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent font-heading">
                {dict.finalCta?.eyebrow || dict.installation}
              </span>
              <span className="w-8 h-px bg-accent" aria-hidden="true" />
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white font-heading tracking-tight mb-6">
              {dict.finalCta?.heading || dict.needHelp?.title}
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-400 font-sans leading-relaxed mb-10 max-w-2xl mx-auto">
              {dict.finalCta?.description || dict.needHelp?.desc}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href={getWhatsAppUrl("secondary", "products", currentLang)} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-heading tracking-wide uppercase"
              >
                <MessageSquare className="w-4 h-4 mr-2.5" aria-hidden="true" />
                {dict.finalCta?.button || dict.needHelp?.cta}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
