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
            href={`mailto:${SITE_INFO.email.toLowerCase()}`}
            className="inline-flex items-center gap-sm font-body text-body-md leading-5 text-light-primary hover:underline"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 shrink-0 translate-y-px"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            {SITE_INFO.email.toLowerCase()}
          </a>
          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-sm font-body text-body-md leading-5 text-light-primary hover:underline"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 shrink-0 translate-y-px"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
            </svg>
            {SITE_INFO.instagramHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
