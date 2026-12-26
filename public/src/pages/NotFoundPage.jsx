import { Link } from "react-router-dom";
import SiteFooter from "../components/SiteFooter";

export default function NotFoundPage() {
  return (
    <main className="not-found-page">
      <section className="not-found-content" aria-labelledby="not-found-title">
        <span className="not-found-code" aria-hidden="true">
          404
        </span>
        <span className="eyebrow">PAGE NOT FOUND</span>
        <h1 id="not-found-title">This page wandered off.</h1>
        <p>The page may have moved, or the address may be incorrect.</p>
        <Link className="button button-primary" to="/">
          Return to GameBlog
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}
