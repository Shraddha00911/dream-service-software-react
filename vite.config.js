import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { BLOGS_PER_PAGE, blogArchiveMetadata, blogPosts } from "./src/data/blogPosts.js";

const root = fileURLToPath(new URL(".", import.meta.url));
const routeDirectories = new Set([
  "/sales-crm",
  "/erp",
  "/pulse",
  "/software-features",
  "/customer-portal",
  "/dream-leads",
  "/leadnow",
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
  "/privacy-policy-dream-service-software",
  "/terms-of-service",
]);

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

  return `<head>\n    ${tags.filter(Boolean).join("\n    ")}\n  </head>`;
}

function emitBlogStaticPages() {
  return {
    name: "emit-blog-static-pages",
    async writeBundle(options) {
      const outputDirectory = resolve(root, options.dir || "dist");
      const archivePath = resolve(outputDirectory, "blogs", "index.html");
      const archiveHtml = await readFile(archivePath, "utf8");
      const existingHead = archiveHtml.match(/<head>[\s\S]*?<\/head>/i)?.[0];
      if (!existingHead) {
        throw new Error("Cannot generate blog pages: the archive HTML has no head element.");
      }

      const links = [...existingHead.matchAll(/<link\b[^>]*>/gi)]
        .map(([tag]) => tag)
        .filter((tag) => !/\brel=["']canonical["']/i.test(tag));
      const scripts = [...existingHead.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)].map(
        ([tag]) => tag
      );
      const withHead = (metadata) =>
        archiveHtml.replace(/<head>[\s\S]*?<\/head>/i, renderBlogHead(metadata, links, scripts));

      for (const post of blogPosts) {
        const filePath = resolve(outputDirectory, post.slug, "index.html");
        await mkdir(dirname(filePath), { recursive: true });
        await writeFile(
          filePath,
          withHead({
            ...post,
            canonical: `https://dreamservicesoftware.com/${post.slug}/`,
            twitterReadingTime: post.readingTime,
            openGraphImageWidth: "1568",
            openGraphImageHeight: "627",
            openGraphImageType: "image/jpeg",
          }),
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

export default defineConfig({
  plugins: [
    react(),
    {
      name: "rewrite-route-directory-requests",
      configureServer: rewriteRouteDirectoryRequests,
      configurePreviewServer: rewriteRouteDirectoryRequests,
    },
    emitBlogStaticPages(),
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
        commercialSales: resolve(root, "commercial-sales/index.html"),
        doorToDoor: resolve(root, "door-to-door/index.html"),
        termiteInspection: resolve(root, "termite-inspection-report-software/index.html"),
        routePlanning: resolve(root, "route-planning-and-optimization-software/index.html"),
        dispatching: resolve(root, "dispatching-and-scheduling-software/index.html"),
        blogs: resolve(root, "blogs/index.html"),
        aboutUs: resolve(root, "about-us/index.html"),
        privacyPolicy: resolve(root, "privacy-policy-dream-service-software/index.html"),
        termsOfService: resolve(root, "terms-of-service/index.html"),
      },
    },
  },
});
