import Link from "next/link";
import { getProductData } from "@/lib/products-data";
import type { Locale } from "@/lib/dictionary";
import { BUSINESS_FACTS } from "@/lib/business-facts";

const models = ["truepave", "half-tahu", "paving-hexagonal", "ubin", "topi-uskup"] as const;

export default function PavingSpecificationTable({ lang }: { lang: Locale }) {
  const en = lang === "en";
  const products = models.map(slug => getProductData(slug, lang)).filter(p => p !== null);
  return (
    <div className="mt-4">
      <p className="mb-3 text-sm text-slate-700">{en ? "Compare the published catalogue specifications. The general material starting price is not a fixed price for every model." : "Bandingkan spesifikasi katalog resmi Kaha Block. Harga mulai material bukan tarif tetap untuk setiap model."}</p>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-sm text-slate-800">
          <caption className="sr-only">{en ? "Kaha Block catalogue: model and available thickness" : "Katalog Kaha Block: model dan pilihan ketebalan"}</caption>
          <thead className="bg-slate-100">
            <tr><th scope="col" className="p-3">{en ? "Model" : "Model paving"}</th><th scope="col" className="p-3">{en ? "Thickness" : "Ketebalan"}</th><th scope="col" className="p-3">{en ? "Material price" : "Harga material"}</th></tr>
          </thead>
          <tbody>{products.map(p => (
            <tr key={p.slug} className="border-t border-slate-200">
              <th scope="row" className="p-3 font-semibold"><Link href={`/${lang}/products/${p.slug}`} className="text-primary underline">{p.name}</Link></th>
              <td className="p-3">{p.specs.find(spec => /^(pilihan tebal|thickness options|thickness)$/i.test(spec.label))?.value ?? (en ? "See specification" : "Lihat spesifikasi")}</td>
              <td className="p-3">{en ? "Request quote" : "Sesuai penawaran"}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-600">{en ? "General starting price: " : "Acuan umum harga mulai: "}{BUSINESS_FACTS.pricing.materialStartingPriceDisplay[lang]}. {BUSINESS_FACTS.pricing.scope[lang]}</p>
    </div>
  );
}
