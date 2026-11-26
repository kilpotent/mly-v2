import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/language";
import { useSectionNav, usePrefersReducedMotion, pad } from "../../lib/hooks";
import Reveal from "../Reveal/Reveal";
import Icon from "../Icon/Icon";
import styles from "./Services.module.css";

/* Each service row opens the matching filter of the work grid, and has one
   project picked to show in the preview beside the list. */
const SERVICES = [
  { key: "branding", category: "branding", image: "/images/purple_spot.jpg" },
  { key: "logo", category: "logo", image: "/images/memories.jpg" },
  { key: "print", category: "prints", image: "/images/entertech.jpg" },
  { key: "packaging", category: "packaging", image: "/images/tsiatsos.jpg" },
  { key: "website", category: "websites", image: "/site-images/nostos.jpg" },
];

const SLIDE_MS = 4200;

export default function Services() {
  const { t } = useLanguage();
  const onNav = useSectionNav();
  const reducedMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  // only cycle while the preview is actually on screen
  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoplay = !reducedMotion;
  const paused = hovering || !inView;

  return (
    <section id="services" className={styles.services} aria-label={t("services_title")}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.aside}>
          <div className={styles.sticky}>
            <span className="label">{t("label_services")}</span>
            <h2 className={`display caps ${styles.title}`}>{t("services_title")}</h2>
            <p className={styles.lead}>{t("services_sub1")}</p>
            <p className={styles.lead2}>{t("services_sub2")}</p>

            {/* decorative: the list next to it carries the same information */}
            <div ref={previewRef} className={styles.preview} aria-hidden="true">
              <div className={styles.frame}>
                {SERVICES.map((s, i) => (
                  <img
                    key={s.key}
                    className={`${styles.shot} ${i === active ? styles.shotActive : ""}`}
                    src={s.image}
                    alt=""
                    width={1938}
                    height={1513}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
                <div className={styles.caption}>
                  <span className={styles.captionNum}>
                    {pad(active + 1)} / {pad(SERVICES.length)}
                  </span>
                  <span key={active} className={`display ${styles.captionTitle}`}>
                    {t(`services_${SERVICES[active].key}_title`)}
                  </span>
                </div>
              </div>

              <div className={styles.bars}>
                {SERVICES.map((s, i) => (
                  <span
                    key={s.key}
                    className={`${styles.bar} ${i < active || (i === active && !autoplay) ? styles.barDone : ""}`}
                  >
                    {i === active && autoplay && (
                      <span
                        key={active}
                        className={styles.barFill}
                        style={{
                          animationDuration: `${SLIDE_MS}ms`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                        onAnimationEnd={() => setActive((active + 1) % SERVICES.length)}
                      />
                    )}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to="/about#contact"
              onClick={(e) => onNav(e, "/about", "contact")}
              className="pill"
            >
              {t("services_cta")}
              <span className="pill-icon">
                <Icon name="arrow-right" size={15} />
              </span>
            </Link>
          </div>
        </div>

        <ol
          className={styles.list}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
        >
          {SERVICES.map((s, i) => (
            <li key={s.key}>
              <Reveal delay={i * 70}>
                <Link
                  to={`/?category=${s.category}`}
                  className={styles.card}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className={styles.num} aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <span className={styles.body}>
                    <h3 className={`display ${styles.cardTitle}`}>{t(`services_${s.key}_title`)}</h3>
                    <p className={styles.cardDesc}>{t(`services_${s.key}_desc`)}</p>
                    <span className={styles.cardMore}>{t("services_see_work")}</span>
                  </span>
                  <span className={styles.cardArrow} aria-hidden="true">
                    <Icon name="arrow-up-right" size={20} />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
