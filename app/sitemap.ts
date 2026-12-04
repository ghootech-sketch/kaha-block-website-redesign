import { MetadataRoute } from "next";
import { allArticlesId, allArticlesEn } from "@/lib/blog-data";
import { PRODUCT_SLUGS } from "@/lib/products-data";
import { getAllVideos } from "@/lib/video-data";
import { SITE_URL } from "@/lib/site-config";

/**
 * Helper to derive blog hub lastModified date from the latest article.updatedAt in a given locale.
 * Prevents arbitrary hardcoding while maintaining truthful source-driven freshness.
 */
function getLatestArticleUpdate(posts: Array<{ updatedAt: string }>): Date | undefined {
  const timestamps = posts
    .map((post) => new Date(`${post.updatedAt}T00:00:00.000Z`).getTime())
    .filter(Number.isFinite);

  if (timestamps.length === 0) return undefined;

  return new Date(Math.max(...timestamps));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ["id", "en"] as const;
  const coreRoutes = [
    "",
    "/about",
    "/products",
    "/projects",
    "/projects/production",
    "/blog",
    "/contact",
    "/jasa-pemasangan-paving-block",
    "/harga-paving-block",
    "/paving-block-warna",
    "/area-layanan",
    "/area-layanan/jakarta",
    "/area-layanan/tangerang",
    "/area-layanan/bekasi",
    "/area-layanan/depok",
    "/area-layanan/bogor",
  ] as const;

  const sitemapEntries: MetadataRoute.Sitemap = [];

  /**
   * Timestamps for core static routes correspond strictly to verified repository material changes.
   * These timestamps are intentionally stable and must ONLY change when a route receives a meaningful
   * content or architecture update. Do NOT use request/build time (new Date() or Date.now()).
   * 
   * - Homepage "": 2026-10-18 (metadata CTR + intent segmentation update)
   * - About "/about": 2026-10-18 (brand/legal metadata update)
   * - Products Hub "/products": 2026-10-18 (price-intent metadata update)
   * - Production Gallery "/projects/production": 2026-10-01T17:18:11.000Z (commit 838afe61 - Phase 3 first-party evidence pass)
   * - Installation Service "/jasa-pemasangan-paving-block": 2026-10-18 (contractor intent + metadata update)
   * - Jakarta & Tangerang regional pages: 2026-10-18 (CTR metadata update)
   * 
   * Note: Routes without established material modification dates (e.g., /projects, /contact, /area-layanan)
   * intentionally omit lastModified rather than fabricating an arbitrary date.
   */
  const CORE_ROUTE_LAST_MODIFIED: Record<string, string> = {
    "": "2026-12-04T00:00:00.000Z",
    "/about": "2026-11-22T00:00:00.000Z",
    "/projects": "2026-11-22T00:00:00.000Z",
    "/products": "2026-11-30T00:00:00.000Z",
    "/projects/production": "2026-11-30T00:00:00.000Z",
    "/jasa-pemasangan-paving-block": "2026-11-30T00:00:00.000Z",
    "/harga-paving-block": "2026-11-30T00:00:00.000Z",
    "/paving-block-warna": "2026-11-27T00:00:00.000Z",
    "/area-layanan": "2026-12-02T00:00:00.000Z",
    "/area-layanan/jakarta": "2026-12-04T00:00:00.000Z",
    "/area-layanan/tangerang": "2026-12-04T00:00:00.000Z",
    "/area-layanan/bekasi": "2026-12-04T00:00:00.000Z",
    "/area-layanan/depok": "2026-12-04T00:00:00.000Z",
    "/area-layanan/bogor": "2026-12-04T00:00:00.000Z",
  };

  // Shared product page template timestamp (commit 838afe61 - shared product detail page evidence update)
  const SHARED_PRODUCT_PAGE_LASTMOD = new Date("2026-11-27T00:00:00.000Z");
  // Only these individual product pages received metadata/content changes on 2026-10-18.
  const PRODUCT_PAGE_LAST_MODIFIED: Record<string, string> = {
    "truepave": "2026-10-18T00:00:00.000Z",
    "paving-hexagonal": "2026-11-23T00:00:00.000Z",
    "topi-uskup": "2026-10-18T00:00:00.000Z",
  };

  // 1. Core static pages
  locales.forEach((locale) => {
    coreRoutes.forEach((route) => {
      let lastModifiedDate: Date | undefined = undefined;

      if (route === "/blog") {
        lastModifiedDate =
          locale === "id"
            ? getLatestArticleUpdate(allArticlesId)
            : getLatestArticleUpdate(allArticlesEn);
      } else if (CORE_ROUTE_LAST_MODIFIED[route]) {
        lastModifiedDate = new Date(CORE_ROUTE_LAST_MODIFIED[route]);
      }

      sitemapEntries.push({
        url: `${SITE_URL}/${locale}${route}`,
        ...(lastModifiedDate ? { lastModified: lastModifiedDate } : {}),
        changeFrequency: "monthly",
        priority: route === "" ? 1.0 : route === "/products" || route === "/blog" ? 0.9 : 0.8,
        alternates: {
          languages: {
            "id-ID": `${SITE_URL}/id${route}`,
            en: `${SITE_URL}/en${route}`,
            "x-default": `${SITE_URL}/id${route}`,
          },
        },
      });
    });
  });

  // 2. Individual Product Detail Pages
  locales.forEach((locale) => {
    PRODUCT_SLUGS.forEach((slug) => {
      sitemapEntries.push({
        url: `${SITE_URL}/${locale}/products/${slug}`,
        lastModified: PRODUCT_PAGE_LAST_MODIFIED[slug]
          ? new Date(Math.max(new Date(PRODUCT_PAGE_LAST_MODIFIED[slug]).getTime(), SHARED_PRODUCT_PAGE_LASTMOD.getTime()))
          : SHARED_PRODUCT_PAGE_LASTMOD,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: {
            "id-ID": `${SITE_URL}/id/products/${slug}`,
            en: `${SITE_URL}/en/products/${slug}`,
            "x-default": `${SITE_URL}/id/products/${slug}`,
          },
        },
      });
    });
  });

  // Commercial article links updated on 2026-11-30 to point to the material calculator.
  const COMMERCIAL_LINK_UPDATE = new Date("2026-11-30T00:00:00.000Z");
  const COMMERCIAL_LINK_ARTICLES = new Set([
    "mutu-beton-k250-k300-k400-paving-block",
    "topi-uskup-pengunci-paving-block-jalan-lingkungan",
    "harga-paving-block-conblock-kabupaten-tangerang-2026",
    "harga-paving-block-conblock-jabodetabek-2026",
  ]);
  const articleLastModified = (article: { slug: string; updatedAt: string }) => {
    const date = new Date(article.updatedAt + "T00:00:00.000Z");
    return (COMMERCIAL_LINK_ARTICLES.has(article.slug) || article.slug.startsWith("harga-paving-block-conblock-") || ["jasa-pasang-paving-block-biaya-borongan-checklist-proyek", "persiapan-sebelum-pemasangan-paving-block"].includes(article.slug)) && date < COMMERCIAL_LINK_UPDATE
      ? COMMERCIAL_LINK_UPDATE
      : date;
  };

  // 3. Indonesian Blog Articles
  allArticlesId.forEach((article) => {
    sitemapEntries.push({
      url: `${SITE_URL}/id/blog/${article.slug}`,
      lastModified: articleLastModified(article),
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          "id-ID": `${SITE_URL}/id/blog/${article.slug}`,
          en: `${SITE_URL}/en/blog/${article.slug}`,
          "x-default": `${SITE_URL}/id/blog/${article.slug}`,
        },
      },
    });
  });

  // 4. English Blog Articles
  allArticlesEn.forEach((article) => {
    sitemapEntries.push({
      url: `${SITE_URL}/en/blog/${article.slug}`,
      lastModified: articleLastModified(article),
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          "id-ID": `${SITE_URL}/id/blog/${article.slug}`,
          en: `${SITE_URL}/en/blog/${article.slug}`,
          "x-default": `${SITE_URL}/id/blog/${article.slug}`,
        },
      },
    });
  });

  // 5. Video Watch Pages (15 videos x 2 locales = 30 URLs)
  const videoItems = getAllVideos();
  locales.forEach((locale) => {
    videoItems.forEach((video) => {
      sitemapEntries.push({
        url: `${SITE_URL}/${locale}/videos/${video.slug}`,
        lastModified: new Date(video.publishedAt),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            "id-ID": `${SITE_URL}/id/videos/${video.slug}`,
            en: `${SITE_URL}/en/videos/${video.slug}`,
            "x-default": `${SITE_URL}/id/videos/${video.slug}`,
          },
        },
      });
    });
  });

  return sitemapEntries;
}
