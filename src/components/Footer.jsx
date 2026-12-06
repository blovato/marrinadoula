import { Link } from 'react-router-dom';
import { SITE_INFO } from '../data/siteContent';

export default function Footer({ hasBorderTop = false }) {
  return (
    <footer
      id="connect-footer"
      className={`bg-light-surface py-xl md:py-2xl ${hasBorderTop ? 'border-t border-light-outline-variant' : ''}`}
    >
      <div className="max-w-5xl mx-auto px-lg lg:px-xl flex flex-col md:flex-row md:items-center justify-between gap-md md:gap-lg">
        <div className="flex flex-col gap-xs">
          <Link
            to="/connect"
            className="font-headline italic text-headline-md text-light-on-surface hover:text-light-primary transition-colors duration-press w-fit"
          >
            Let’s Connect
          </Link>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Serving families across {SITE_INFO.region}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-sm sm:gap-lg">
          <a
            href={`mailto:${SITE_INFO.email}`}
            className="font-body text-body-md text-light-primary hover:underline"
          >
            {SITE_INFO.email}
          </a>
          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-press"
          >
            {SITE_INFO.instagramHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
