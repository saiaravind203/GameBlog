import { NavLink } from "react-router-dom";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";

const links = [
  { label: "Home", path: "/", icon: HomeRoundedIcon },
  { label: "Posts", path: "/posts", icon: ArticleOutlinedIcon },
  { label: "Write", path: "/write", icon: AddCircleOutlineRoundedIcon },
  { label: "Saved", path: "/saved", icon: BookmarkBorderRoundedIcon },
  { label: "Profile", path: "/profile", icon: PersonOutlineRoundedIcon },
];

export default function MobileNav() {
  return (
    <nav className="mobile-nav" aria-label="Main navigation">
      {links.map(({ label, path, icon: Icon }) => (
        <NavLink
          key={label}
          to={path}
          end={path === "/"}
          className={({ isActive }) =>
            `mobile-link${isActive ? " active" : ""}`
          }
        >
          <Icon aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
