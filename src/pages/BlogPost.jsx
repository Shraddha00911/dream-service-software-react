import { Link, Navigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";
import pestControlCrmDiagram from "../assets/images/pestcontrolblogimg1.jpg";
import pestControlTaxDiagram from "../assets/images/pestcontrolblogimg2.jpg";
import pestControlDecisionDiagram from "../assets/images/pestcontrolblogimg3.jpg";
import pestworldImageOne from "../assets/images/pestworld11.jpg";
import pestworldImageTwo from "../assets/images/pestworld22.jpg";
import pestworldImageThree from "../assets/images/pestworld33.jpg";
import bestPestControlSoftwareImage from "../assets/images/best-pest-control-software1.jpg";
import pestControlInvoicingImage from "../assets/images/pest-control-invoicing-software1.jpg";
import pestControlBusinessSoftwareImage from "../assets/images/pest-control-business-software1.jpg";
import pestControlManagementSoftwareImage from "../assets/images/pest-control-management-software1.jpg";
import pestControlErpImageOne from "../assets/images/pest-control-erp1.jpg";
import pestControlErpImageTwo from "../assets/images/pest-control-erp2.jpg";
import pestControlRoutingImageOne from "../assets/images/pest-control-routing-software1.jpg";
import pestControlRoutingImageTwo from "../assets/images/pest-control-routing-software2.jpg";
import pestControlSchedulingImageOne from "../assets/images/pest-control-scheduling-software1.jpg";
import pestControlSchedulingImageTwo from "../assets/images/pest-control-scheduling-software2.jpg";
import pestControlBillingImageOne from "../assets/images/pest-control-billing-software1.jpg";
import pestControlBillingImageTwo from "../assets/images/pest-control-billing-software2.jpg";
import { blogPosts } from "../data/blogPosts.js";
import {
  createPestControlCrmSchema,
  extractPestControlCrmFaqs,
} from "../data/pestControlCrmSchema.js";
import { createPestWorldSchema } from "../data/pestWorldSchema.js";

const blogContentLoaders = import.meta.glob("../data/blog-content/*.html", {
  query: "?raw",
  import: "default",
});

const imageUrl =
  "https://dreamservicesoftware.com/wp-content/uploads/2026/06/Custom-Size-%E2%80%93-3-1568x627-1.jpg";

const localArticleImages = {
  "https://dreamservicesoftware.com/wp-content/uploads/2026/08/best-pest-control-software-1.png":
    bestPestControlSoftwareImage,
  "/images/pest-control-business-software1.jpg": pestControlBusinessSoftwareImage,
  "/images/pest-control-invoicing-software1.jpg": pestControlInvoicingImage,
  "/images/pest-control-management-software1.jpg": pestControlManagementSoftwareImage,
  "/images/pest-control-erp1.jpg": pestControlErpImageOne,
  "/images/pest-control-erp2.jpg": pestControlErpImageTwo,
  "/images/pest-control-routing-software1.jpg": pestControlRoutingImageOne,
  "/images/pest-control-routing-software2.jpg": pestControlRoutingImageTwo,
  "/images/pest-control-scheduling-software1.jpg": pestControlSchedulingImageOne,
  "/images/pest-control-scheduling-software2.jpg": pestControlSchedulingImageTwo,
  "/images/pest-control-billing-software1.jpg": pestControlBillingImageOne,
  "/images/pest-control-billing-software2.jpg": pestControlBillingImageTwo,
  "/images/pestcontrolblogimg1.jpg": pestControlCrmDiagram,
  "/images/pestcontrolblogimg2.jpg": pestControlTaxDiagram,
  "/images/pestcontrolblogimg3.jpg": pestControlDecisionDiagram,
  "/images/pestworld11.jpg": pestworldImageOne,
  "/images/pestworld22.jpg": pestworldImageTwo,
  "/images/pestworld33.jpg": pestworldImageThree,
};

const allowedTags = new Set([
  "A",
  "B",
  "BLOCKQUOTE",
  "BR",
  "DETAILS",
  "DIV",
  "EM",
  "FIGCAPTION",
  "FIGURE",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "HR",
  "I",
  "IMG",
  "LI",
  "OL",
  "P",
  "SECTION",
  "SMALL",
  "SPAN",
  "STRONG",
  "SUMMARY",
  "TABLE",
  "TBODY",
  "TD",
  "TH",
  "THEAD",
  "TR",
  "UL",
]);

const removeTags = new Set(["SCRIPT", "STYLE", "SVG", "IFRAME", "OBJECT", "EMBED"]);

function safeUrl(value, isImage = false) {
  if (value.startsWith("#") && !isImage) {
    return value;
  }

  if (!isImage && value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }

  try {
    const url = new URL(value, "https://dreamservicesoftware.com/");
    if (url.protocol === "http:") {
      url.protocol = "https:";
    }

    const allowedProtocols = isImage
      ? new Set(["https:"])
      : new Set(["https:", "mailto:", "tel:"]);
    return allowedProtocols.has(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function sanitizeArticle(markup) {
  const document = new DOMParser().parseFromString(markup, "text/html");

  for (let element of [...document.body.querySelectorAll("*")].reverse()) {
    if (removeTags.has(element.tagName)) {
      element.remove();
      continue;
    }

    if (!allowedTags.has(element.tagName)) {
      element.replaceWith(...element.childNodes);
      continue;
    }

    if (element.tagName === "H1") {
      const heading = document.createElement("h2");
      heading.replaceChildren(...element.childNodes);
      element.replaceWith(heading);
      element = heading;
    }

    for (const attribute of [...element.attributes]) {
      const name = attribute.name.toLowerCase();
      const value = attribute.value;
      const isTableAttribute =
        ["colspan", "rowspan"].includes(name) && ["TD", "TH"].includes(element.tagName);

      if (name === "id" && /^[a-z][\w:.-]*$/i.test(value)) {
        continue;
      }

      if (element.tagName === "A" && name === "href") {
        const href = safeUrl(value);
        if (href) {
          element.setAttribute("href", href);
          continue;
        }
      }

      if (element.tagName === "A" && name === "target" && ["_blank", "_self"].includes(value)) {
        continue;
      }

      if (element.tagName === "IMG") {
        if (name === "src") {
          const src = localArticleImages[value] || safeUrl(value, true);
          if (src) {
            element.setAttribute("src", src);
            continue;
          }
        }

        if (["alt", "title"].includes(name)) {
          continue;
        }

        if (["width", "height"].includes(name) && /^\d{1,5}$/.test(value)) {
          continue;
        }
      }

      if (isTableAttribute && /^\d{1,3}$/.test(value)) {
        continue;
      }

      if (element.tagName === "TH" && name === "scope" && ["row", "col", "rowgroup", "colgroup"].includes(value)) {
        continue;
      }

      if (element.tagName === "DETAILS" && name === "open") {
        continue;
      }

      element.removeAttribute(attribute.name);
    }

    if (element.tagName === "A" && element.getAttribute("target") === "_blank") {
      element.setAttribute("rel", "noopener noreferrer");
    }

    if (element.tagName === "IMG") {
      element.setAttribute("loading", "lazy");
      element.setAttribute("decoding", "async");
    }
  }

  for (const paragraph of document.body.querySelectorAll("p")) {
    if (!paragraph.textContent.trim() && !paragraph.querySelector("img")) {
      paragraph.remove();
    }
  }

  const headings = [...document.body.querySelectorAll("h2, h3")]
    .map((heading, index) => {
      const title = heading.textContent.trim();
      if (!title) {
        return null;
      }

      const id = heading.id || `blog-section-${index + 1}`;
      heading.id = id;
      return { id, title };
    })
    .filter(Boolean);

  return { html: document.body.innerHTML, headings };
}

export default function BlogPost({ slug }) {
  const post = blogPosts.find((item) => item.slug === slug);
  const [loadedArticle, setLoadedArticle] = useState({
    slug: null,
    content: null,
    error: null,
  });

  useEffect(() => {
    let active = true;
    const loadContent = blogContentLoaders[`../data/blog-content/${slug}.html`];

    if (!loadContent) {
      setLoadedArticle({
        slug,
        content: null,
        error: new Error(`Full article content is missing for "${slug}".`),
      });

      return () => {
        active = false;
      };
    }

    loadContent().then(
      (content) => {
        if (active) {
          setLoadedArticle({ slug, content, error: null });
        }
      },
      (error) => {
        if (active) {
          setLoadedArticle({ slug, content: null, error });
        }
      }
    );

    return () => {
      active = false;
    };
  }, [slug]);

  const content = loadedArticle.slug === slug ? loadedArticle.content : null;
  const contentError = loadedArticle.slug === slug ? loadedArticle.error : null;
  const article = useMemo(
    () => (content ? sanitizeArticle(content) : { html: "", headings: [] }),
    [content]
  );
  const structuredData = useMemo(() => {
    if (!post || !content) {
      return null;
    }

    if (post.slug === "pestworld-2026-recap") {
      return createPestWorldSchema({
        canonical: `https://dreamservicesoftware.com/${post.slug}/`,
        title: post.title,
        description: post.description,
        publishedTime: post.publishedTime,
        modifiedTime: post.modifiedTime,
      });
    }

    if (post.slug !== "pest-control-crm") {
      return null;
    }

    return createPestControlCrmSchema({
      canonical: `https://dreamservicesoftware.com/${post.slug}/`,
      title: post.title,
      publishedTime: post.publishedTime,
      modifiedTime: post.modifiedTime,
      faqs: extractPestControlCrmFaqs(content),
    });
  }, [content, post]);

  if (!post) {
    return <Navigate to="/blogs/" replace />;
  }

  if (contentError) {
    throw contentError;
  }

  if (content === null) {
    return (
      <div className="container" role="status">
        Loading article…
      </div>
    );
  }

  return (
    <article className="blog-post">
      <PageMetadata
        title={post.title}
        description={post.description}
        canonical={`https://dreamservicesoftware.com/${post.slug}/`}
        publishedTime={post.publishedTime}
        modifiedTime={post.modifiedTime}
        openGraphImage={imageUrl}
        openGraphImageWidth="1568"
        openGraphImageHeight="627"
        openGraphImageType="image/jpeg"
        author={post.author}
        twitterReadingTime={post.readingTime}
        siteVerification="Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"
        structuredData={structuredData}
      />

      <header className="blog-post__hero">
        <div className="container">
          <Link className="blog-post__back" to="/blogs/">
            <span aria-hidden="true">←</span> All articles
          </Link>
          <p className="blogs-eyebrow">{post.categories.join(" · ")}</p>
          <h1>{post.cardTitle}</h1>
          <p className="blog-post__dek">{post.description}</p>
          <div className="blog-post__byline">
            <span>By {post.author === "dream" ? "Dream" : post.author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedTime}>
              {new Date(post.publishedTime).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "UTC",
              })}
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime} read</span>
          </div>
        </div>
      </header>

      <div className="blog-post__image container">
        <ImageSlot name="blog-hero" alt={post.imageAlt} />
      </div>

      <div className="blog-post__layout container">
        <div className="blog-post__body">
          <div
            className="blog-post__content"
            dangerouslySetInnerHTML={{ __html: article.html }}
          />
          <div className="blog-post__cta">
            <h2>Bring your operation into the conversation</h2>
            <p>
              See how Dream supports pest control sales, service and back-office workflows.
            </p>
            <Link className="btn btn-primary btn-arrow" to="/contact">
              Schedule a Demo
            </Link>
          </div>
          <Link className="blog-post__back blog-post__back--bottom" to="/blogs/">
            <span aria-hidden="true">←</span> Back to all articles
          </Link>
        </div>
        <aside className="blog-post__aside">
          <p className="blogs-eyebrow">In this article</p>
          <ul>
            {article.headings.map((heading) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`}>{heading.title}</a>
              </li>
            ))}
          </ul>
          <p className="blog-post__aside-note">
            More ideas for pest control teams, from the people at Dream.
          </p>
          <Link to="/blogs/">Explore all articles →</Link>
        </aside>
      </div>
    </article>
  );
}
