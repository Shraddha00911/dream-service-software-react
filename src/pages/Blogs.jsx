import { Link, Navigate, useParams } from "react-router-dom";
import ImageSlot from "../components/ImageSlot.jsx";
import PageMetadata from "../components/PageMetadata.jsx";
import { BLOGS_PER_PAGE, blogArchiveMetadata, blogPosts } from "../data/blogPosts.js";

function pagePath(pageNumber) {
  return pageNumber === 1 ? "/blogs/" : `/blogs/page/${pageNumber}/`;
}

function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <Link
        className="blog-card__image-link"
        to={`/${post.slug}/`}
        aria-label={`Read ${post.cardTitle}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <ImageSlot name="blog-hero" alt={post.imageAlt} />
      </Link>
      <div className="blog-card__content">
        <p className="blog-card__eyebrow">{post.categories[0]}</p>
        <h2>
          <Link
            to={`/${post.slug}/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {post.cardTitle}
          </Link>
        </h2>
        <p className="blog-card__excerpt">{post.excerpt}</p>
        <div className="blog-card__footer">
          <time dateTime={post.publishedTime}>
            {new Date(post.publishedTime).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            })}
          </time>
          <Link
            className="blog-card__read-more"
            to={`/${post.slug}/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read article <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Blogs() {
  const { page } = useParams();
  const totalPages = Math.ceil(blogPosts.length / BLOGS_PER_PAGE);
  const currentPage = page === undefined ? 1 : Number(page);

  if (
    !Number.isInteger(currentPage) ||
    currentPage < 1 ||
    currentPage > totalPages ||
    (page !== undefined && String(currentPage) !== page)
  ) {
    return <Navigate to="/blogs/" replace />;
  }

  const start = (currentPage - 1) * BLOGS_PER_PAGE;
  const posts = blogPosts.slice(start, start + BLOGS_PER_PAGE);
  const pageNumbers =
    currentPage <= 3
      ? [1, 2, 3, "ellipsis", totalPages]
      : currentPage >= totalPages - 2
        ? [1, "ellipsis", totalPages - 2, totalPages - 1, totalPages]
        : [1, "ellipsis", currentPage - 1, currentPage, currentPage + 1, "ellipsis", totalPages];
  const pageMetadata = {
    ...blogArchiveMetadata,
    canonical:
      currentPage === 1
        ? blogArchiveMetadata.canonical
        : `https://dreamservicesoftware.com/blogs/page/${currentPage}/`,
  };

  return (
    <div className="blogs-page">
      <PageMetadata {...pageMetadata} />

      <section className="blogs-hero">
        <div className="container blogs-hero__inner">
          <div className="blogs-hero__copy">
            <p className="blogs-eyebrow">Ideas for pest control operators</p>
            <h1>Blog</h1>
            <p>
              Practical perspectives on pest control software, service operations and the work
              behind a well-run business.
            </p>
          </div>
          <ImageSlot
            name="blog-hero"
            className="blogs-hero__image"
            alt="Illustration of a team working together on a digital project"
          />
        </div>
      </section>

      <section className="blogs-archive">
        <div className="container">
          <div className="blogs-archive__heading">
            <div>
              <p className="blogs-eyebrow">From the Dream team</p>
              <h2>Latest articles</h2>
            </div>
            <p>Browse insights on software, billing, compliance and pest control operations.</p>
          </div>

          <div className="blogs-grid">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>

          <nav className="blogs-pagination" aria-label="Blog pages">
            {currentPage > 1 && (
              <Link
                className="blogs-pagination__step"
                to={pagePath(currentPage - 1)}
                aria-label="Previous page"
              >
                « Previous
              </Link>
            )}
            {pageNumbers.map((pageNumber, index) =>
              pageNumber === "ellipsis" ? (
                <span className="blogs-pagination__ellipsis" key={`ellipsis-${index}`} aria-hidden="true">
                  …
                </span>
              ) : (
                <Link
                  className={`blogs-pagination__number${pageNumber === currentPage ? " is-current" : ""}`}
                  key={pageNumber}
                  to={pagePath(pageNumber)}
                  aria-label={`Page ${pageNumber}`}
                  aria-current={pageNumber === currentPage ? "page" : undefined}
                >
                  {pageNumber}
                </Link>
              )
            )}
            {currentPage < totalPages && (
              <Link
                className="blogs-pagination__step"
                to={pagePath(currentPage + 1)}
                aria-label="Next page"
              >
                Next »
              </Link>
            )}
          </nav>
        </div>
      </section>
    </div>
  );
}
