export const pestWorldEventMetadata = {
  title: "Thanks for Visiting Dream at PestWorld 2026 | Dream Service Software",
  description:
    "Thanks for visiting Dream at PestWorld 2026 in Grapevine, TX. Read what operators told us at the show, or talk to us about a demo.",
  canonical: "https://dreamservicesoftware.com/events/pestworld-2026",
  robots: "index, follow",
  schemaName: "Thanks for Visiting Dream at PestWorld 2026",
};

export const pestWorldEventStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Dream Service Software",
      url: "https://dreamservicesoftware.com",
      parentOrganization: {
        "@type": "Organization",
        name: "Quacito LLC",
      },
      foundingDate: "2012",
      areaServed: "US",
    },
    {
      "@type": "WebPage",
      name: pestWorldEventMetadata.schemaName,
      url: pestWorldEventMetadata.canonical,
      about: {
        "@type": "Event",
        name: "PestWorld 2026",
        startDate: "2026-10-20",
        endDate: "2026-10-23",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: "Gaylord Texan Resort & Convention Center",
          address: {
            "@type": "PostalAddress",
            streetAddress: "1501 Gaylord Trail",
            addressLocality: "Grapevine",
            addressRegion: "TX",
            postalCode: "76051",
            addressCountry: "US",
          },
        },
        organizer: {
          "@type": "Organization",
          name: "National Pest Management Association",
          url: "https://www.npmapestworld.org",
        },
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
          name: "PestWorld 2026",
          item: pestWorldEventMetadata.canonical,
        },
      ],
    },
  ],
};
