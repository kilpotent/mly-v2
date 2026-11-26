import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useLanguage } from "../../context/language";
import { CATEGORIES, categoryLabelKey, filterPortfolio, useJson, type Loadable } from "../../lib/data";
import { asset } from "../../lib/config";
import Reveal from "../Reveal/Reveal";
import Icon from "../Icon/Icon";
import SitesGrid from "../SitesGrid/SitesGrid";
import ProjectViewer from "../ProjectViewer/ProjectViewer";
import styles from "./Work.module.css";
import type { PortfolioItem, Site } from "../../types";

/** Every 6 tiles, one is shown large (2×2), alternating left / right. */
function featureClass(i: number, total: number): string {
  if (i % 6 !== 0 || i + 2 >= total) return "";
  return (i / 6) % 2 === 0 ? styles.featureLeft : styles.featureRight;
}

interface WorkProps {
  portfolio: Loadable<PortfolioItem[]>;
}

export default function Work({ portfolio }: WorkProps) {
  const { t } = useLanguage();
  const sites = useJson<Site[]>("/JSON/sites.json");
  const [searchParams] = useSearchParams();
  const rawCategory = searchParams.get("category");
  const category = rawCategory || "all";
  // The viewer index only means something for the filter it was opened in.
  const [viewer, setViewer] = useState<{ category: string; index: number } | null>(null);
  const openIndex = viewer?.category === category ? viewer.index : null;
  const setOpenIndex = (index: number | null) =>
    setViewer(index === null ? null : { category, index });
  const filtersRef = useRef<HTMLDivElement>(null);

  const items = portfolio.data ?? [];
  const visible = filterPortfolio(items, category);
  const totalCount = filterPortfolio(items, "all").length;

  // Arriving with a new ?category= (e.g. from a service row further down):
  // bring the filters into view, but don't jump if they're already on screen.
  useEffect(() => {
    if (!rawCategory) return;
    const el = filtersRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [rawCategory]);

  const chips = [
    ...CATEGORIES.map((c) => ({
      key: c.key as string,
      label: t(c.labelKey),
      count: portfolio.data ? filterPortfolio(items, c.key).length : null,
    })),
    { key: "websites", label: t("nav_website_design"), count: sites.data?.length ?? null },
  ];

  return (
    <section id="portfolio" className={styles.work} aria-label={t("projects_title")}>
      <div className="container">
        <Reveal className={styles.head}>
          <div>
            <span className="label">{t("label_work")}</span>
            <h2 className={`display caps ${styles.title}`}>
              {t("projects_title")}
              {portfolio.data && <sup className={styles.titleCount}>({totalCount})</sup>}
            </h2>
          </div>
          <p className={styles.sub}>{t("projects_sub")}</p>
        </Reveal>

        <div ref={filtersRef} className={styles.filters}>
          <nav className={styles.chips} aria-label="Filter projects">
            {chips.map((chip) => (
              <Link
                key={chip.key}
                to={`/?category=${chip.key}`}
                replace
                preventScrollReset
                className={`${styles.chip} ${category === chip.key ? styles.chipActive : ""}`}
                aria-current={category === chip.key ? "true" : undefined}
              >
                {chip.label}
                {chip.count !== null && <span className={styles.chipCount}>{chip.count}</span>}
              </Link>
            ))}
          </nav>
        </div>

        {category === "websites" ? (
          <SitesGrid />
        ) : portfolio.error ? (
          <p className={styles.status}>{t("work_error")}</p>
        ) : !portfolio.data ? (
          <p className={styles.status}>{t("work_loading")}</p>
        ) : (
          <ul key={category} className={styles.grid} aria-live="polite">
            {visible.map((item, i) => (
              <li
                key={item.src}
                className={`${styles.tile} ${featureClass(i, visible.length)}`}
                style={{ "--i": i } as CSSProperties}
              >
                <button
                  type="button"
                  className={styles.tileBtn}
                  onClick={() => setOpenIndex(i)}
                  data-cursor-label={t("work_view")}
                  aria-label={`${item.title} — ${t(categoryLabelKey(item))}`}
                >
                  <img
                    src={asset(item.src)}
                    alt=""
                    width={1938}
                    height={1513}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className={styles.tileInfo}>
                    <span className={styles.tileCat}>
                      {t(categoryLabelKey(item))}
                      {item.full && <> · {t("work_case_study")}</>}
                    </span>
                    <span className={`display ${styles.tileTitle}`}>{item.title}</span>
                  </span>
                  <span className={styles.tileIcon} aria-hidden="true">
                    <Icon name="arrow-up-right" size={18} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ProjectViewer
        items={visible}
        index={openIndex}
        onChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  );
}
