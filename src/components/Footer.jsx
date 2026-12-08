import { Compass } from "lucide-react";

export default function Footer({ onOpenHost }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#">
        <span className="brand-mark">
          <Compass size={20} />
        </span>{" "}
        roamly
        <span className="brand-period">.</span>
      </a>

      <p>Go well. Come back different.</p>

      <div className="footer-links">
        <a href="#about">About</a>
        <a href="#destinations">Journeys</a>
        <button type="button" className="footer-link-btn" onClick={onOpenHost}>
          Host with us
        </button>
        <a href="mailto:hello@roamlytravel.com">Get in touch</a>
      </div>

      <span className="copyright">© {currentYear} Roamly Travel Co.</span>
    </footer>
  );
}
