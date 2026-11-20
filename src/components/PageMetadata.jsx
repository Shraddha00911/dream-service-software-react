import { useEffect } from "react";

export default function PageMetadata({
  title,
  description,
  canonical,
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  modifiedTime,
  publishedTime,
  openGraphDescription = description,
  openGraphType = "article",
  openGraphImage,
  openGraphImageWidth,
  openGraphImageHeight,
  openGraphImageType,
  author,
  twitterReadingTime,
  siteVerification,
}) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const tags = [
      { attribute: "name", key: "description", content: description ?? null },
      { attribute: "name", key: "robots", content: robots },
      ...(siteVerification
        ? [{ attribute: "name", key: "google-site-verification", content: siteVerification }]
        : []),
      { attribute: "property", key: "og:locale", content: "en_US" },
      { attribute: "property", key: "og:type", content: openGraphType },
      { attribute: "property", key: "og:title", content: title },
      { attribute: "property", key: "og:description", content: openGraphDescription },
      { attribute: "property", key: "og:url", content: canonical },
      {
        attribute: "property",
        key: "og:site_name",
        content: "Pest Control CRM Software | Pest Management Software - Dream Service Software",
      },
      ...(modifiedTime
        ? [{ attribute: "property", key: "article:modified_time", content: modifiedTime }]
        : []),
      ...(publishedTime
        ? [{ attribute: "property", key: "article:published_time", content: publishedTime }]
        : []),
      { attribute: "property", key: "og:image", content: openGraphImage ?? null },
      ...(openGraphImageWidth
        ? [{ attribute: "property", key: "og:image:width", content: openGraphImageWidth }]
        : []),
      ...(openGraphImageHeight
        ? [{ attribute: "property", key: "og:image:height", content: openGraphImageHeight }]
        : []),
      ...(openGraphImageType
        ? [{ attribute: "property", key: "og:image:type", content: openGraphImageType }]
        : []),
      ...(author ? [{ attribute: "name", key: "author", content: author }] : []),
      { attribute: "name", key: "twitter:card", content: "summary_large_image" },
      {
        attribute: "name",
        key: "twitter:label1",
        content: author ? "Written by" : twitterReadingTime ? "Est. reading time" : null,
      },
      { attribute: "name", key: "twitter:data1", content: author ?? twitterReadingTime ?? null },
      {
        attribute: "name",
        key: "twitter:label2",
        content: author && twitterReadingTime ? "Est. reading time" : null,
      },
      {
        attribute: "name",
        key: "twitter:data2",
        content: author && twitterReadingTime ? twitterReadingTime : null,
      },
    ];

    const restoreTags = tags.map(({ attribute, key, content }) => {
      const existing = Array.from(document.head.querySelectorAll(`meta[${attribute}]`)).find(
        (element) => element.getAttribute(attribute) === key
      );

      if (content === null) {
        if (!existing) {
          return () => {};
        }

        const parent = existing.parentNode;
        const nextSibling = existing.nextSibling;
        existing.remove();

        return () => {
          if (parent) {
            parent.insertBefore(existing, nextSibling?.parentNode === parent ? nextSibling : null);
          }
        };
      }

      const element = existing || document.createElement("meta");
      const previousContent = existing?.getAttribute("content");

      element.setAttribute(attribute, key);
      element.setAttribute("content", content);

      if (!existing) {
        document.head.appendChild(element);
      }

      return () => {
        if (existing) {
          if (previousContent === null) {
            existing.removeAttribute("content");
          } else {
            existing.setAttribute("content", previousContent);
          }
        } else {
          element.remove();
        }
      };
    });

    const existingCanonical = Array.from(document.head.querySelectorAll('link[rel="canonical"]'))[0];
    const canonicalLink = existingCanonical || document.createElement("link");
    const previousCanonical = existingCanonical?.getAttribute("href");
    canonicalLink.setAttribute("rel", "canonical");
    canonicalLink.setAttribute("href", canonical);

    if (!existingCanonical) {
      document.head.appendChild(canonicalLink);
    }

    return () => {
      document.title = previousTitle;
      restoreTags.reverse().forEach((restore) => restore());

      if (existingCanonical) {
        if (previousCanonical === null) {
          existingCanonical.removeAttribute("href");
        } else {
          existingCanonical.setAttribute("href", previousCanonical);
        }
      } else {
        canonicalLink.remove();
      }
    };
  }, [
    title,
    description,
    canonical,
    robots,
    modifiedTime,
    publishedTime,
    openGraphDescription,
    openGraphType,
    openGraphImage,
    openGraphImageWidth,
    openGraphImageHeight,
    openGraphImageType,
    author,
    twitterReadingTime,
    siteVerification,
  ]);

  return null;
}
