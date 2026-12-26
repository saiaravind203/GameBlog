export default function SiteFooter({ className = "" }) {
  return (
    <footer className={`site-footer ${className}`.trim()}>
      <span>Made with</span>
      <span className="footer-heart" role="img" aria-label="love">
        ♥
      </span>
      <span>by Sai Aravind</span>
    </footer>
  );
}
