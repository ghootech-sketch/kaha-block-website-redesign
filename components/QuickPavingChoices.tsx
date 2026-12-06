import Image from "next/image";
import Link from "next/link";
import { getAllProducts } from "@/lib/products-data";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { BUSINESS_FACTS } from "@/lib/business-facts";
import type { Locale } from "@/lib/dictionary";

export default function QuickPavingChoices({ lang, catalog = false }: { lang: Locale; catalog?: boolean }) {
  const en = lang === "en";
  const products = getAllProducts(lang).filter(p => ["truepave", "half-tahu", "paving-hexagonal", "ubin", "topi-uskup"].includes(p.slug));
  return (
    <section aria-labelledby="quick-paving-title" className="border-b border-stone-200 bg-white py-5 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="quick-paving-title" className="text-xl font-bold font-heading text-slate-900">{en ? "Choose your model and request a quote" : "Pilih model paving & cek harga sesuai spesifikasi"}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{en ? "Starting material price: " : "Harga mulai material: "}<strong>{BUSINESS_FACTS.pricing.materialStartingPriceDisplay[lang]}</strong>. {en ? "Ask for your chosen thickness, grade, colour and area. Installation is quoted separately." : "Tanyakan harga model, tebal, mutu K-250/K-300/K-400 sesuai ketersediaan, warna dan luas. Jasa pasang dihitung terpisah."}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {products.map(p => (
            <article key={p.slug} className="min-w-0 overflow-hidden rounded-xl border border-stone-200 bg-surface">
              <Link href={catalog ? "#" + p.anchorId : "/" + lang + "/products/" + p.slug} className="relative block aspect-[4/3] bg-white">
                <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 18vw" className="object-cover" />
              </Link>
              <div className="p-3">
                <h3 className="text-sm font-bold text-slate-900">{p.name}</h3>
                <p className="mt-1 text-xs text-slate-600">{p.specs.find(s => /tebal|thickness/i.test(s.label))?.value || p.quickSpecs[0]}</p>
                <a id={"quick-model-wa-" + p.slug} href={getWhatsAppUrl("primary", "product:" + (p.alternateName || p.name), lang)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#166534] px-2 py-2 text-center text-xs font-bold text-white hover:bg-[#14532d]">{en ? "Ask price on WhatsApp" : "Tanya Harga via WA"}</a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-3 text-sm font-semibold text-slate-800">{BUSINESS_FACTS.operations.deliveryPolicy.freeDeliveryAndOffloading[lang]}</p>
        <p className="mt-1 text-sm text-slate-600">{BUSINESS_FACTS.purchaseTerms.testedQuality[lang]} · {BUSINESS_FACTS.operations.machineryType[lang]}</p>
        <Link href={"/" + lang + "/jasa-pemasangan-paving-block"} className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-primary underline">{en ? "Need material and installation?" : "Butuh borongan material + pemasangan?"}</Link>
      </div>
    </section>
  );
}
