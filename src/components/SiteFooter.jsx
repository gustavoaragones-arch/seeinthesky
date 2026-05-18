import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../config/site.js';

export default function SiteFooter() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer__inner">
        <div className="site-footer__primary">
          <p className="site-footer__copy">© See in the Sky</p>
          <p className="site-footer__line">Some nights are worth looking up for.</p>
        </div>
        <div className="site-footer__aside">
          <p className="site-footer__discovery">The sky changes every night.</p>
          <div className="site-footer__links">
            <Link to="/en/about" className="site-footer__link">
              About
            </Link>
            <Link to="/en/privacy" className="site-footer__link">
              Privacy
            </Link>
            <Link to="/en/disclaimer" className="site-footer__link">
              Disclaimer
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="site-footer__link">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
