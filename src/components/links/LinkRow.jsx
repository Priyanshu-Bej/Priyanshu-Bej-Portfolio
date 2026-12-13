import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { Link } from "react-router-dom";

import { copyText } from "../../utils/clipboard";

const rowClassName =
  "group flex min-h-[64px] w-full items-center gap-4 rounded-xl border border-line-light bg-surface-elevated p-3 pr-4 text-left shadow-subtle transition duration-300 ease-premium hover:-translate-y-0.5 hover:border-brand-primary hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary active:translate-y-0 dark:border-line-dark dark:bg-surface-dark dark:shadow-dark-subtle dark:hover:border-brand-secondary";

const RowBody = ({ icon: Icon, label, subtitle, trailing }) => (
  <>
    <span
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-primary-soft text-xl text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white dark:bg-brand-secondary/15 dark:text-brand-secondary dark:group-hover:bg-brand-secondary dark:group-hover:text-ink-strong"
    >
      {Icon && <Icon />}
    </span>
    <span className="min-w-0 flex-1">
      <span className="block truncate font-semibold text-ink-strong dark:text-ink-inverse">
        {label}
      </span>
      {subtitle && (
        <span className="block truncate text-sm meta-text">{subtitle}</span>
      )}
    </span>
    {trailing}
  </>
);

/** A row that copies `copy` to the clipboard instead of navigating. */
const CopyRow = ({ copy, label, subtitle, icon }) => {
  const [status, setStatus] = useState("idle");
  const timer = useRef();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    try {
      await copyText(copy);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2000);
  };

  const copied = status === "copied";
  const statusText = copied
    ? "Copied to clipboard"
    : status === "failed"
      ? "Couldn't copy, press and hold to select"
      : subtitle;

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Copy ${label.toLowerCase()} ${copy}`}
      className={rowClassName}
    >
      <RowBody
        icon={icon}
        label={label}
        subtitle={<span aria-live="polite">{statusText}</span>}
        trailing={
          <span
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition duration-300 ${
              copied
                ? "border-success/40 bg-success/10 text-success"
                : "border-line-light text-ink-muted group-hover:border-brand-primary group-hover:text-brand-primary dark:border-line-dark dark:text-ink-inverse/80 dark:group-hover:border-brand-secondary dark:group-hover:text-brand-secondary"
            }`}
          >
            {copied ? (
              <FiCheck aria-hidden="true" />
            ) : (
              <FiCopy aria-hidden="true" />
            )}
            {copied ? "Copied" : "Copy"}
          </span>
        }
      />
    </button>
  );
};

const LinkRow = ({ href, copy, label, subtitle, icon, variants }) => {
  const body = (
    <RowBody
      icon={icon}
      label={label}
      subtitle={subtitle}
      trailing={
        <FiArrowUpRight
          aria-hidden="true"
          className="shrink-0 text-lg text-ink-faint transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-primary dark:group-hover:text-brand-secondary"
        />
      }
    />
  );

  let row;
  if (copy) {
    row = <CopyRow copy={copy} label={label} subtitle={subtitle} icon={icon} />;
  } else if (href.startsWith("/")) {
    row = (
      <Link to={href} className={rowClassName}>
        {body}
      </Link>
    );
  } else {
    row = (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={rowClassName}
      >
        {body}
      </a>
    );
  }

  return <motion.li variants={variants}>{row}</motion.li>;
};

export default LinkRow;
