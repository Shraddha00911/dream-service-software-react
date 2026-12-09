export const PESTWORLD_SCHEMA_IMAGE =
  "https://dreamservicesoftware.com/images/pestworld-2026-dream-booth-crowd.jpg";

export function createPestWorldSchema({
  canonical,
  title,
  description,
  publishedTime,
  modifiedTime,
}) {
  const publishedDate = publishedTime.slice(0, 10);
  const modifiedDate = modifiedTime.slice(0, 10);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://dreamservicesoftware.com/#organization",
        name: "Dream Service Software",
        url: "https://dreamservicesoftware.com/",
        foundingDate: "2012",
        logo: "https://dreamservicesoftware.com/wp-content/uploads/2021/10/DSS-logo-1.png",
        sameAs: [
          "https://www.facebook.com/dreamservicecrm",
          "https://www.linkedin.com/company/dream-service-software",
          "https://www.instagram.com/dreamservicesoftware/",
        ],
      },
      {
        "@type": "Person",
        "@id": "https://dreamservicesoftware.com/#author",
        name: "Dream Service Software",
        worksFor: {
          "@id": "https://dreamservicesoftware.com/#organization",
        },
      },
      {
        "@type": "Article",
        headline: title,
        description,
        datePublished: publishedDate,
        dateModified: modifiedDate,
        image: PESTWORLD_SCHEMA_IMAGE,
        mainEntityOfPage: canonical,
        publisher: {
          "@id": "https://dreamservicesoftware.com/#organization",
        },
        wordCount: 856,
        author: {
          "@id": "https://dreamservicesoftware.com/#author",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://dreamservicesoftware.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: title,
            item: canonical,
          },
        ],
      },
    ],
  };
}
