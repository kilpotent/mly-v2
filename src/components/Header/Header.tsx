import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../../context/language";
import { useLockScroll, useSectionNav, pad } from "../../lib/hooks";
import { CONTACT } from "../../lib/config";
import LangSwitch from "../LangSwitch/LangSwitch";
import Eclipse from "../Eclipse/Eclipse";
import Icon from "../Icon/Icon";
import styles from "./Header.module.css";

const SECTIONS = [
  { id: "portfolio", key: "nav_projects" },
  { id: "services", key: "nav_services" },
  { id: "reviews", key: "nav_reviews" },
] as const;

export default function Header() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const isHome = pathname === "/";

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const onNav = useSectionNav(closeMenu);
  useLockScroll(menuOpen);

  /* solid background once scrolled, hide while scrolling down, progress line */
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden((prev) => (y < 480 ? false : y > lastY + 4 ? true : y < lastY - 4 ? false : prev));
      lastY = y;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  /* scroll-spy for the home page sections */
  useEffect(() => {
    if (!isHome) return;
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActiveSection(SECTIONS.find((s) => visible.has(s.id))?.id ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const s of SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    }
    return () => {
      io.disconnect();
      setActiveSection(null);
    };
  }, [isHome]);

  /* Esc closes the menu; growing to desktop width closes it too */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onWide = () => mq.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  const headerClass = [
    styles.header,
    scrolled && !menuOpen ? styles.scrolled : "",
    hidden && !menuOpen ? styles.hidden : "",
    menuOpen ? styles.headerMenuOpen : "",
  ].join(" ");

  const menuLinks = [
    ...SECTIONS.map((s) => ({ to: `/#${s.id}`, path: "/", id: s.id as string | undefined, label: t(s.key) })),
    { to: "/about", path: "/about", id: undefined, label: t("nav_about") },
    { to: "/about#contact", path: "/about", id: "contact", label: t("nav_contact") },
  ];

  return (
    <>
      <div ref={progressRef} className={styles.progress} aria-hidden="true" />

      <header className={headerClass}>
        <div className={`container ${styles.inner}`}>
          <Link to="/" className={styles.logo} onClick={(e) => onNav(e, "/")}>
            <img
              src="/images/white_black-logo.png"
              alt="mly design — Maria Limperi, graphic designer"
              width={492}
              height={222}
            />
          </Link>

          <nav className={styles.nav} aria-label="Main">
            {SECTIONS.map((s, i) => (
              <Link
                key={s.id}
                to={`/#${s.id}`}
                onClick={(e) => onNav(e, "/", s.id)}
                className={`${styles.navLink} ${activeSection === s.id ? styles.navActive : ""}`}
                aria-current={activeSection === s.id ? "true" : undefined}
              >
                <span className={styles.navIdx}>{pad(i + 1)}</span>
                {t(s.key)}
              </Link>
            ))}
            <Link
              to="/about"
              onClick={(e) => onNav(e, "/about")}
              className={`${styles.navLink} ${pathname === "/about" ? styles.navActive : ""}`}
              aria-current={pathname === "/about" ? "page" : undefined}
            >
              <span className={styles.navIdx}>04</span>
              {t("nav_about")}
            </Link>
          </nav>

          <div className={styles.actions}>
            <LangSwitch className={styles.desktopOnly} />
            <Link
              to="/about#contact"
              onClick={(e) => onNav(e, "/about", "contact")}
              className={`pill ${styles.talk}`}
            >
              {t("nav_talk")}
              <span className="pill-icon">
                <Icon name="arrow-right" size={15} />
              </span>
            </Link>
            <button
              type="button"
              className={`${styles.menuBtn} ${menuOpen ? styles.menuBtnOpen : ""}`}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className={styles.menuBtnText}>{menuOpen ? t("nav_close") : t("nav_menu")}</span>
              <span className={styles.menuBtnIcon} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        className={`${styles.menu} ${menuOpen ? styles.menuOpen : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <Eclipse className={styles.menuEclipse} />
        <div className="grain" />
        <nav aria-label="Mobile">
          <ul className={styles.menuList}>
            {menuLinks.map((link, i) => (
              <li key={link.to} style={{ "--i": i } as CSSProperties}>
                <Link
                  to={link.to}
                  className={styles.menuLink}
                  onClick={(e) => onNav(e, link.path, link.id)}
                >
                  <span className={styles.menuIdx}>{pad(i + 1)}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.menuFoot}>
          <div className={styles.menuContact}>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}>{CONTACT.phone}</a>
            <div className={styles.menuSocial}>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Icon name="instagram" size={20} />
              </a>
              <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Icon name="facebook" size={20} />
              </a>
            </div>
          </div>
          <LangSwitch />
        </div>
      </div>
    </>
  );
}
