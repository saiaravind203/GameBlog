import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";

export function LoadingState({ message = "Loading stories…" }) {
  return (
    <div className="loading-state">
      <span className="loading-spinner" />
      {message}
    </div>
  );
}
export function LoadingProfileState({ message = "Loading Profile…" }) {
  return (
    <div className="loading-state">
      <span className="loading-spinner" />
      {message}
    </div>
  );
}

export function EmptyState({
  title = "No posts found",
  detail = "Try another search or filter.",
}) {
  return (
    <div className="empty-state">
      <AutoAwesomeRoundedIcon className="empty-icon" />
      <h3>{title}</h3>
      <p>{detail}</p>
    </div>
  );
}
