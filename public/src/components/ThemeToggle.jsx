import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";

export default function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={onToggle}
      className="icon-button"
    >
      {dark ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
    </button>
  );
}
