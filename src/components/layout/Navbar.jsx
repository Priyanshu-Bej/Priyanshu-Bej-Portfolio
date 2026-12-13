import { AnimatePresence, m } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { heroContent, navItems } from "../../constants/site";
import ScrambleText from "../common/ScrambleText";
import ThemeToggle from "./ThemeToggle";

const getPathHash = (path) => {
  const [pathname, hash = ""] = path.split("#");
  return { pathname: pathname || "/", hash: hash ? `#${hash}` : "" };
};

const NavItem = ({ item, currentPathname, currentHash, onNavigate, variant = "default" }) => {
  const { pathname, hash } = getPathHash(item.path);
  const isActive =
    hash.length > 0
      ? currentHash === hash
      : currentPathname === pathname && currentHash.length === 0;

  const baseClassName =
    variant === "sidebar-index"
      ? `group flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold transition ${
          isActive
            ? "bg-surface-muted text-brand-primary dark:bg-surface-dark-muted dark:text-brand-secondary"
            : "text-ink-muted hover:bg-surface-muted hover:text-ink-strong dark:text-ink-inverse/90 dark:hover:bg-surface-dark-muted dark:hover:text-ink-inverse"
        }`
      : `group flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm font-semibold transition ${
          isActive
            ? "bg-ink-strong text-white dark:bg-ink-inverse dark:text-ink-strong"
            : "text-ink-muted hover:bg-surface-muted hover:text-ink-strong dark:text-ink-inverse/90 dark:hover:bg-surface-dark-muted dark:hover:text-ink-inverse"
        }`;

  return (
    <button
      type="button"
      onClick={() => onNavigate(item.path)}
      className={baseClassName}
    >
      <span>{item.label}</span>
      <span className={`text-xs transition ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
        <FiArrowUpRight />
      </span>
    </button>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  const visibleNavItems = useMemo(
    () => navItems.filter((item) => item.id !== "home"),
    []
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  const goTo = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  const goTop = () => {
    setMobileOpen(false);

    if (pathname !== "/" || hash) {
      navigate("/");
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogoClick = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    goTop();
  };

  return (
    <>
      <aside className="scrollbar-premium fixed inset-y-0 left-0 z-[55] hidden w-[19rem] overflow-y-auto border-r border-line-light bg-canvas-light/92 px-5 py-6 backdrop-blur-xl dark:border-line-dark dark:bg-canvas-dark/92 lg:flex lg:flex-col">
        <Link
          to="/"
          onClick={handleLogoClick}
          className="font-display text-2xl font-extrabold leading-none text-ink-strong transition hover:text-brand-primary dark:text-ink-inverse dark:hover:text-brand-secondary"
        >
          <ScrambleText duration={620} delay={80}>
            Priyanshu
          </ScrambleText>
          <ScrambleText
            duration={620}
            delay={160}
            className="block meta-text"
          >
            Bej
          </ScrambleText>
        </Link>

        <button
          type="button"
          onClick={goTop}
          className="mt-8 overflow-hidden rounded-md border border-line-light bg-surface-elevated p-2 text-left transition hover:border-brand-primary dark:border-line-dark dark:bg-surface-dark dark:hover:border-brand-secondary"
          aria-label="Scroll to top"
        >
          <div className="flex aspect-[4/3] w-full flex-col justify-between rounded bg-ink-strong p-4 text-white dark:bg-ink-inverse dark:text-ink-strong">
            <div className="flex items-start justify-between">
              <span className="font-display text-5xl font-extrabold leading-none">PB</span>
              <span className="rounded border border-white/20 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] dark:border-black/20">
                {heroContent.stats[0].value}
              </span>
            </div>
            <p className="max-w-[11rem] text-sm font-semibold leading-tight text-white/90 dark:text-ink-strong">
              Products, systems, product craft.
            </p>
          </div>
          <div className="p-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-primary dark:text-brand-secondary">
              {heroContent.eyebrow}
            </p>
            <p className="mt-2 text-sm text-ink-muted dark:text-ink-inverse/80">
              {heroContent.location}
            </p>
          </div>
        </button>

        <nav
          aria-label="Primary navigation"
          className="mt-7 overflow-hidden border border-line-light bg-surface-elevated dark:border-line-dark dark:bg-surface-dark"
        >
          <p className="border-b border-line-light px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-primary dark:border-line-dark dark:text-brand-secondary">
            Index
          </p>
          <div className="grid divide-y divide-line-light dark:divide-line-dark">
            {visibleNavItems.map((item) => (
              <NavItem
                key={item.id}
                item={item}
                currentPathname={pathname}
                currentHash={hash}
                onNavigate={goTo}
                variant="sidebar-index"
              />
            ))}
          </div>
        </nav>

        <div className="mt-7 space-y-3 border-t border-line-light pt-6 dark:border-line-dark">
          <div className="grid grid-cols-3 gap-2">
            {heroContent.stats.map((stat) => (
              <div key={stat.label} className="rounded-md border border-transparent bg-surface-muted p-2 dark:border-white/10 dark:bg-surface-dark-elevated">
                <p className="text-sm font-bold text-ink-strong dark:text-ink-inverse">
                  {stat.value}
                </p>
                <p className="mt-1 text-[10px] font-semibold leading-tight text-ink-muted dark:text-ink-inverse/80">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </aside>

      <header className="fixed inset-x-0 top-0 z-[60] px-4 pt-4 lg:hidden">
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-lg border px-3 py-3 text-ink-strong transition duration-300 ease-premium dark:text-ink-inverse ${
            isScrolled
              ? "border-line-light bg-white/96 shadow-subtle backdrop-blur-xl dark:border-white/15 dark:bg-black/92"
              : "border-line-light bg-white/94 shadow-subtle backdrop-blur-xl dark:border-white/15 dark:bg-black/88"
          }`}
        >
          <Link
            to="/"
            onClick={handleLogoClick}
            className="font-display text-base font-bold text-current"
          >
            <ScrambleText duration={560} delay={80}>
              Priyanshu Bej
            </ScrambleText>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="icon-button"
            >
              {mobileOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <m.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mx-auto mt-2 max-h-[70vh] max-w-6xl overflow-y-auto rounded-lg border border-line-light bg-white p-2 text-ink-strong shadow-lift dark:border-white/15 dark:bg-black dark:text-ink-inverse">
                <div className="space-y-1">
                  {navItems.map((item) => (
                    <NavItem
                      key={item.id}
                      item={item}
                      currentPathname={pathname}
                      currentHash={hash}
                      onNavigate={goTo}
                    />
                  ))}
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
