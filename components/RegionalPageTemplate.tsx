import { Locale } from "@/lib/dictionary";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { SchemaPageType } from "@/lib/schema";
import { REGIONAL_PAGES_DATA, RegionalSlug } from "@/lib/local-service-data";
import { REGIONAL_SEO_EXPANSION } from "@/lib/service-seo-expansion";
import { BUSINESS_FACTS } from "@/lib/business-facts";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import RegionalCatalog from "@/components/RegionalCatalog";
import { REGIONAL_SUBAREA_IDS } from "@/lib/regional-navigation";
import {
  MapPin,
  Truck,
  ChevronDown,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Factory,
  HardHat,
  Building2,
  Phone,
} from "lucide-react";

interface RegionalPageTemplateProps {
  slug: RegionalSlug;
  lang: Locale;
  schemaPage: SchemaPageType;
}

export default function RegionalPageTemplate({
  slug,
  lang,
  schemaPage,
}: RegionalPageTemplateProps) {
  const isEn = lang === "en";
  const data = REGIONAL_PAGES_DATA[slug][lang];
  const seo = REGIONAL_SEO_EXPANSION[slug][lang];

  // Get other regional slugs for cross-linking
  const otherRegions = (
    Object.keys(REGIONAL_PAGES_DATA) as RegionalSlug[]
  ).filter((s) => s !== slug);

  const regionName = slug === "jakarta" ? "DKI Jakarta" : slug.charAt(0).toUpperCase() + slug.slice(1);
  const priorityCity = true;
  const localGuide = lang === "id" ? ({
    tangerang: {
      title: "Beli paving block langsung dari pabrik Cisauk, Tangerang",
      text: "Untuk pengambilan di Jalan Cibadak No. 7, Suradita, konfirmasikan stok, jumlah, dan jadwal muat sebelum berangkat. Untuk pengiriman ke Kota Tangerang, Tangerang Selatan, atau Kabupaten Tangerang, sertakan kecamatan dan titik bongkar.",
      action: "Lihat proses produksi di Cisauk",
      path: "/projects/production",
    },
    bekasi: {
      title: "Jasa pasang paving block di Bekasi dan Cikarang",
      text: "Untuk halaman gudang atau area parkir, pisahkan luas jalur truk dari area kendaraan ringan. Sertakan foto permukaan lama, akses kendaraan, dan jam bongkar yang diizinkan. Jika material sudah tersedia, minta rincian upah pasang dan persiapan lahan saja.",
      action: "Minta estimasi pemasangan di Bekasi",
      path: "/jasa-pemasangan-paving-block#estimasi-pemasangan",
    },
    depok: {
      title: "Hitung kebutuhan paving block untuk rumah di Depok",
      text: "Untuk carport 3 × 5 m dan jalan masuk 1 × 4 m yang tidak tumpang tindih, luas bersihnya 19 m². Masukkan angka itu ke kalkulator sebelum menambahkan cadangan potongan. Jika truk tidak bisa masuk gang, sertakan jarak dari titik bongkar ke rumah saat meminta penawaran.",
      action: "Hitung anggaran material untuk rumah di Depok",
      path: "/harga-paving-block#estimasi-material",
    },
    jakarta: {
      title: "Pengiriman paving block dan jasa pasang di Jakarta",
      text: "Untuk proyek di Jakarta Barat, Selatan, Timur, Utara, atau Pusat, cek jam masuk kendaraan dan batas tinggi gerbang sebelum memilih jadwal kirim dari Cisauk. Jika lokasi berada di gang, ukur jarak dari tempat truk bisa berhenti ke area pemasangan. Minta biaya angkut lanjutan dirinci terpisah dari penurunan barang.",
      action: "Minta estimasi pemasangan di Jakarta",
      path: "/jasa-pemasangan-paving-block#estimasi-pemasangan",
    },
    bogor: {
      title: "Menghitung kebutuhan paving block di Kota dan Kabupaten Bogor",
      text: "Untuk halaman dengan jalur masuk miring, ukur panjang mengikuti permukaan yang akan dipasang. Pisahkan luas carport dan jalan masuk agar tidak terhitung dua kali. Sertakan kecamatan, foto kemiringan, arah aliran air, dan akses truk saat meminta estimasi persiapan lahan.",
      action: "Hitung anggaran material untuk proyek di Bogor",
      path: "/harga-paving-block#estimasi-material",
    },
  } as const)[slug] : null;

  const purchaseContext = slug === "tangerang"
    ? (isEn ? "Our physical factory is in Cisauk, Tangerang Regency. Confirm pickup or delivery arrangements before ordering." : "Pabrik fisik berada di Cisauk, Kabupaten Tangerang. Konfirmasi jadwal pengambilan atau pengiriman sebelum memesan.")
    : slug === "jakarta"
      ? (isEn ? "We supply all five Jakarta municipalities from Cisauk. For sites with restricted truck access, confirm the delivery route and offloading point." : "Pengiriman dari Cisauk melayani lima kota administrasi Jakarta. Jika akses truk terbatas, konfirmasikan rute dan titik penurunan barang.")
      : slug === "depok"
        ? (isEn ? "For residential projects in Depok, confirm the delivery address, access width and offloading area before ordering." : "Untuk proyek hunian di Depok, konfirmasi alamat, lebar akses kendaraan dan area penurunan sebelum pemesanan.")
        : slug === "bekasi"
          ? (isEn ? "For residential or industrial sites in Bekasi, including Cikarang, send the exact site address, truck access conditions, unloading point and required delivery schedule before requesting a quotation." : "Untuk kebutuhan paving block di Bekasi, termasuk proyek kawasan industri Cikarang, sertakan alamat proyek, akses truk, titik penurunan dan jadwal penerimaan material saat meminta penawaran.")
          : (isEn ? "For projects in Bogor City or Regency, share the exact address and road access, including any steep or narrow approaches, so the team can discuss delivery and installation requirements." : "Untuk proyek di Kota atau Kabupaten Bogor, sertakan alamat dan kondisi akses jalan, termasuk tanjakan atau jalan sempit jika ada, agar tim dapat mendiskusikan kebutuhan pengiriman dan pemasangan.");

  const customFaqsId = [
    {
      q: `Berapa harga material paving block per m² di ${regionName}?`,
      a: `Harga material paving block mulai ${BUSINESS_FACTS.pricing.materialStartingPriceDisplay.id}. Harga akhir mengikuti model, ketebalan, mutu beton, volume dan lokasi. Harga jasa pemasangan dihitung terpisah sesuai kondisi proyek. Material berasal dari pabrik Cisauk, Kabupaten Tangerang.`,
    },
    {
      q: `Berapa biaya pasang paving block per meter di ${regionName}?`,
      a: `Biaya pemasangan paving block per meter di ${regionName} bervariasi bergantung pada beberapa faktor kondisi lapangan, meliputi luas area keseluruhan (m²), kondisi tanah dasar, kebutuhan pemadatan tanah, penggunaan lapisan pasir abu batu, kanstein pengunci, pola pemasangan conblock, serta tingkat kemudahan akses lokasi proyek.`,
    },
    {
      q: `Mencari kontraktor pasang paving block untuk proyek di ${regionName}?`,
      a: `Kaha Block menyediakan layanan kontraktor pemasangan paving block terintegrasi untuk wilayah ${regionName}. Kami menggarap seluruh tahapan pengerjaan mulai dari perataan tanah, pemadatan tanah dasar, pengisian pasir abu batu, penyusunan paving block presisi, hingga penguncian dengan kanstein dan pemadatan akhir. Hubungi kami untuk penawaran harga resmi paket material dan jasa pasang.`,
    },
  ];

  const customFaqsEn = [
    {
      q: `What is the material price per m² in ${regionName}?`,
      a: `Material starts from ${BUSINESS_FACTS.pricing.materialStartingPriceDisplay.en}. Final pricing depends on model, thickness, grade, volume and site. Installation is quoted separately. Material is supplied from our Cisauk factory in Tangerang Regency.`,
    },
    {
      q: `How much does paving block installation cost per meter in ${regionName}?`,
      a: `Paving block installation costs per square meter in ${regionName} vary depending on several site conditions, including total area size (m²), subgrade soil conditions, compaction needs, stone dust bedding (pasir abu batu), edge curb (kanstein) locks, paving layout pattern, and accessibility of the project site.`,
    },
    {
      q: `Looking for a paving block installation contractor for a project in ${regionName}?`,
      a: `Kaha Block provides professional turnkey paving block contractor services across the ${regionName} area. We manage all phases from site grading, subgrade soil compaction, bedding sand application, precision paver laying, up to curbstone lock installation and final vibration compaction. Contact us to receive a complete material and installation package quote.`,
    },
  ];

  const baseCustomFaqs = isEn ? customFaqsEn : customFaqsId;
  const faqsToRender = [...baseCustomFaqs];

  // Append other baseline FAQs, skipping any that duplicate the questions we just added
  data.faqs.forEach((bf) => {
    const q = bf.q.toLowerCase();

    const isCommercialDuplicate =
      q.includes("estimasi harga") ||
      q.includes("biaya pasang") ||
      q.includes("biaya pemasangan") ||
      q.includes("estimated paving block price") ||
      q.includes("installation cost") ||
      q.includes("paving block price per") ||
      q.includes("biaya per meter") ||
      q.includes("harga per meter");

    if (!isCommercialDuplicate) {
      faqsToRender.push(bf);
    }
  });

  if (slug === "bekasi") {
    if (lang === "id") {
      faqsToRender.push({
        q: "Apakah Kaha Block melayani jual paving block dan jasa pasang di Cikarang?",
        a: "Ya. Cikarang termasuk wilayah Kabupaten Bekasi yang dilayani Kaha Block untuk pengadaan paving block/conblock langsung dari pabrik Cisauk serta jasa pemasangan. Kirim lokasi proyek di Cikarang, perkiraan luas area, dan kebutuhan material saja atau material + pemasangan untuk estimasi.",
      });
    } else {
      faqsToRender.push({
        q: "Does Kaha Block supply and install paving blocks in Cikarang?",
        a: "Yes. Cikarang is within Bekasi Regency service coverage for direct factory paving block supply from Cisauk and installation services. Send the project location, estimated area, and required scope for a quotation.",
      });
    }
  }

  if (slug === "tangerang") {
    if (lang === "id") {
      faqsToRender.push({
        q: "Di mana pabrik paving block K-300 press hidrolik di Tangerang?",
        a: "Pabrik utama kami yang memproduksi paving block press hidrolik berlokasi di Cisauk, Kabupaten Tangerang. Di fasilitas seluas 9.080 m² ini, PT Kaha Sukses Mandiri menggunakan mesin cetak press hidrolik full otomatis. Kami memproduksi conblock berkualitas dengan pilihan mutu beton K-250, K-300, dan K-400 sesuai dengan jenis produk dan kebutuhan spesifikasi proyek Anda.",
      });
    } else {
      faqsToRender.push({
        q: "Where is the K-300 hydraulic press paving block factory in Tangerang?",
        a: "Our primary manufacturing plant producing hydraulic press paving blocks is located in Cisauk, Tangerang Regency. Within this 9,080 m² facility, PT Kaha Sukses Mandiri operates fully automatic hydraulic press machinery. We manufacture quality concrete pavers with compressive strength options of K-250, K-300, and K-400 depending on the specific product type and project requirements.",
      });
    }
  }

  return (
    <>
      <JsonLd page={schemaPage} lang={lang} faqs={faqsToRender} />

      <PageHero
        variant={priorityCity ? "sales" : "default"}
        compactMobile={priorityCity}
        eyebrow={data.eyebrow}
        title={data.h1}
        description={isEn ? `Factory-direct paving blocks for ${regionName}, supplied from Cisauk with free delivery and offloading in Jabodetabek. Installation is available by quotation.` : `Jual paving block untuk ${regionName}, langsung dari produsen di Cisauk. Gratis kirim dan penurunan barang di Jabodetabek; tersedia jasa pasang sesuai penawaran.`}
      >
        {priorityCity && (
          <div className="space-y-3 text-white">
            <p className="text-sm">{isEn ? "Material starts from" : "Harga material mulai"} <strong className="block text-3xl font-heading">{BUSINESS_FACTS.pricing.materialStartingPriceDisplay[lang]}*</strong></p>
            <a id={`regional-${slug}-hero-whatsapp`} href={getWhatsAppUrl("primary", slug, lang)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#166534] px-6 py-3 font-bold text-white hover:bg-[#14532d] focus-visible:ring-2 focus-visible:ring-white">
              <MessageSquare className="w-5 h-5" aria-hidden="true" />
              {isEn ? "Check Price & Stock" : "Cek Harga & Stok via WhatsApp"}
            </a>
            <p className="text-xs text-slate-200">{BUSINESS_FACTS.pricing.scope[lang]}</p>
            {localGuide && <Link prefetch={false} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4" href={"/id" + localGuide.path}>{localGuide.action}</Link>}
          </div>
        )}
      </PageHero>

      <section aria-labelledby="regional-buying-guide" className="bg-white border-b border-stone-200 py-8 sm:py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="regional-buying-guide" className="text-xl sm:text-2xl font-bold font-heading text-slate-900">{localGuide?.title ?? (isEn ? `Ordering paving blocks for ${regionName}` : `Cara membeli paving block untuk ${regionName}`)}</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">{localGuide?.text ?? purchaseContext}</p>
            {slug === "tangerang" && !isEn && (
              <div className="mt-5 max-w-3xl">
                <h3 className="text-lg font-bold text-slate-900">Persiapan pengiriman paving ke BSD, Pagedangan, dan Serpong</h3>
                <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                  Jika proyek berada di dalam klaster, cek jam masuk truk dan batas kendaraan dari pengelola sebelum memesan. Sertakan foto akses dari gerbang hingga titik bongkar. Untuk carport, ukur panjang dan lebar bidang lalu tandai saluran air atau bak kontrol yang harus tetap bisa dibuka.
                </p>
                <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                  Bandingkan kondisi lahan Anda dengan <Link href="/id/projects" className="font-semibold text-primary underline">dokumentasi persiapan lahan dan pemasangan</Link>. Sebutkan apakah Anda memerlukan material saja atau sekaligus jasa pasang agar rincian biaya sesuai kebutuhan.
                </p>
              </div>
            )}
            <nav aria-label={isEn ? "Project area" : "Wilayah proyek"} className="mt-4 flex flex-wrap gap-2">
              {data.subregions.map((sub, idx) => (
                <a key={sub.name} href={`#${REGIONAL_SUBAREA_IDS[slug][idx]}`} className="rounded-full border border-slate-200 bg-surface px-3 py-2 text-xs sm:text-sm font-semibold text-primary hover:underline">{sub.name}</a>
              ))}
            </nav>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <Link href={`/${lang}/products`} className="rounded-xl border border-slate-200 p-4 font-semibold text-primary hover:underline">{isEn ? "Compare models & specifications" : "Bandingkan model & spesifikasi paving"}</Link>
              <Link href={`/${lang}/harga-paving-block#estimasi-material`} className="rounded-xl border border-slate-200 p-4 font-semibold text-primary hover:underline">{isEn ? "Calculate material cost per m²" : `Cek harga paving block per m² untuk ${regionName}`}</Link>
              <Link href={`/${lang}/projects/production`} className="rounded-xl border border-slate-200 p-4 font-semibold text-primary hover:underline">{isEn ? "See the Cisauk factory" : "Lihat pabrik paving block di Cisauk"}</Link>
            </div>
            <p className="mt-4 text-sm text-slate-700"><strong>{BUSINESS_FACTS.pricing.materialStartingPriceDisplay[lang]}*</strong>{" — "}{BUSINESS_FACTS.pricing.scope[lang]}{" "}{BUSINESS_FACTS.operations.deliveryPolicy.freeDeliveryAndOffloading[lang]}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <Link href={"/" + lang + "/blog/harga-paving-block-conblock-" + slug + "-2026"} className="text-primary hover:underline">{isEn ? "Pricing guide for " + regionName : "Panduan harga paving block " + regionName}</Link>
              <Link href={"/" + lang + "/jasa-pemasangan-paving-block#estimasi-pemasangan"} className="text-primary hover:underline">{isEn ? "Request an installation quotation" : `Estimasi jasa pasang paving block di ${regionName}`}</Link>
            </div>
            <p className="mt-4 text-sm text-slate-600">{isEn ? "For a quote, send the model, approximate area and delivery address. See our documented installations to compare models and completed applications." : "Untuk penawaran, kirim model, perkiraan luas dan alamat pengiriman. Lihat dokumentasi pekerjaan untuk membandingkan model dan hasil aplikasi."}{" "}<Link href={`/${lang}/projects`} className="text-primary font-semibold underline">{isEn ? "Project gallery" : "Galeri proyek"}</Link>.</p>
          </div>
        </section>

      <RegionalCatalog lang={lang} regionName={regionName} />

      {/* Factual Factory Origin & Logistics Transparency Banner */}
      <section className="bg-surface border-b border-stone-200/40 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-2 border-primary/20 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold font-heading mb-4">
                  <Factory className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isEn
                      ? "Factory Plant: Cisauk, Tangerang Regency"
                      : "Pabrik Utama: Cisauk, Kabupaten Tangerang"}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-heading text-slate-900 mb-3">
                  {isEn
                    ? "Direct Plant Shipments & Guaranteed Offloading"
                    : "Pengiriman Langsung Pabrik & Penurunan Material"}
                </h2>
                <p className="text-slate-600 text-sm sm:text-base font-sans leading-relaxed mb-4">
                  {data.factoryContextNotice}
                </p>
                {priorityCity && <p className="mb-4 text-slate-600 text-sm sm:text-base leading-relaxed">{data.heroDesc}</p>}
                <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-700 font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                    {BUSINESS_FACTS.address.street},{" "}
                    {BUSINESS_FACTS.address.locality}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-accent" aria-hidden="true" />
                    {data.deliveryNotice}
                  </span>
                </div>
              </div>

              <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={getWhatsAppUrl("primary", slug, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary hover:bg-primary-hover text-white font-bold px-6 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 text-sm transition-colors min-h-[44px]"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isEn ? "Check Price for My Location & Area" : "Cek Harga Sesuai Lokasi & Luas"}
                  </span>
                </a>
                <Link
                  href={`/${lang}/jasa-pemasangan-paving-block`}
                  className="bg-surface hover:bg-stone-200/60 text-slate-900 font-semibold px-6 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 text-sm border border-slate-300 transition-colors min-h-[44px]"
                >
                  <HardHat className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>
                    {isEn ? "Installation Info" : "Info Jasa Pasang"}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Long-form commercial intent content */}
      <section className="bg-white border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent font-heading">
              {isEn ? "SUPPLY • SALES • INSTALLATION" : "SUPPLIER • JUAL • JASA PASANG"}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-slate-900 tracking-tight">
              {seo.introTitle}
            </h2>
            <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
              {seo.introParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={"/" + lang + "/products"}
                className="inline-flex items-center rounded-lg border border-slate-200 bg-surface px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-primary hover:text-primary transition-colors"
              >
                {isEn ? "View Paving Products" : "Lihat Produk Paving Block"}
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
              <Link
                href={"/" + lang + "/harga-paving-block"}
                className="inline-flex items-center rounded-lg border border-slate-200 bg-surface px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-primary hover:text-primary transition-colors"
              >
                {isEn ? "Material Price per m²" : "Harga Material per m²"}
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
              <Link
                href={"/" + lang + "/jasa-pemasangan-paving-block"}
                className="inline-flex items-center rounded-lg border border-slate-200 bg-surface px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-primary hover:text-primary transition-colors"
              >
                {isEn ? "Installation & Contractor" : "Jasa Pasang & Kontraktor"}
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-surface border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {seo.intentTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {seo.intentIntro}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {seo.intentCards.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.035} className="h-full">
                <article className="h-full bg-white border border-slate-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits Grid */}
      <section className="bg-white border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.keyBenefits.map((benefit, idx) => (
              <ScrollReveal key={idx} delay={0.05 * idx} className="h-full">
                <div className="bg-surface border border-slate-200 rounded-xl p-6 h-full flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                      <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-600 text-sm font-sans leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Districts & Subregions */}
      <section className="bg-surface border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent block mb-2 font-heading">
              {isEn ? "Subregion Coverage" : "Cakupan Wilayah"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {data.subregionsTitle}
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base font-sans leading-relaxed">
              {data.subregionsIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {data.subregions.map((sub, idx) => (
              <div
                key={sub.name}
                id={REGIONAL_SUBAREA_IDS[slug][idx]}
                className="scroll-mt-28 bg-white border border-slate-200 rounded-xl p-5 hover:border-primary transition-colors shadow-xs"
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-bold font-heading text-slate-900">
                    {sub.name}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  {sub.useCase}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-xs font-semibold">
                  <a href="#pilihan-produk" className="text-primary underline">{isEn ? "Choose products" : "Pilih produk"}</a>
                  <Link prefetch={false} href={`/${lang}/harga-paving-block#estimasi-material`} className="text-primary underline">{isEn ? "Material cost" : "Harga material"}</Link>
                  <Link prefetch={false} href={`/${lang}/jasa-pemasangan-paving-block#estimasi-pemasangan`} className="text-primary underline">{isEn ? "Installation quote" : "Estimasi jasa pasang"}</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="bg-white border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-2 font-heading">
              {isEn ? "Applications" : "Aplikasi Proyek"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {data.useCaseSectionTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.useCases.map((uc, idx) => (
              <ScrollReveal key={idx} delay={0.05 * idx} className="h-full">
                <div className="bg-surface border border-slate-200 rounded-xl p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                      <Building2 className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                      {uc.title}
                    </h3>
                    <p className="text-slate-600 text-sm font-sans leading-relaxed">
                      {uc.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


      <section className="bg-surface border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {seo.projectTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {seo.projectIntro}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {seo.projectCards.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.04} className="h-full">
                <article className="h-full bg-white border border-slate-200 rounded-xl p-6">
                  <Building2 className="w-5 h-5 text-primary mb-3" aria-hidden="true" />
                  <h3 className="text-base sm:text-lg font-bold font-heading text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Service Context Notice / Commercial Contractor Focus */}
      <section className="bg-surface border-b border-stone-200/40 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-3">
            <HardHat className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
              {data.contractorSectionTitle || (isEn ? "Professional Laying & Sub-Base Preparation" : "Layanan Pemasangan Paving Block Presisi")}
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base font-sans leading-relaxed">
            {data.contractorSectionDesc || data.installationNotice}
          </p>
        </div>
      </section>

      {/* Trust Facts Grid */}
      <section className="bg-white border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {data.trustFactsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.trustFacts.map((tf, idx) => (
              <div
                key={idx}
                className="bg-surface border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold font-heading text-slate-900 mb-1">
                    {tf.label}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-sans leading-relaxed">
                    {tf.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="verify-supplier" className="bg-white border-b border-stone-200 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="verify-supplier" className="text-xl sm:text-3xl font-bold font-heading text-slate-900">{isEn ? `Verify your paving block supplier for ${regionName}` : `Cek pemasok paving block untuk ${regionName}`}</h2>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-700">
            {isEn ? "Kaha Block is the paving block brand of PT Kaha Sukses Mandiri. Manufacturing takes place at our Cisauk factory; the other regions listed are delivery and installation service areas." : "Kaha Block adalah merek paving block PT Kaha Sukses Mandiri. Produksi dilakukan di pabrik Cisauk; wilayah lain merupakan area pengiriman dan pemasangan, bukan lokasi cabang pabrik."}
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-surface p-5">
              <h3 className="font-bold text-slate-900">{isEn ? "Factory identity and product quality" : "Identitas pabrik dan mutu produk"}</h3>
              <dl className="mt-3 space-y-3 text-sm text-slate-700">
                <div><dt className="font-semibold">{isEn ? "Factory address" : "Alamat pabrik"}</dt><dd>{isEn ? BUSINESS_FACTS.address.formattedEn : BUSINESS_FACTS.address.formatted}</dd></div>
                <div><dt className="font-semibold">{isEn ? "Production" : "Produksi"}</dt><dd>{BUSINESS_FACTS.foundingYear} · {BUSINESS_FACTS.operations.facilityAreaDisplay} · {BUSINESS_FACTS.operations.machineryType[lang]}</dd></div>
                <div><dt className="font-semibold">{isEn ? "Quality evidence" : "Bukti mutu"}</dt><dd>{BUSINESS_FACTS.purchaseTerms.testedQuality[lang]} {isEn ? "Request test results for the product specification being quoted." : "Minta hasil uji untuk spesifikasi produk yang ditawarkan."}</dd></div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                <a href={BUSINESS_FACTS.maps.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">{isEn ? "Check Google Maps and customer reviews" : "Cek lokasi dan ulasan di Google Maps"}</a>
                <Link prefetch={false} href={`/${lang}/projects/production`} className="text-primary underline">{isEn ? "Factory documentation" : "Dokumentasi pabrik"}</Link>
                <Link prefetch={false} href={`/${lang}/about`} className="text-primary underline">{isEn ? "Company profile" : "Profil perusahaan"}</Link>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-surface p-5">
              <h3 className="font-bold text-slate-900">{isEn ? "What to confirm before paying" : "Yang perlu dikonfirmasi sebelum membayar"}</h3>
              <ul className="mt-3 space-y-3 text-sm text-slate-700">
                <li>{BUSINESS_FACTS.purchaseTerms.minimumOrder[lang]}</li>
                <li>{BUSINESS_FACTS.purchaseTerms.deliveryTiming[lang]}</li>
                <li>{BUSINESS_FACTS.purchaseTerms.payment[lang]}</li>
                <li>{isEn ? "Confirm product model, grade, thickness, quantity, delivery address and included installation work in the quotation." : "Pastikan model, mutu, ketebalan, volume, alamat kirim dan lingkup pemasangan tercantum dalam penawaran."}</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                <Link prefetch={false} href={`/${lang}/jasa-pemasangan-paving-block#estimasi-pemasangan`} className="text-primary underline">{isEn ? "Installation scope and estimate" : "Estimasi jasa pasang paving block"}</Link>
                <Link prefetch={false} href={`/${lang}/projects`} className="text-primary underline">{isEn ? "Field documentation" : "Dokumentasi lapangan"}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7C. REGIONAL PRICING STARTING CONVERSION BLOCK
         ========================================================================= */}
      <section className="bg-dark text-white border-b border-stone-800 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="bg-stone-900/90 border border-stone-700/80 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-md text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent font-heading block mb-2">
              {isEn ? `PRICING & QUOTATION FOR ${slug.toUpperCase()}` : `PENAWARAN HARGA ${slug.toUpperCase()}`}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white font-heading tracking-tight mb-3">
              {isEn
                ? `${slug.charAt(0).toUpperCase() + slug.slice(1)} Paving Block Prices Starting from Rp90,000/m²*`
                : `Harga Paving Block ${slug.charAt(0).toUpperCase() + slug.slice(1)} Mulai Rp90.000/m²*`}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto mb-8">
              {isEn
                ? `Direct from the Cisauk factory with free delivery & offloading across Greater Jakarta. Send your project location + estimated area in ${slug === "jakarta" ? "Jakarta" : slug.charAt(0).toUpperCase() + slug.slice(1)}.`
                : `Langsung dari pabrik Cisauk dengan gratis pengiriman & penurunan untuk Jabodetabek. Kirim lokasi + perkiraan luas proyek di ${slug === "jakarta" ? "Jakarta" : slug.charAt(0).toUpperCase() + slug.slice(1)}.`}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-4">
              <a
                href={getWhatsAppUrl("primary", `regional-pricing:${slug}`, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-heading tracking-wide uppercase min-h-[44px]"
              >
                <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
                <span>
                  {isEn
                    ? "Check Price for My Location & Area"
                    : "Cek Harga Sesuai Lokasi & Luas"}
                </span>
              </a>
              <a
                href={getWhatsAppUrl("secondary", `regional-installation:${slug}`, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent hover:bg-white/5 text-white px-7 py-3.5 rounded-xl font-bold text-sm border border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white font-heading tracking-wide uppercase min-h-[44px]"
              >
                <MessageSquare className="w-4 h-4 mr-2 text-accent" aria-hidden="true" />
                <span>{isEn ? "Estimate Materials + Installation" : "Estimasi Material + Pasang"}</span>
              </a>
            </div>
            <p className="text-xs text-slate-400 font-sans italic max-w-xl mx-auto">
              {isEn
                ? "*Final pricing may vary based on specifications, order volume, project location, and service requirements."
                : "*Harga dapat menyesuaikan spesifikasi, jumlah pemesanan, lokasi proyek, dan kebutuhan layanan."}
            </p>
            <Link
              href={"/" + lang + "/harga-paving-block"}
              className="mt-4 inline-flex items-center text-sm font-bold text-accent hover:text-white transition-colors"
            >
              <span>{isEn ? "View Material Price per m²" : "Lihat Harga Material per m²"}</span>
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>
      </section>


      <section className="bg-surface border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent font-heading">
              {isEn ? "PRICE & PROJECT SCOPE" : "HARGA & RUANG LINGKUP PROYEK"}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {seo.costTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {seo.costIntro}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {seo.costFactors.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.035} className="h-full">
                <article className="h-full bg-white border border-slate-200 rounded-xl p-6">
                  <h3 className="text-base font-bold font-heading text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* City Specific FAQs */}
      <section className="bg-surface border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {isEn
                ? "Frequently Asked Questions"
                : "Pertanyaan Umum Pengadaan & Pemasangan"}
            </h2>
          </div>

          <div className="space-y-4">
            {faqsToRender.map((item, idx) => (
              <details
                key={idx}
                className="bg-white border border-slate-200 rounded-xl p-6 group [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer font-bold font-heading text-slate-900 text-base sm:text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm min-h-[44px]">
                  <span>{item.q}</span>
                  <ChevronDown className="w-5 h-5 text-slate-500 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-4 text-slate-600 text-sm sm:text-base font-sans leading-relaxed border-t border-slate-100 pt-4">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other Regions Navigation */}
      <section className="bg-white border-b border-stone-200/40 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h3 className="text-lg sm:text-xl font-bold font-heading text-slate-900">
              {isEn
                ? "Explore Other Service Regions in Jabodetabek"
                : "Lihat Area Layanan Paving Block Lainnya di Jabodetabek"}
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {otherRegions.map((otherSlug) => {
              const otherReg = REGIONAL_PAGES_DATA[otherSlug][lang];
              return (
                <Link
                  key={otherSlug}
                  href={`/${lang}/area-layanan/${otherSlug}`}
                  className="bg-surface border border-slate-200 hover:border-primary rounded-xl p-4 text-center block transition-all group min-h-[44px]"
                >
                  <MapPin className="w-4 h-4 text-primary mx-auto mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-xs sm:text-sm font-bold font-heading text-slate-900 block capitalize">
                    Paving Block {otherReg.slug}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold font-heading tracking-tight mb-4">
            {data.ctaHeading}
          </h2>
          <p className="text-slate-200 text-sm sm:text-lg max-w-2xl mx-auto mb-8 font-sans leading-relaxed">
            {data.ctaDesc}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={getWhatsAppUrl("secondary", slug, lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-hover text-slate-900 font-bold px-7 py-3.5 rounded-xl inline-flex items-center gap-2.5 transition-colors text-sm sm:text-base shadow-sm min-h-[44px]"
            >
              <MessageSquare className="w-5 h-5" aria-hidden="true" />
              <span>
                {isEn ? "WhatsApp Fast Quote" : "Konsultasi Fast-Response"}
              </span>
            </a>
            <Link
              href={`/${lang}/contact`}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl inline-flex items-center gap-2 transition-colors text-sm sm:text-base border border-white/20 min-h-[44px]"
            >
              <span>{isEn ? "Contact Page" : "Halaman Kontak"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
