import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { BLOGS_PER_PAGE, blogArchiveMetadata, blogPosts } from "./src/data/blogPosts.js";
import { pestpacAlternativeStructuredFaqs } from "./src/data/pestpacAlternative.js";
import { evolveAlternativeStructuredFaqs } from "./src/data/evolveAlternative.js";
import {
  createPestControlCrmSchema,
  decodeHtmlEntities,
  extractPestControlCrmFaqs,
} from "./src/data/pestControlCrmSchema.js";
import { createPestWorldSchema } from "./src/data/pestWorldSchema.js";
import { pestWorldEventStructuredData } from "./src/data/pestWorldEventSchema.js";

const root = fileURLToPath(new URL(".", import.meta.url));
const hubSpotEmbed = `<!-- Start of HubSpot Embed Code -->
<script type="text/javascript" id="hs-script-loader" async defer src="//js-na2.hs-scripts.com/246029292.js"></script>
<!-- End of HubSpot Embed Code -->`;
const routeDirectories = new Set([
  "/sales-crm",
  "/erp",
  "/pulse",
  "/software-features",
  "/customer-portal",
  "/dream-leads",
  "/leadnow",
  "/leadnow/help",
  "/leadnow/switch",
  "/leadnow/use-cases",
  "/leadnow-learn-more",
  "/leadnow-help",
  "/commercial-sales",
  "/door-to-door",
  "/termite-inspection-report-software",
  "/route-planning-and-optimization-software",
  "/dispatching-and-scheduling-software",
  "/blogs",
  ...Array.from(
    { length: Math.ceil(blogPosts.length / BLOGS_PER_PAGE) - 1 },
    (_value, index) => `/blogs/page/${index + 2}`
  ),
  ...blogPosts.map(({ slug }) => `/${slug}`),
  "/about-us",
  "/faq",
  "/privacy-policy-dream-service-software",
  "/terms-of-service",
  "/graphing",
  "/dream-peachtree-customer-story",
  "/pestpac-alternative",
  "/evolve-alternative",
  "/lp/pest-control-software",
  "/events/pestworld-2026",
]);

const siteName =
  "Pest Control CRM Software | Pest Management Software - Dream Service Software";
const siteNavigation = [
  ["dream-sales-crm", "Dream Sales CRM", "/sales-crm/"],
  ["dream-erp", "Dream ERP", "/erp/"],
  ["dream-pulse", "Dream Pulse", "/pulse/"],
  ["all-features", "All Features", "/software-features/"],
  ["pricing-quotation", "Pricing & Quotation", "/software-features/#salesfeature2"],
  ["workorder-generation", "Workorder Generation", "/software-features/#salesfeature3"],
  ["workorder-management", "Workorder Management", "/software-features/#salesfeature4"],
  ["mobile-app-for-field-technicians", "Mobile App for Field Technicians", "/software-features/#salesfeature5"],
  ["batch-management-invoicing", "Batch Management & Invoicing", "/software-features/#salesfeature6"],
  ["payments-collection", "Payments & Collection", "/software-features/#salesfeature7"],
  ["customer-portal", "Customer Portal", "/customer-portal/"],
  ["dream-pay", "Dream Pay", "/software-features/#salesfeature11"],
  ["dream-leads", "Dream Leads", "/dream-leads/"],
  ["pricing-automation", "Pricing Automation", "/sales-crm/#crmfeature2"],
  ["graphing-tool", "Graphing Tool", "/sales-crm/#crmfeature3"],
  ["open-integration", "Open Integration", "/sales-crm/#crmfeature4"],
  ["paperless-agreement", "Paperless Agreement", "/sales-crm/#crmfeature5"],
  ["marketing-automation", "Marketing Automation", "/sales-crm/#crmfeature6"],
  ["wdo-termite-management", "WDO / Termite management", "/termite-inspection-report-software/"],
  ["e-logbook", "E-Logbook", "/software-features/#salesfeature9"],
  ["door-to-door", "Door to Door", "/door-to-door/"],
  ["commercial-specific-flow", "Commercial Specific Flow", "/commercial-sales/"],
  ["routing-optimization", "Routing & Optimization", "/route-planning-and-optimization-software/"],
  ["scheduling-dispatch", "Scheduling & Dispatch", "/dispatching-and-scheduling-software/"],
  ["built-by-operators", "Built by Operators", "/about-us/"],
  ["customer-results", "Customer Results", "/testimonial/"],
  ["pestpac-alternative", "PestPac Alternative", "/pestpac-alternative/"],
  ["evolve-alternative", "Evolve Alternative", "/evolve-alternative"],
  ["blogs", "Blogs", "/blogs/"],
  ["customer-stories-testimonials", "Customer Stories / Testimonials", "/testimonial/"],
  ["faq", "FAQ", "/faq/"],
];

function createSiteSchema(canonical, title, categories = [], description = "") {
  const pageUrl = new URL(canonical);
  const isPeachtreeStory = pageUrl.pathname === "/customer-stories/peachtree-pest-control/";
  const isPestpacAlternative = pageUrl.pathname === "/pestpac-alternative/";
  const isEvolveAlternative = pageUrl.pathname === "/evolve-alternative";
  const isPestControlCrm = pageUrl.pathname === "/pest-control-crm/";
  const graph = [
    ...siteNavigation.map(([id, name, path]) => ({
      "@type": "SiteNavigationElement",
      "@id": `https://dreamservicesoftware.com/#${id}`,
      name,
      url: `https://dreamservicesoftware.com${path}`,
    })),
    {
      "@type": "WebSite",
      "@id": "https://dreamservicesoftware.com#website",
      name: siteName,
      url: "https://dreamservicesoftware.com",
    },
    {
      "@type": "Organization",
      "@id": "https://dreamservicesoftware.com#Organization",
      name: "Dream Service Software",
      url: "https://dreamservicesoftware.com",
      description: isPeachtreeStory
        ? "Operator-built CRM and ERP for pest control. Privately owned, 14 years."
        : "Operator-built CRM and ERP for pest control. Privately owned, 14 years, still operating.",
      foundingDate: "2012",
      sameAs: [
        "https://www.facebook.com/dreamservicecrm",
        "https://www.linkedin.com/company/dream-service-software",
        "https://www.instagram.com/dreamservicesoftware/",
      ],
      ...(isPestControlCrm ? { ownershipFundingInfo: "Still privately owned." } : {}),
      logo: {
        "@type": "ImageObject",
        url: "https://dreamservicesoftware.com/wp-content/uploads/2021/10/DSS-logo-1.png",
        width: "592",
        height: "206",
      },
    },
  ];

  if (isPestpacAlternative || isEvolveAlternative) {
    graph.push(
      {
        "@type": "SoftwareApplication",
        name: "Dream Service Software",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Pest control CRM and ERP",
        operatingSystem: "Web",
        description: isEvolveAlternative
          ? "Pest-built CRM and ERP on one customer record for mid-market pest control operators: a Sales CRM that closes, AI across the whole customer arc, California WDO and E-Logbook, and a voice-of-customer layer, instead of a general field-service platform adapted to pest."
          : "Dream Sales CRM and Dream ERP on one customer record for mid-market pest control operators: routing, WDO and E-Logbook, customer portal, and payments included, not licensed one module at a time.",
        offers: {
          "@type": "Offer",
          description:
            "Pricing modeled on a 30-minute architecture call against your tech count and pipeline.",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        name: title,
        url: canonical,
        description,
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: (isEvolveAlternative
          ? evolveAlternativeStructuredFaqs
          : pestpacAlternativeStructuredFaqs
        ).map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      }
    );
  }

  if (pageUrl.pathname !== "/") {
    const itemListElement = isPeachtreeStory
      ? [
          {
            "@type": "ListItem",
            position: 1,
            name: "Dream Service Software",
            item: "https://dreamservicesoftware.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Customer stories",
            item: "https://dreamservicesoftware.com/testimonial/",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Peachtree Pest Control",
            item: canonical,
          },
        ]
      : isPestpacAlternative || isEvolveAlternative
        ? [
            {
              "@type": "ListItem",
              position: 1,
              name: "Dream Service Software",
              item: "https://dreamservicesoftware.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: isEvolveAlternative ? "Evolve alternative" : "PestPac alternative",
              item: isEvolveAlternative
                ? "https://dreamservicesoftware.com/evolve-alternative"
                : "https://dreamservicesoftware.com/pestpac-alternative",
            },
          ]
      : [
            {
              "@type": "ListItem",
              position: 1,
              item: {
                "@id": "https://dreamservicesoftware.com/",
                name: siteName,
              },
            },
          ];

    if (!isPeachtreeStory && !isPestpacAlternative && !isEvolveAlternative && categories[0]) {
        const categoryName = decodeHtmlEntities(categories[0]);
        const categorySlug = categoryName
          .toLowerCase()
          .replace(/&/g, "and")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        itemListElement.push({
          "@type": "ListItem",
          position: itemListElement.length + 1,
          item: {
            "@id": `https://dreamservicesoftware.com/category/${categorySlug}/`,
            name: categoryName,
        },
      });
    }

    if (!isPeachtreeStory && !isPestpacAlternative && !isEvolveAlternative) {
        const breadcrumbName = decodeHtmlEntities(title)
          .replace(
            /\s*-\s*Pest Control CRM Software\s*\|\s*Pest Management Software\s*-\s*Dream Service Software$/i,
            ""
          )
          .replace(/\s*\|\s*(?:Dream Service Software|Dream)$/i, "")
          .trim();
        itemListElement.push({
          "@type": "ListItem",
          position: itemListElement.length + 1,
          item: {
            "@id": canonical,
            name: breadcrumbName,
          },
        });
    }

    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement,
    });
  }

  return {
    "@context":
      isPeachtreeStory || isPestpacAlternative || isEvolveAlternative
        ? "https://schema.org"
        : "https://schema.org/",
    "@graph": graph,
  };
}

function getPageMetadata(html) {
  const canonicalTag = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0];
  const canonical = canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  const description = html.match(/<meta\b[^>]*\bname=["']description["'][^>]*>/i)?.[0]
    ?.match(/\bcontent=["']([^"']*)["']/i)?.[1];

  if (!canonical || !title) {
    throw new Error("Cannot generate site schema: HTML is missing its canonical URL or title.");
  }

  return { canonical, title, description: description || "" };
}

function rewriteRouteDirectoryRequests(server) {
  server.middlewares.use((request, _response, next) => {
    if (request.url) {
      const [pathname, query] = request.url.split("?");
      if (routeDirectories.has(pathname)) {
        request.url = `${pathname}/${query === undefined ? "" : `?${query}`}`;
      }
    }

    next();
  });
}

function addSiteTags() {
  return {
    name: "add-site-tags",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const { canonical, title, description } = getPageMetadata(html);
        const isPestWorldEvent =
          new URL(canonical).pathname.replace(/\/$/, "") === "/events/pestworld-2026";
        const structuredData = isPestWorldEvent
          ? pestWorldEventStructuredData
          : createSiteSchema(canonical, title, [], description);

        return {
          html: html.replace(/<\/head>/i, `${hubSpotEmbed}\n</head>`),
          tags: [
            {
              tag: "script",
              attrs: {
                type: "application/ld+json",
                ...(isPestWorldEvent ? { id: "pestworld-event-jsonld" } : {}),
              },
              children: JSON.stringify(structuredData),
              injectTo: "head",
            },
            {
              tag: "script",
              attrs: {
                async: true,
                src: "https://www.googletagmanager.com/gtag/js?id=UA-127761087-1",
              },
              injectTo: "head",
            },
            {
              tag: "script",
              children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'UA-127761087-1');`,
              injectTo: "head",
            },
            {
              tag: "script",
              children: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WLKCKX8');`,
              injectTo: "head",
            },
            {
              tag: "script",
              children: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '251685306901056');
fbq('track', 'PageView');`,
              injectTo: "head",
            },
            {
              tag: "script",
              attrs: {
                id: "vtag-ai-js",
                async: true,
                src: "https://r2.leadsy.ai/tag.js",
                "data-pid": "Czv0GvSxfId1SbC4",
                "data-version": "062024",
              },
              injectTo: "head",
            },
            {
              tag: "script",
              children: `_linkedin_partner_id = "10404257";
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
window._linkedin_data_partner_ids.push(_linkedin_partner_id);`,
              injectTo: "head",
            },
            {
              tag: "script",
              children: `(function(l) {
if (!l) {
  window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
  window.lintrk.q = [];
}
var s = document.getElementsByTagName("script")[0];
var b = document.createElement("script");
b.type = "text/javascript";
b.async = true;
b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
s.parentNode.insertBefore(b, s);
})(window.lintrk);`,
              injectTo: "head",
            },
            {
              tag: "noscript",
              children:
                '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WLKCKX8" height="0" width="0" style="display:none;visibility:hidden"></iframe>',
              injectTo: "body-prepend",
            },
            {
              tag: "noscript",
              children:
                '<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=251685306901056&ev=PageView&noscript=1" />',
              injectTo: "body-prepend",
            },
            {
              tag: "noscript",
              children:
                '<img height="1" width="1" style="display:none;" alt="" src="https://px.ads.linkedin.com/collect/?pid=10404257&fmt=gif" />',
              injectTo: "body-prepend",
            },
          ],
        };
      },
    },
  };
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function renderBlogHead(metadata, links, scripts) {
  const meta = (attribute, key, content) =>
    content
      ? `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(content)}" />`
      : "";
  const title = escapeHtml(metadata.title);
  const tags = [
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    meta("name", "google-site-verification", "Ta9fZeMt2vMblz0CtqZYRkUg8tNBKtmFi98vNNyN2f0"),
    meta(
      "name",
      "robots",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    ),
    `<title>${title}</title>`,
    meta("name", "description", metadata.description),
    `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`,
    meta("property", "og:locale", "en_US"),
    meta("property", "og:type", metadata.openGraphType || "article"),
    meta("property", "og:title", metadata.title),
    meta("property", "og:description", metadata.description),
    meta("property", "og:url", metadata.canonical),
    meta(
      "property",
      "og:site_name",
      "Pest Control CRM Software | Pest Management Software - Dream Service Software"
    ),
    meta("property", "article:published_time", metadata.publishedTime),
    meta("property", "article:modified_time", metadata.modifiedTime),
    meta("property", "og:image", metadata.openGraphImage),
    meta("property", "og:image:width", metadata.openGraphImageWidth),
    meta("property", "og:image:height", metadata.openGraphImageHeight),
    meta("property", "og:image:type", metadata.openGraphImageType),
    meta("name", "author", metadata.author),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", metadata.title),
    meta("name", "twitter:description", metadata.description),
    meta("name", "twitter:image", metadata.openGraphImage),
    meta("name", "twitter:label1", metadata.author ? "Written by" : "Est. reading time"),
    meta("name", "twitter:data1", metadata.author || metadata.twitterReadingTime),
    meta(
      "name",
      "twitter:label2",
      metadata.author && metadata.twitterReadingTime ? "Est. reading time" : null
    ),
    meta("name", "twitter:data2", metadata.author ? metadata.twitterReadingTime : null),
    ...links,
    ...scripts,
  ];

  const schema =
    metadata.slug === "pestworld-2026-recap"
      ? createPestWorldSchema(metadata)
      : createSiteSchema(
          metadata.canonical,
          metadata.title,
          metadata.categories,
          metadata.description
        );

  if (metadata.slug === "pest-control-crm") {
    const pestControlCrmSchema = createPestControlCrmSchema({
      ...metadata,
      faqs: metadata.blogFaqs,
    });
    for (const node of pestControlCrmSchema["@graph"]) {
      const existingNodeIndex = schema["@graph"].findIndex(
        ({ "@id": existingId }) => existingId === node["@id"]
      );
      if (existingNodeIndex === -1) {
        schema["@graph"].push(node);
      } else {
        schema["@graph"][existingNodeIndex] = node;
      }
    }
  }

  const schemaId =
    metadata.slug === "pest-control-crm"
      ? ' id="pest-control-crm-jsonld"'
      : metadata.slug === "pestworld-2026-recap"
        ? ' id="blog-jsonld"'
        : "";
  const siteSchema = `<script type="application/ld+json"${schemaId}>${JSON.stringify(schema)}</script>`;

  return `<head>\n    ${tags.filter(Boolean).join("\n    ")}\n    ${siteSchema}\n    ${hubSpotEmbed}\n  </head>`;
}

async function getBlogPageMetadata(post) {
  const blogFaqs =
    post.slug === "pest-control-crm"
      ? extractPestControlCrmFaqs(
          await readFile(
            resolve(root, "src", "data", "blog-content", "pest-control-crm.html"),
            "utf8"
          )
        )
      : undefined;

  return {
    ...post,
    slug: post.slug,
    ...(blogFaqs ? { blogFaqs } : {}),
    canonical: `https://dreamservicesoftware.com/${post.slug}/`,
    twitterReadingTime: post.readingTime,
    openGraphImageWidth: "1568",
    openGraphImageHeight: "627",
    openGraphImageType: "image/jpeg",
  };
}

function getBlogHeadResources(html) {
  const existingHead = html.match(/<head>[\s\S]*?<\/head>/i)?.[0];
  if (!existingHead) {
    throw new Error("Cannot generate blog page metadata: the HTML has no head element.");
  }

  const links = [...existingHead.matchAll(/<link\b[^>]*>/gi)]
    .map(([tag]) => tag)
    .filter((tag) => !/\brel=["']canonical["']/i.test(tag));
  const scripts = [...existingHead.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)]
    .map(([tag]) => tag)
    .filter(
      (tag) =>
        !/\bid=["']hs-script-loader["']/i.test(tag) &&
        !/\btype=["']application\/ld\+json["']/i.test(tag)
    );

  return { links, scripts };
}

function emitBlogStaticPages() {
  return {
    name: "emit-blog-static-pages",
    transformIndexHtml: {
      order: "post",
      async handler(html, context) {
        const pathname = new URL(
          context.originalUrl || context.path,
          "http://localhost"
        ).pathname.replace(/\/$/, "");
        const post = blogPosts.find(({ slug }) => pathname === `/${slug}`);
        if (!post) {
          return html;
        }

        const metadata = await getBlogPageMetadata(post);
        const { links, scripts } = getBlogHeadResources(html);
        return html.replace(
          /<head>[\s\S]*?<\/head>/i,
          renderBlogHead(metadata, links, scripts)
        );
      },
    },
    async writeBundle(options) {
      const outputDirectory = resolve(root, options.dir || "dist");
      const archivePath = resolve(outputDirectory, "blogs", "index.html");
      const archiveHtml = await readFile(archivePath, "utf8");
      const { links, scripts } = getBlogHeadResources(archiveHtml);
      const withHead = (metadata) =>
        archiveHtml.replace(/<head>[\s\S]*?<\/head>/i, renderBlogHead(metadata, links, scripts));

      for (const post of blogPosts) {
        const filePath = resolve(outputDirectory, post.slug, "index.html");
        await mkdir(dirname(filePath), { recursive: true });

        await writeFile(
          filePath,
          withHead(await getBlogPageMetadata(post)),
          "utf8"
        );
      }

      const totalPages = Math.ceil(blogPosts.length / BLOGS_PER_PAGE);
      for (let page = 2; page <= totalPages; page += 1) {
        const filePath = resolve(outputDirectory, "blogs", "page", String(page), "index.html");
        await mkdir(dirname(filePath), { recursive: true });
        await writeFile(
          filePath,
          withHead({
            ...blogArchiveMetadata,
            canonical: `https://dreamservicesoftware.com/blogs/page/${page}/`,
          }),
          "utf8"
        );
      }
    },
  };
}

function emitNotFoundPage() {
  return {
    name: "emit-not-found-page",
    async writeBundle(options) {
      const outputDirectory = resolve(root, options.dir || "dist");
      const indexHtml = await readFile(resolve(outputDirectory, "index.html"), "utf8");
      const notFoundHtml = indexHtml
        .replace(/<title>[\s\S]*?<\/title>/i, "<title>Page Not Found | Dream Service Software</title>")
        .replace(
          /<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>/i,
          '<meta name="robots" content="noindex, nofollow" />'
        )
        .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>\s*/i, "");

      await writeFile(resolve(outputDirectory, "404.html"), notFoundHtml, "utf8");
    },
  };
}

export default defineConfig({
//base: '/staging/',
  plugins: [
    react(),
    addSiteTags(),
    {
      name: "rewrite-route-directory-requests",
      configureServer: rewriteRouteDirectoryRequests,
      configurePreviewServer: rewriteRouteDirectoryRequests,
    },
    emitBlogStaticPages(),
    emitNotFoundPage(),
  ],
  server: { port: 5173, open: true },
  css: { preprocessorOptions: { scss: { api: "modern-compiler" } } },
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        salesCrm: resolve(root, "sales-crm/index.html"),
        erp: resolve(root, "erp/index.html"),
        pulse: resolve(root, "pulse/index.html"),
        softwareFeatures: resolve(root, "software-features/index.html"),
        customerPortal: resolve(root, "customer-portal/index.html"),
        dreamLeads: resolve(root, "dream-leads/index.html"),
        leadNow: resolve(root, "leadnow/index.html"),
        leadNowHelp: resolve(root, "leadnow/help/index.html"),
        leadNowSwitch: resolve(root, "leadnow/switch/index.html"),
        leadNowUseCases: resolve(root, "leadnow/use-cases/index.html"),
        leadNowLearnMore: resolve(root, "leadnow-learn-more/index.html"),
        leadNowHelpAlias: resolve(root, "leadnow-help/index.html"),
        commercialSales: resolve(root, "commercial-sales/index.html"),
        doorToDoor: resolve(root, "door-to-door/index.html"),
        termiteInspection: resolve(root, "termite-inspection-report-software/index.html"),
        routePlanning: resolve(root, "route-planning-and-optimization-software/index.html"),
        dispatching: resolve(root, "dispatching-and-scheduling-software/index.html"),
        blogs: resolve(root, "blogs/index.html"),
        aboutUs: resolve(root, "about-us/index.html"),
        faq: resolve(root, "faq/index.html"),
        privacyPolicy: resolve(root, "privacy-policy-dream-service-software/index.html"),
        termsOfService: resolve(root, "terms-of-service/index.html"),
        graphing: resolve(root, "graphing/index.html"),
        peachtreeCustomerStory: resolve(root, "dream-peachtree-customer-story/index.html"),
        pestpacAlternative: resolve(root, "pestpac-alternative/index.html"),
        evolveAlternative: resolve(root, "evolve-alternative/index.html"),
        pestControlSoftwareLanding: resolve(root, "lp/pest-control-software/index.html"),
        pestWorldEvent: resolve(root, "events/pestworld-2026/index.html"),
      },
    },
  },
});
