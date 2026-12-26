import { Link } from "react-router-dom";
import SiteFooter from "../SiteFooter";
import gameControllerImage from "../../../images/game-controller.png";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="auth-page">
      <div className="auth-backdrop" />
      <Link className="brand auth-brand" to="/">
        <img className="brand-mark" src={gameControllerImage} alt="" />
        <span>
          Game<span className="accent-text">Blog</span>
        </span>
      </Link>
      <section className="auth-card">
        <div className="auth-heading">
          <span className="eyebrow">WELCOME TO THE COMMUNITY</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {children}
      </section>
      <SiteFooter className="auth-footer" />
    </main>
  );
}
