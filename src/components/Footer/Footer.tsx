import { Link } from "react-router-dom";
import { useLanguage } from "../../context/language";
import { useSectionNav } from "../../lib/hooks";
import { CONTACT } from "../../lib/config";
import Eclipse from "../Eclipse/Eclipse";
import Icon from "../Icon/Icon";
import styles from "./Footer.module.css";

export default function Footer() {
  const { t } = useLanguage();
  const onNav = useSectionNav();

  const navLinks = [
    { to: "/#portfolio", path: "/", id: "portfolio", label: t("nav_projects") },
    { to: "/#services", path: "/", id: "services", label: t("nav_services") },
    { to: "/#reviews", path: "/", id: "reviews", label: t("nav_reviews") },
    { to: "/sites", path: "/sites", id: undefined, label: t("nav_websites") },
    { to: "/about", path: "/about", id: undefined, label: t("nav_about") },
  ];

  return (
    <footer className={styles.footer}>
      <section className={styles.cta} aria-label={t("footer_cta_label")}>
        <Eclipse className={styles.ctaEclipse} />
        <div className="grain" />
        <div className={`container ${styles.ctaInner}`}>
          <span className="label">{t("footer_cta_label")}</span>
          <Link
            to="/about#contact"
            onClick={(e) => onNav(e, "/about", "contact")}
            className={styles.ctaLink}
          >
            <span className={`display ${styles.ctaText}`}>
              {t("footer_cta_1")}{" "}
              <span className={styles.ctaAccent}>{t("footer_cta_2")}</span>
            </span>
            <span className={styles.ctaBtn} aria-hidden="true">
              <Icon name="arrow-up-right" size={28} strokeWidth={1.5} />
            </span>
          </Link>
        </div>
      </section>

      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <img
            className={styles.logo}
            src="/images/white-logo.png"
            alt="mly design"
            width={6166}
            height={2410}
            loading="lazy"
          />
          <p className={styles.tagline}>{t("intro").replace("<br>", " ")}</p>
        </div>

        <nav className={styles.col} aria-label={t("footer_nav")}>
          <h2 className={styles.colTitle}>{t("footer_nav")}</h2>
          <ul>
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={(e) => onNav(e, l.path, l.id)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.colTitle}>{t("label_contact")}</h2>
          <ul>
            <li>
              <a href={`mailto:${CONTACT.email}`}>
                <Icon name="mail" size={16} /> {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}>
                <Icon name="phone" size={16} /> {CONTACT.phone}
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h2 className={styles.colTitle}>{t("footer_follow")}</h2>
          <ul>
            <li>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" size={16} /> Instagram
              </a>
            </li>
            <li>
              <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                <Icon name="facebook" size={16} /> Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>{t("footer")}</p>
        <button
          type="button"
          className={styles.toTop}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          {t("footer_top")}
          <span className={styles.toTopIcon}>
            <Icon name="arrow-up" size={14} />
          </span>
        </button>
      </div>
    </footer>
  );
}
