import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { SiGoogleplay } from "react-icons/si";

const FeaturedAppCard = ({ app, href, variants }) => (
  <motion.section
    variants={variants}
    aria-labelledby="featured-app-title"
    className="relative rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-red-600 p-[1.5px] shadow-[0_28px_60px_-30px_rgba(229,57,53,0.7)]"
  >
    <div className="relative overflow-hidden rounded-[calc(1rem-1.5px)] bg-surface-elevated p-4 dark:bg-surface-dark xs:p-5 sm:p-6 lg:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-amber-300/40 blur-3xl dark:bg-amber-400/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-red-400/25 blur-3xl dark:bg-red-500/15"
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-red-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            {app.badge}
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-orange-600 dark:text-amber-300">
            Featured
          </span>
        </div>

        <div className="mt-4 flex items-center gap-4 lg:mt-6 lg:gap-5">
          <img
            src={app.icon}
            alt={`${app.title} app icon`}
            width="64"
            height="64"
            className="h-16 w-16 shrink-0 sm:h-[72px] sm:w-[72px] lg:h-24 lg:w-24 lg:rounded-[1.4rem] rounded-[1.1rem] shadow-lg ring-1 ring-black/10 dark:ring-white/10"
          />
          <div className="min-w-0">
            <h2
              id="featured-app-title"
              className="text-xl font-extrabold leading-tight xs:text-2xl lg:text-4xl text-ink-strong dark:text-ink-inverse"
            >
              {app.title}
            </h2>
            {app.subtitle && (
              <p className="text-sm font-semibold text-orange-600 lg:text-base dark:text-amber-300">
                {app.subtitle}
              </p>
            )}
            {app.facts?.length > 0 && (
              <p className="mt-1 text-xs meta-text">{app.facts.join(" · ")}</p>
            )}
          </div>
        </div>

        <p className="mt-3 text-[15px] lg:mt-6 lg:text-lg text-ink-base text-pretty dark:text-ink-inverse/90">
          {app.tagline}
        </p>

        {app.highlights?.length > 0 && (
          <ul
            className="mt-3 flex flex-wrap gap-2 lg:mt-5"
            aria-label={`${app.title} highlights`}
          >
            {app.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-200"
              >
                {highlight}
              </li>
            ))}
          </ul>
        )}

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="link-shimmer group relative mt-5 flex min-h-[56px] lg:mt-8 lg:min-h-[64px] lg:text-lg w-full items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl bg-ink-strong px-4 py-3.5 text-[15px] xs:gap-3 xs:px-5 xs:text-base font-bold text-white shadow-lg transition duration-300 ease-premium hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 active:translate-y-0 dark:bg-white dark:text-ink-strong"
        >
          <SiGoogleplay className="text-xl" aria-hidden="true" />
          <span>{app.cta}</span>
          <FiArrowUpRight
            className="text-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
          <span className="sr-only">(opens Google Play)</span>
        </a>
      </div>
    </div>
  </motion.section>
);

export default FeaturedAppCard;
