import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    const previousTitle = document.title;
    const robotsMeta = document.querySelector('meta[name="robots"]');
    const previousRobots = robotsMeta?.getAttribute("content");

    document.title = "Page Not Found | Dream Service Software";
    robotsMeta?.setAttribute("content", "noindex, nofollow");

    return () => {
      document.title = previousTitle;
      if (previousRobots !== null && previousRobots !== undefined) {
        robotsMeta?.setAttribute("content", previousRobots);
      }
    };
  }, []);

  return (
    <section className="not-found">
      <div className="container not-found__content">
        <p className="not-found__code" aria-hidden="true">404</p>
        <h1 className="h1">We can’t find that page</h1>
        <p className="lead">
          The link may be outdated, or the page may have moved. Let’s get you back on track.
        </p>
        <div className="not-found__actions">
          <Link className="btn btn-primary" to="/">Visit our homepage</Link>
          <Link className="btn btn-ghost" to="/contact">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
