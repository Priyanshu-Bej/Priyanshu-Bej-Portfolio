import { motion } from "framer-motion";
import { FiArrowRight, FiLayers } from "react-icons/fi";
import { Link } from "react-router-dom";

/** Highlighted call to action that leads from the link page into the portfolio. */
const PortfolioCard = ({ label, subtitle, href, variants }) => (
  <motion.div variants={variants}>
    <Link
      to={href}
      className="group flex min-h-[72px] w-full items-center gap-4 rounded-xl border-2 border-brand-primary bg-surface-elevated p-3 pr-4 shadow-subtle transition duration-300 ease-premium hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary active:translate-y-0 dark:border-brand-secondary dark:bg-surface-dark dark:shadow-dark-subtle dark:focus-visible:outline-brand-secondary"
    >
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-primary text-xl text-white dark:bg-brand-secondary dark:text-ink-strong"
      >
        <FiLayers />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-ink-strong dark:text-ink-inverse">
          {label}
        </span>
        {subtitle && (
          <span className="block truncate text-sm meta-text">{subtitle}</span>
        )}
      </span>
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white transition-transform duration-300 group-hover:translate-x-1 dark:bg-brand-secondary dark:text-ink-strong"
      >
        <FiArrowRight />
      </span>
    </Link>
  </motion.div>
);

export default PortfolioCard;
