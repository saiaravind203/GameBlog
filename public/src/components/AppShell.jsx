import { Link } from "react-router-dom";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import MobileNav from "./MobileNav";
import Sidebar from "./Sidebar";
import ThemeToggle from "./ThemeToggle";
import SiteFooter from "./SiteFooter";

export default function AppShell({
  title,
  dark,
  onToggleTheme,
  children,
  rightRail,
  className = "",
}) {
  return (
    <div className={`app-shell min-h-screen ${className}`}>
      <Sidebar dark={dark} onToggleTheme={onToggleTheme} />
      <main className="app-main min-w-0">
        <header className="topbar">
          <div>
            <span className="eyebrow">GAMEBLOG COMMUNITY</span>
            <h1>{title}</h1>
          </div>
          <div className="topbar-actions">
            <ThemeToggle dark={dark} onToggle={onToggleTheme} />
            <Link to="/write" className="button button-primary">
              <AddRoundedIcon className="inline-icon" /> Write a post
            </Link>
            <div className="topbar-avatar">G</div>
          </div>
        </header>
        {children}
        {rightRail && <aside className="right-rail">{rightRail}</aside>}
        <SiteFooter />
      </main>
      <MobileNav />
    </div>
  );
}
