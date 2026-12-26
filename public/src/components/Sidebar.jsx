import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import VideogameAssetOutlinedIcon from "@mui/icons-material/VideogameAssetOutlined";
import ComputerOutlinedIcon from "@mui/icons-material/ComputerOutlined";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import gameControllerImage from "../../images/game-controller.png";
import { useProfile } from "../hooks/useProfile";
import { signOut } from "../lib/api";

const primaryLinks = [
  { label: "Home", path: "/", icon: HomeRoundedIcon },
  { label: "All Posts", path: "/posts", icon: ArticleOutlinedIcon },
];

const libraryLinks = [
  { label: "Saved Posts", path: "/saved", icon: BookmarkBorderRoundedIcon },
  { label: "Profile", path: "/profile", icon: PersonOutlineRoundedIcon },
];

const platforms = [
  { label: "PS5", icon: VideogameAssetOutlinedIcon },
  { label: "Xbox", icon: VideogameAssetOutlinedIcon },
  { label: "Nintendo", icon: VideogameAssetOutlinedIcon },
  { label: "PC", icon: ComputerOutlinedIcon },
  { label: "Mobile", icon: PhoneIphoneOutlinedIcon },
];

function NavigationLinks({ links }) {
  return links.map(({ label, path, icon: Icon }) => (
    <NavLink
      key={label}
      to={path}
      end={path === "/"}
      className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
    >
      <Icon className="nav-icon" aria-hidden="true" />
      {label}
    </NavLink>
  ));
}

export default function Sidebar({ dark, onToggleTheme }) {
  const profile = useProfile();
  const navigate = useNavigate();
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    await signOut().catch(() => ({}));
    navigate("/signin");
  }

  return (
    <>
      <aside className="sidebar flex flex-col">
        <Link to="/" className="brand">
          <img className="brand-mark" src={gameControllerImage} alt="" />
          <span>
            Game<span className="accent-text">Blog</span>
          </span>
        </Link>

        <div className="nav-label">MENU</div>
        <nav className="side-nav">
          <NavigationLinks links={primaryLinks} />
        </nav>

        <div className="nav-label category-label">CATEGORIES</div>
        <nav className="side-nav category-nav">
          {platforms.map(({ label, icon: Icon }) => (
            <Link
              key={label}
              to={`/posts?platform=${encodeURIComponent(label)}`}
              className="category-link"
            >
              <Icon className="category-icon" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="nav-label category-label">YOUR LIBRARY</div>
        <nav className="side-nav">
          <NavigationLinks links={libraryLinks} />
          {profile ? (
            <button
              className="nav-link nav-logout"
              onClick={() => setConfirmLogout(true)}
            >
              <LogoutRoundedIcon className="nav-icon" aria-hidden="true" />
              Log out
            </button>
          ) : (
            <NavLink to="/signin" className="nav-link">
              <LoginRoundedIcon className="nav-icon" aria-hidden="true" />
              Sign in
            </NavLink>
          )}
        </nav>

        <div className="sidebar-spacer" />
        <div className="sidebar-promo">
          <span className="promo-kicker">LEVEL UP</span>
          <h3>Share your passion for games.</h3>
          <p>Reviews, guides and gaming stories from the community.</p>
          <Link to="/write" className="button button-primary button-small">
            <AddRoundedIcon className="inline-icon" /> Write a post
            <ArrowOutwardRoundedIcon className="inline-icon" />
          </Link>
        </div>
      </aside>
      {confirmLogout && (
        <div className="write-auth-overlay">
          <section
            className="write-auth-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-confirm-title"
            aria-describedby="logout-confirm-description"
          >
            <div className="write-auth-icon">
              <LogoutRoundedIcon aria-hidden="true" />
            </div>
            <span className="eyebrow">ACCOUNT</span>
            <h2 id="logout-confirm-title">Are you sure you want to log out?</h2>
            <p id="logout-confirm-description">
              You can sign back in anytime to continue sharing your stories.
            </p>
            <div className="write-auth-actions">
              <button
                type="button"
                className="button button-soft"
                onClick={() => setConfirmLogout(false)}
                disabled={signingOut}
              >
                Cancel
              </button>
              <button
                type="button"
                className="button button-danger"
                onClick={handleSignOut}
                disabled={signingOut}
              >
                {signingOut ? "Logging out…" : "Log out"}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
