import QuickPavingChoices from "@/components/QuickPavingChoices";
import PavingSpecificationTable from "@/components/PavingSpecificationTable";
import MaterialEstimate from "@/components/MaterialEstimate";
import ColorLandingLink from "@/components/ColorLandingLink";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  Factory,
  HardHat,
  MapPin,
  MessageSquare,
  Package,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import SalesHeroActions from "@/components/SalesHeroActions";
import LandingProof from "@/components/LandingProof";
import QualityValueStrip from "@/components/QualityValueStrip";
import ScrollReveal from "@/components/ScrollReveal";
import { BUSINESS_FACTS } from "@/lib/business-facts";
import { isValidLocale, Locale } from "@/lib/dictionary";
import { constructPageMetadata } from "@/lib/metadata";
import { PRICE_PAGE_DATA } from "@/lib/price-page-data";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  return constructPageMetadata("hargaPaving", lang as Locale);
}

export default async function HargaPavingBlockPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const currentLang = lang as Locale;
  const isEn = currentLang === "en";
  const data = PRICE_PAGE_DATA[currentLang];

  const productLinks = [
    { href: "/" + currentLang + "/products/truepave", label: isEn ? "Rectangular / Truepave" : "Paving Bata / Truepave" },
    { href: "/" + currentLang + "/products/half-tahu", label: isEn ? "Half Block" : "Paving Half / Tahu 10,5 × 10,5 cm" },
    { href: "/" + currentLang + "/products/topi-uskup", label: isEn ? "Bishop Hat Edge Paver" : "Topi Uskup" },
    { href: "/" + currentLang + "/products/kanstein-jepit", label: isEn ? "Edge Curb" : "Kanstein / Kanstin Jepit" },
  ];

  const areaLinks = [
    { slug: "tangerang", label: "Tangerang" },
    { slug: "jakarta", label: "Jakarta" },
    { slug: "bekasi", label: "Bekasi" },
    { slug: "depok", label: "Depok" },
    { slug: "bogor", label: "Bogor" },
  ];

  const factorIcons = [Package, Calculator, Building2, Factory, MapPin, HardHat, CheckCircle2, MessageSquare];

  return (
    <>
      <JsonLd page="hargaPaving" lang={currentLang} />

      <PageHero variant="sales" compactMobile eyebrow={data.eyebrow} title={data.h1} description={data.heroDesc}>
        <SalesHeroActions lang={currentLang} topic="pricing" />
        <a href="#estimasi-material" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline underline-offset-4">
          <Calculator aria-hidden="true" className="h-4 w-4" />
          {isEn ? "Calculate material costs" : "Hitung biaya material sesuai luas"}
        </a>
      </PageHero>
      <div className="bg-surface">
        { !isEn && (
          <section aria-labelledby="simulasi-material" className="border-b border-stone-200 bg-white py-5 sm:py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 id="simulasi-material" className="text-xl sm:text-2xl font-bold font-heading text-slate-900">Harga paving block per meter: simulasi biaya material</h2>
              <p className="mt-2 text-sm text-slate-700">Harga mulai {BUSINESS_FACTS.pricing.materialStartingPriceDisplay.id} untuk material. Contoh: kebutuhan 100 m² memiliki acuan mulai Rp{(100 * BUSINESS_FACTS.pricing.materialStartingPricePerM2).toLocaleString("id-ID")} untuk material. Untuk harga paving block 8 cm atau mutu K-300, pilih spesifikasi di <a className="font-semibold text-primary underline" href="#estimasi-material">kalkulator</a> lalu minta penawaran. Tabel ini memakai harga awal yang sama untuk semua luas.</p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-sm text-slate-800">
                  <thead className="bg-slate-100"><tr><th scope="col" className="p-3">Luas kebutuhan</th><th scope="col" className="p-3">Simulasi material mulai</th></tr></thead>
                  <tbody>{[10, 50, 100, 200].map((area) => (
                    <tr key={area} className="border-t border-slate-200"><th scope="row" className="p-3 font-medium">{area} m²</th><td className="p-3 font-semibold">Rp{(area * BUSINESS_FACTS.pricing.materialStartingPricePerM2).toLocaleString("id-ID")}</td></tr>
                  ))}</tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-slate-600">Harga akhir mengikuti model, ketebalan, mutu, warna dan volume. Belum termasuk tenaga pasang, persiapan lahan atau material pendukung. Gratis pengiriman dan penurunan barang khusus Jabodetabek.</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <a href="#harga-spesifikasi" className="text-primary underline">Bandingkan model &amp; tebal paving</a>
                <Link prefetch={false} href="/id/jasa-pemasangan-paving-block" className="text-primary underline">Estimasi harga borongan material dan pasang</Link>
              </div>
            </div>
          </section>
        )}
        <QuickPavingChoices lang={currentLang} />
        <section className="bg-white border-b border-stone-200/50 py-5 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-4 rounded-xl border border-stone-200 bg-surface p-4">
              <h2 className="font-bold text-slate-900">{isEn ? "Material price or installed price?" : "Harga material atau harga borongan?"}</h2>
              <p className="mt-1 text-sm text-slate-700">{isEn ? "Material budget starts from area × published starting price. For an installed quote, add agreed labor, site preparation and other materials." : "Harga paving block per meter persegi mulai Rp90.000 untuk material. Gunakan kalkulator kebutuhan berdasarkan luas area untuk simulasi material; hasilnya bukan penawaran tetap. Harga akhir mengikuti model, mutu, tebal dan warna; biaya borongan juga mencakup tenaga pasang, persiapan lahan serta material pendukung sesuai kebutuhan."}</p>
              <a id="price-quick-borongan-wa" href={getWhatsAppUrl("primary", "installation", currentLang)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-primary underline">{isEn ? "Ask installed price directly" : "Tanya harga borongan langsung via WA"}</a>
            </div>
            <MaterialEstimate lang={currentLang} />
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <Link href={"/" + currentLang + "/jasa-pemasangan-paving-block#estimasi-pemasangan"} className="text-primary hover:underline">{isEn ? "Estimate installation scope" : "Estimasi biaya jasa pasang paving block"}</Link>
              <a href="#harga-spesifikasi" className="text-primary underline">{isEn ? "See models and thicknesses" : "Lihat model & ketebalan"}</a>
            </div>
          </div>
        </section>
      <LandingProof lang={currentLang} />
      <ColorLandingLink lang={currentLang} />

        <section className="bg-white border-b border-stone-200/50 py-14 sm:py-18 lg:py-22">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="max-w-4xl mx-auto text-center mb-10">
              <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase font-heading">
                {isEn ? "PRICE UNITS & SCOPE" : "SATUAN HARGA & RUANG LINGKUP"}
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold font-heading text-slate-900">{data.unitTitle}</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">{data.unitIntro}</p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {data.unitCards.map((item, index) => (
                <ScrollReveal
                  key={item.title}
                  delay={index * 0.04}
                  className="bg-surface rounded-2xl border border-slate-200 p-6 sm:p-7"
                >
                  <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{item.desc}</p>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal className="mt-8 bg-dark text-white rounded-2xl border border-stone-800 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <span className="text-xs text-accent font-bold tracking-[0.18em] uppercase font-heading">
                  {isEn ? "CURRENT MATERIAL BASELINE" : "ACUAN MATERIAL SAAT INI"}
                </span>
                <div className="mt-2 text-3xl sm:text-4xl font-light font-heading">
                  {isEn ? BUSINESS_FACTS.pricing.materialStartingPriceDisplay.en : BUSINESS_FACTS.pricing.materialStartingPriceDisplay.id}*
                </div>
                <p className="mt-2 text-sm text-slate-300 max-w-2xl">
                  {isEn ? BUSINESS_FACTS.pricing.scope.en : BUSINESS_FACTS.pricing.scope.id}
                </p>
              </div>
              <a
                id="price-baseline-whatsapp"
                href={getWhatsAppUrl("primary", "price-page", currentLang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-primary px-7 py-3.5 font-bold text-white hover:bg-primary-hover transition-colors"
              >
                <MessageSquare className="w-4 h-4 mr-2" aria-hidden="true" />
                {isEn ? "Check My Project Price" : "Cek Harga Proyek Saya"}
              </a>
            </ScrollReveal>
            <div className="mt-4">
              <QualityValueStrip lang={currentLang} />
            </div>

          </div>
        </section>

        <section className="border-b border-stone-200/50 py-14 sm:py-18 lg:py-22">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="max-w-3xl mb-9">
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">{data.factorsTitle}</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">{data.factorsIntro}</p>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {data.factors.map((item, index) => {
                const Icon = factorIcons[index % factorIcons.length];
                return (
                  <ScrollReveal key={item} delay={index * 0.03} className="bg-white border border-slate-200 rounded-xl p-5">
                    <Icon className="w-5 h-5 text-primary mb-3" aria-hidden="true" />
                    <p className="text-sm text-slate-700 leading-relaxed">{item}</p>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white border-b border-stone-200/50 py-14 sm:py-18 lg:py-22">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ScrollReveal className="rounded-2xl border border-slate-200 p-6 sm:p-8">
              <Factory className="w-7 h-7 text-primary mb-4" aria-hidden="true" />
              <h2 className="text-2xl font-bold font-heading text-slate-900">{data.buyerTitle}</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">{data.buyerDesc}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={"/" + currentLang + "/products"} className="inline-flex items-center text-sm font-bold text-primary hover:underline">
                  {isEn ? "View Product Catalog" : "Lihat Katalog Produk"}
                  <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                </Link>
                <Link href={"/" + currentLang + "/jasa-pemasangan-paving-block"} className="inline-flex items-center text-sm font-bold text-primary hover:underline">
                  {isEn ? "Installation Services" : "Jasa Pasang / Kontraktor"}
                  <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal id="harga-spesifikasi" className="scroll-mt-28 rounded-2xl border border-slate-200 p-6 sm:p-8">
              <Package className="w-7 h-7 text-accent mb-4" aria-hidden="true" />
              <h2 className="text-2xl font-bold font-heading text-slate-900">{data.specTitle}</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">{data.specDesc}</p>
              <PavingSpecificationTable lang={currentLang} />
              <div className="mt-4 rounded-xl bg-surface p-4 text-sm text-slate-700 space-y-2">
                <p><strong>{isEn ? "K-300 quotation:" : "Harga paving block K300 per m²:"}</strong> {isEn ? "Confirm model, thickness, color, required area and delivery location; grade availability depends on product." : "Kirim model, tebal, warna, luas dan lokasi. Ketersediaan mutu sesuai model perlu dikonfirmasi; tidak ada satu tarif pasti K300 untuk semua produk."}</p>
                <a id="price-spec-quote-whatsapp" href={getWhatsAppUrl("primary","pricing",currentLang)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 text-primary font-bold hover:underline">{isEn ? "Ask for a specification-based quote" : "Cek harga sesuai spesifikasi via WhatsApp"} →</a>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {productLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center rounded-lg border border-slate-200 bg-surface px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:border-accent"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <Link href={"/" + currentLang + "/blog/perbedaan-ketebalan-paving-block-6cm-8cm-10cm"} className="text-primary font-semibold hover:underline">
                  {isEn ? "6 / 8 / 10 cm thickness guide" : "Panduan tebal 6 / 8 / 10 cm"}
                </Link>
                <Link href={"/" + currentLang + "/blog/mutu-beton-k250-k300-k400-paving-block"} className="text-primary font-semibold hover:underline">
                  {isEn ? "K-250 / K-300 / K-400 guide" : "Panduan mutu K-250 / K-300 / K-400"}
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="border-b border-stone-200/50 py-14 sm:py-18 lg:py-22">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="max-w-3xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">{data.areaTitle}</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">{data.areaDesc}</p>
            </ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {areaLinks.map((item) => (
                <Link
                  key={item.slug}
                  href={"/" + currentLang + "/area-layanan/" + item.slug}
                  className="rounded-xl border border-slate-200 bg-white p-4 text-center font-bold text-slate-900 hover:border-accent hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-6 text-sm text-slate-600">
              <Link
                href={"/" + currentLang + "/blog/harga-paving-block-conblock-jabodetabek-2026"}
                className="font-semibold text-primary hover:underline inline-flex items-center"
              >
                {isEn ? "Read the 2026 Greater Jakarta pricing methodology" : "Baca panduan metodologi harga Jabodetabek 2026"}
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white border-b border-stone-200/50 py-14 sm:py-18 lg:py-22">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-9">
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">
                {isEn ? "Paving Block Price FAQ" : "FAQ Harga Paving Block"}
              </h2>
            </ScrollReveal>
            <div className="space-y-3">
              {data.faqs.map((item) => (
                <details key={item.q} className="group rounded-xl border border-slate-200 bg-surface p-5">
                  <summary className="cursor-pointer list-none font-bold text-slate-900 font-heading">{item.q}</summary>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-dark text-white py-14 sm:py-18">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-4xl font-light font-heading">{data.ctaTitle}</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">{data.ctaDesc}</p>
            <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
              <a
                id="price-final-whatsapp"
                href={getWhatsAppUrl("primary", "price-page-final", currentLang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-primary px-7 py-3.5 font-bold text-white hover:bg-primary-hover"
              >
                <MessageSquare className="w-4 h-4 mr-2" aria-hidden="true" />
                {isEn ? "Request a Quote" : "Minta Penawaran Harga"}
              </a>
              <Link
                href={"/" + currentLang + "/products"}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/20 px-7 py-3.5 font-bold text-white hover:bg-white/5"
              >
                {isEn ? "Browse Products" : "Lihat Produk"}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
