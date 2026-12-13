import { motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import { Link } from "react-router-dom";

import FeaturedAppCard from "../components/links/FeaturedAppCard";
import LinkRow from "../components/links/LinkRow";
import ShareButton from "../components/links/ShareButton";
import ThemeToggle from "../components/layout/ThemeToggle";
import { linkPage } from "../constants/links";
import { withPlayReferrer } from "../utils/storeLinks";

const PAGE_TITLE = "Priyanshu Bej | Links";

const { profile, featured, connect, campaign, source, medium } = linkPage;
const tags = { source, medium, campaign };

const featuredHref = featured ? withPlayReferrer(featured.href, tags) : null;
const showFeatured = Boolean(featured) && featured.enabled !== false;
const connectLinks = connect.filter((link) => link.enabled !== false);

const SectionLabel = ({ id, children }) => (
  <h2
    id={id}
    className="mb-3 px-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted dark:text-ink-inverse/70"
  >
    {children}
  </h2>
);

const Links = () => {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const previous = document.title;
    document.title = PAGE_TITLE;
    return () => {
      document.title = previous;
    };
  }, []);

  const container = {
    initial: {},
    animate: { transition: { staggerChildren: reduceMotion ? 0 : 0.06 } },
    exit: { opacity: 0, transition: { duration: 0.15 } },
  };
  const item = reduceMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 14 },
        animate: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
        },
      };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(37,99,235,0.14),transparent_70%)] dark:bg-[radial-gradient(60%_60%_at_50%_0%,rgba(20,184,166,0.14),transparent_70%)]"
      />

      <motion.main
        id="app-content"
        variants={container}
        initial="initial"
        animate="animate"
        exit="exit"
        className="relative mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-5 xs:px-6 lg:max-w-6xl lg:px-10 lg:pb-8 lg:pt-8"
      >
        <motion.header
          variants={item}
          className="flex items-center justify-between"
        >
          <Link
            to="/"
            aria-label="Priyanshu Bej portfolio home"
            className="flex h-10 w-10 items-center justify-center rounded-md bg-ink-strong font-display text-sm font-extrabold text-white transition hover:bg-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary dark:bg-ink-inverse dark:text-ink-strong dark:hover:bg-brand-secondary"
          >
            PB
          </Link>
          <div className="flex items-center gap-2">
            <ShareButton
              title={PAGE_TITLE}
              text={`${profile.name} — ${profile.role}`}
            />
            <ThemeToggle />
          </div>
        </motion.header>

        <div className="flex flex-1 flex-col lg:mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:content-center lg:gap-x-16 xl:gap-x-24">
          <motion.section
            variants={item}
            className="-mt-2 flex flex-col items-center text-center sm:mt-2 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:items-start lg:text-left"
          >
            <img
              src={profile.photo}
              alt={profile.photoAlt}
              width="96"
              height="96"
              className="h-[72px] w-[72px] rounded-full object-cover ring-2 ring-brand-primary ring-offset-4 ring-offset-canvas-light dark:ring-brand-secondary dark:ring-offset-canvas-dark sm:h-[88px] sm:w-[88px] lg:h-24 lg:w-24"
            />
            <h1 className="mt-3 text-2xl font-extrabold lg:mt-5 lg:text-4xl">
              {profile.name}
            </h1>
            <p className="mt-0.5 flex flex-wrap items-center justify-center gap-x-2 text-sm lg:mt-1 lg:justify-start lg:text-base">
              <span className="font-semibold text-brand-primary dark:text-brand-secondary">
                {profile.role}
              </span>
              {profile.location && (
                <span className="inline-flex items-center gap-1 text-xs meta-text lg:text-sm">
                  <FiMapPin aria-hidden="true" />
                  {profile.location}
                </span>
              )}
            </p>
            <p className="mt-2 max-w-sm text-sm meta-text text-balance lg:mt-3 lg:max-w-md lg:text-base">
              {profile.bio}
            </p>
          </motion.section>

          {showFeatured && (
            <div className="mt-5 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-center">
              <FeaturedAppCard
                app={featured}
                href={featuredHref}
                variants={item}
              />
            </div>
          )}

          {connectLinks.length > 0 && (
            <section
              aria-labelledby="links-connect"
              className="mt-8 lg:col-start-1 lg:row-start-2"
            >
              <motion.div variants={item}>
                <SectionLabel id="links-connect">Connect</SectionLabel>
              </motion.div>
              <ul className="space-y-3">
                {connectLinks.map(({ id, ...link }) => (
                  <LinkRow key={id} {...link} variants={item} />
                ))}
              </ul>
            </section>
          )}

          <motion.div
            variants={item}
            className="mt-8 lg:col-start-1 lg:row-start-3 lg:mt-4"
          >
            <Link
              to="/"
              className="button-secondary group min-h-[52px] w-full rounded-xl"
            >
              View full portfolio
              <FiArrowRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

        <motion.footer
          variants={item}
          className="mt-8 text-center text-xs meta-text lg:mt-10"
        >
          © {new Date().getFullYear()} {profile.name}
        </motion.footer>
      </motion.main>
    </div>
  );
};

export default Links;
