import Image from "next/image";
import Link from "next/link";
import { getProductData, type ProductSlug } from "@/lib/products-data";
import { BUSINESS_FACTS } from "@/lib/business-facts";
import type { Locale } from "@/lib/dictionary";

const models: ProductSlug[] = ["truepave", "half-tahu", "paving-hexagonal", "ubin", "topi-uskup"];

export default function RegionalCatalog({ lang, regionName }: { lang: Locale; regionName: string }) {
  const isEn = lang === "en";
  const products = models.flatMap(slug => {
    const product = getProductData(slug, lang);
    return product ? [product] : [];
  });
  return (
    <section id="pilihan-produk" aria-labelledby="regional-catalog-title" className="bg-surface border-b border-stone-200 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="regional-catalog-title" className="text-xl sm:text-3xl font-bold font-heading text-slate-900">{isEn ? `Paving block models for ${regionName}` : `Pilihan paving block untuk ${regionName}`}</h2>
        <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-700">{isEn ? "Compare our factory-made models, available specifications and intended applications before requesting a material or installation quote." : "Bandingkan model produksi Kaha Block, pilihan spesifikasi dan peruntukannya sebelum meminta penawaran material atau pemasangan."}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {products.map(product => (
            <article key={product.slug} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="relative aspect-[4/3] bg-stone-100">
                <Image src={product.image} alt={product.imageAlt} fill sizes="(min-width: 1280px) 230px, (min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="object-contain" loading="lazy" />
              </div>
              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <h3 className="font-bold text-sm sm:text-base text-slate-900">{product.alternateName || product.name}</h3>
                <p className="mt-2 text-xs text-slate-600">{product.applications[0]}</p>
                <Link prefetch={false} href={`/${lang}/products/${product.slug}`} className="mt-auto pt-3 text-xs sm:text-sm font-semibold text-primary underline">{isEn ? "View specifications" : "Lihat spesifikasi"}</Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm text-slate-700"><strong>{isEn ? "Material starts from " : "Harga material mulai "}{BUSINESS_FACTS.pricing.materialStartingPriceDisplay[lang]}*</strong>{" "}{BUSINESS_FACTS.pricing.scope[lang]}</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
          <Link prefetch={false} href={`/${lang}/products`} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-primary">{isEn ? "Full catalogue and curbs" : "Katalog lengkap & kanstein"}</Link>
          <Link prefetch={false} href={`/${lang}/harga-paving-block`} className="rounded-lg bg-primary px-4 py-3 text-white">{isEn ? "Estimate material cost" : "Hitung estimasi material"}</Link>
          <Link prefetch={false} href={`/${lang}/jasa-pemasangan-paving-block#estimasi-pemasangan`} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-primary">{isEn ? "Installation quotation" : "Penawaran jasa pasang"}</Link>
        </div>
      </div>
    </section>
  );
}
