import { SITE_CONFIG } from "@/constants/site";

/*
 * Structured data (schema.org JSON-LD) built only from real site content.
 * No ratings, reviews, prices or client names: add those only when they are genuine.
 * Validate with https://search.google.com/test/rich-results after deploying.
 */

const { url, name } = SITE_CONFIG;

/**
 * Open Graph fields every page needs. Next.js merges metadata shallowly, so a page
 * that sets its own `openGraph` must spread this in or these fields are lost.
 */
export const BASE_OPEN_GRAPH = {
  type: "website",
  locale: SITE_CONFIG.locale,
  siteName: name,
};

export const ORGANIZATION_ID = `${url}/#organization`;
export const WEBSITE_ID = `${url}/#website`;

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name,
    url,
    logo: {
      "@type": "ImageObject",
      url: `${url}/logo.png`,
      width: 512,
      height: 512,
    },
    slogan: SITE_CONFIG.tagline,
    description: SITE_CONFIG.seoDescription,
    email: SITE_CONFIG.contact.email,
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
    knowsAbout: SITE_CONFIG.expertiseList,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE_CONFIG.contact.email,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: SITE_CONFIG.contact.supportEmail,
        availableLanguage: ["English"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${name} Services`,
      itemListElement: SITE_CONFIG.services.map((service) => ({
        "@type": "Offer",
        itemOffered: serviceJsonLd(service),
      })),
    },
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url,
    name,
    description: SITE_CONFIG.seoDescription,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function serviceJsonLd(service) {
  return {
    "@type": "Service",
    "@id": `${url}/services#${service.id}`,
    name: service.title,
    serviceType: service.category,
    description: service.description,
    url: `${url}/services#${service.id}`,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: "Worldwide",
  };
}

export function faqJsonLd() {
  return {
    "@type": "FAQPage",
    "@id": `${url}/#faq`,
    mainEntity: SITE_CONFIG.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}

/** Wraps nodes in one @graph document. */
export function graph(...nodes) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
