import { dictionaries, Locale } from "@/lib/dictionary";
import { BUSINESS_FACTS } from "@/lib/business-facts";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Instagram, Facebook } from "lucide-react";

export default function Footer({ lang }: { lang: Locale }) {
  const dict = dictionaries[lang];
  const currentYear = new Date().getFullYear();

  const primaryWaUrl =
    lang === "en"
      ? BUSINESS_FACTS.contact.whatsappPrimaryUrlEn
      : BUSINESS_FACTS.contact.whatsappPrimaryUrl;

  return (
    <footer aria-label="Site Footer" className="bg-footer text-white py-12 sm:py-14 md:py-16 border-t-[6px] border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {/* Brand & Brief */}
          <div className="space-y-4 sm:space-y-6">
            <Link prefetch={false}
              href={`/${lang}`}
              aria-label={lang === "en" ? "KAHA BLOCK - Home" : "KAHA BLOCK - Beranda"}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              <div className="relative w-[180px] md:w-[220px] h-[50px] md:h-[60px]">
                <Image
                  src="/footer-logo.png"
                  alt={`${BUSINESS_FACTS.brandName} - ${BUSINESS_FACTS.legalName}`}
                  fill
                  loading="lazy"
                  fetchPriority="low"
                  className="object-contain object-left"
                  sizes="(max-width: 768px) 180px, 220px"
                />
              </div>
            </Link>
            <p className="text-gray-300 leading-relaxed font-sans text-sm">
              {dict.home.companyBrief}
            </p>
            <p className="text-accent font-semibold italic text-sm mt-4">
              &quot;{dict.footer.tagline}&quot;
            </p>
          </div>

          {/* Navigation Menu */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 font-heading">{dict.footer.menuTitle}</h3>
            <ul className="space-y-3 sm:space-y-4 font-sans text-sm sm:text-base">
              {[
                { href: `/${lang}`, label: dict.nav.home },
                { href: `/${lang}/about`, label: dict.nav.about },
                { href: `/${lang}/products`, label: dict.nav.products },
                { href: `/${lang}/harga-paving-block`, label: lang === "en" ? "Paving Block Prices" : "Harga Paving Block" },
                {
                  href: `/${lang}/jasa-pemasangan-paving-block`,
                  label: lang === "en" ? "Installation Services" : "Jasa Pemasangan",
                },
                {
                  href: `/${lang}/area-layanan`,
                  label: lang === "en" ? "Service Areas" : "Area Layanan",
                },
                { href: `/${lang}/projects`, label: dict.nav.projects },
                { href: `/${lang}/blog`, label: dict.nav.blog },
                { href: `/${lang}/contact`, label: dict.nav.contact },
              ].map((link) => (
                <li key={link.href}>
                  <Link prefetch={false}
                    href={link.href}
                    className="text-gray-300 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded py-0.5 inline-flex items-center min-h-[44px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 font-heading">{dict.footer.contactTitle}</h3>
            <ul className="space-y-3.5 sm:space-y-4 font-sans text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-accent mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-gray-300 min-w-0 flex-1 break-words">
                  {lang === "en" ? BUSINESS_FACTS.address.formattedEn : BUSINESS_FACTS.address.formatted}
                  <a href={BUSINESS_FACTS.maps.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="block mt-1 text-gray-300 underline underline-offset-2 hover:text-white py-2">
                    {lang === "en" ? "View Kaha Block on Google Maps" : "Lihat lokasi Kaha Block di Google Maps"}
                  </a>
                  <a href="https://search.google.com/local/writereview?placeid=ChIJtWieWG7kaS4RIWUpK23M_fs" target="_blank" rel="noopener noreferrer" className="block text-gray-300 underline underline-offset-2 hover:text-white py-2">
                    {lang === "en" ? "Used our services? Leave a review" : "Sudah menggunakan layanan kami? Berikan ulasan"}
                  </a>
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-accent mr-3 flex-shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${BUSINESS_FACTS.contact.primaryPhoneE164}`}
                  className="text-gray-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded break-words py-1 min-h-[44px] inline-flex items-center"
                >
                  {BUSINESS_FACTS.contact.primaryPhoneDisplay}
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-accent mr-3 flex-shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_FACTS.contact.email}`}
                  className="text-gray-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded break-words py-1 min-h-[44px] inline-flex items-center"
                >
                  {BUSINESS_FACTS.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social & WhatsApp */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 font-heading">{dict.footer.socialTitle}</h3>
            <div className="space-y-3.5 sm:space-y-4">
              <div className="flex items-center space-x-3">
                <a
                  href={BUSINESS_FACTS.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Kaha Block @kahablock"
                  className="bg-slate-800 p-2.5 sm:p-3 rounded-full hover:bg-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent min-w-[44px] min-h-[44px] flex items-center justify-center flex-shrink-0"
                >
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-white" aria-hidden="true" />
                </a>
                <div className="flex flex-wrap items-center gap-x-1.5 text-gray-300 text-sm font-sans">
                  <a
                    href={BUSINESS_FACTS.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram Kaha Block @kahablock"
                    className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded py-0.5 min-h-[44px] inline-flex items-center"
                  >
                    @kahablock
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <a
                  href={BUSINESS_FACTS.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Kaha Block - Richard Kahablock id"
                  className="bg-slate-800 p-2.5 sm:p-3 rounded-full hover:bg-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent min-w-[44px] min-h-[44px] flex items-center justify-center flex-shrink-0"
                >
                  <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-white" aria-hidden="true" />
                </a>
                <div className="flex flex-wrap items-center gap-x-1.5 text-gray-300 text-sm font-sans">
                  <a
                    href={BUSINESS_FACTS.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook Kaha Block - Richard Kahablock id"
                    className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded py-0.5 min-h-[44px] inline-flex items-center"
                  >
                    {dict.footer.facebookText}
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-5 sm:mt-6">
              <a
                href={primaryWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] w-full sm:w-auto bg-[#25D366] text-white px-5 sm:px-6 py-2.5 rounded-full font-bold text-sm hover:bg-green-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 sm:mt-12 pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left text-xs sm:text-sm text-gray-400 font-sans">
          <div className="text-center md:text-left">
            <p>&copy; {currentYear} {dict.footer.rights}</p>
            <p className="mt-2 text-xs text-gray-300">
              {lang === "en" ? "Kaha Block is a brand of " : "Kaha Block merupakan brand dari "}
              <a href="https://kahasuksesmandiri.com/" className="underline underline-offset-2 hover:text-white">PT Kaha Sukses Mandiri</a>.
            </p>
            <p className="mt-1 text-xs font-normal normal-case tracking-normal text-gray-400">{lang === "en" ? "Website managed by" : "Website dikelola oleh"}{" "}<a href="https://www.ghotech.web.id/id" rel="nofollow" className="inline-flex min-h-6 items-center rounded underline underline-offset-2 hover:text-white focus-visible:outline focus-visible:outline-2">GHO TECH</a></p>
          </div>
          {dict.footer.serviceArea && (
            <p className="text-gray-400 text-xs max-w-xl text-center md:text-right">
              {dict.footer.serviceArea}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
