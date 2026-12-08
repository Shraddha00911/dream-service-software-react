export const PEST_CONTROL_CRM_ORGANIZATION_ID =
  "https://dreamservicesoftware.com#Organization";
export const PEST_CONTROL_CRM_AUTHOR_ID =
  "https://dreamservicesoftware.com#nitesh-jain";

const namedEntities = {
  amp: "&",
  apos: "'",
  hellip: "…",
  laquo: "«",
  ldquo: "“",
  lsquo: "‘",
  mdash: "—",
  nbsp: " ",
  ndash: "–",
  quot: '"',
  raquo: "»",
  rdquo: "”",
  rsquo: "’",
};

export function decodeHtmlEntities(value) {
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, reference) => {
    if (reference.startsWith("#x")) {
      return String.fromCodePoint(parseInt(reference.slice(2), 16));
    }
    if (reference.startsWith("#")) {
      return String.fromCodePoint(parseInt(reference.slice(1), 10));
    }
    return namedEntities[reference.toLowerCase()] || entity;
  });
}

export function extractPestControlCrmFaqs(articleHtml) {
  const faqSection = articleHtml.match(/<h2>\s*FAQ\s*<\/h2>([\s\S]*?)(?=<hr\b|$)/i)?.[1];
  if (!faqSection) {
    throw new Error("Cannot generate Pest Control CRM schema: the article has no FAQ section.");
  }

  const toPlainText = (value) =>
    decodeHtmlEntities(value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
  const faqs = [...faqSection.matchAll(/<p>\s*<strong>([\s\S]*?)<\/strong>([\s\S]*?)<\/p>/gi)]
    .map(([, question, answer]) => ({
      question: toPlainText(question),
      answer: toPlainText(answer),
    }));

  if (faqs.length !== 7) {
    throw new Error(
      `Cannot generate Pest Control CRM schema: expected 7 FAQ entries, found ${faqs.length}.`
    );
  }

  return faqs;
}

export function createPestControlCrmSchema({
  canonical,
  title,
  publishedTime,
  modifiedTime,
  faqs,
}) {
  if (faqs.length !== 7) {
    throw new Error(
      `Cannot generate Pest Control CRM schema: expected 7 FAQ entries, found ${faqs.length}.`
    );
  }

  return {
    "@context": "https://schema.org/",
    "@graph": [
      {
        "@type": "Organization",
        "@id": PEST_CONTROL_CRM_ORGANIZATION_ID,
        name: "Dream Service Software",
        url: "https://dreamservicesoftware.com",
        description:
          "Operator-built CRM and ERP for pest control. Privately owned, 14 years, still operating.",
        foundingDate: "2012",
        sameAs: [
          "https://www.facebook.com/dreamservicecrm",
          "https://www.linkedin.com/company/dream-service-software",
          "https://www.instagram.com/dreamservicesoftware/",
        ],
        ownershipFundingInfo: "Still privately owned.",
        logo: {
          "@type": "ImageObject",
          url: "https://dreamservicesoftware.com/wp-content/uploads/2021/10/DSS-logo-1.png",
          width: "592",
          height: "206",
        },
      },
      {
        "@type": "Person",
        "@id": PEST_CONTROL_CRM_AUTHOR_ID,
        name: "Nitesh Jain",
        jobTitle: "Founder",
        worksFor: { "@id": PEST_CONTROL_CRM_ORGANIZATION_ID },
        knowsAbout: [
          "pest control software",
          "CRM",
          "ERP",
          "WDO/NPMA-33",
          "route optimization",
          "recurring service plans",
        ],
      },
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        headline: title,
        mainEntityOfPage: { "@id": canonical },
        datePublished: publishedTime,
        dateModified: modifiedTime,
        author: { "@id": PEST_CONTROL_CRM_AUTHOR_ID },
        publisher: { "@id": PEST_CONTROL_CRM_ORGANIZATION_ID },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      },
    ],
  };
}
