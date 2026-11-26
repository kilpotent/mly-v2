import { useLanguage } from "../../context/language";
import { useJson } from "../../lib/data";
import { asset } from "../../lib/config";
import { pad } from "../../lib/hooks";
import Reveal from "../Reveal/Reveal";
import Icon from "../Icon/Icon";
import styles from "./SitesGrid.module.css";
import type { Site } from "../../types";

function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Client websites, each shown inside a little browser window. */
export default function SitesGrid() {
  const { t } = useLanguage();
  const { data: sites, error } = useJson<Site[]>("/JSON/sites.json");

  if (error) return <p className={styles.status}>{t("sites_error")}</p>;
  if (!sites) return <p className={styles.status}>{t("sites_loading")}</p>;
  if (sites.length === 0) return <p className={styles.status}>{t("sites_empty")}</p>;

  return (
    <ul className={styles.grid}>
      {sites.map((site, i) => (
        <li key={site.url}>
          <Reveal delay={(i % 2) * 120}>
            <a
              className={styles.card}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-label={t("sites_visit")}
            >
              <div className={styles.browser}>
                <div className={styles.chrome} aria-hidden="true">
                  <span className={styles.dots}>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={styles.url}>{site.displayUrl ?? hostname(site.url)}</span>
                </div>
                <div className={styles.screen}>
                  <img
                    src={asset(site.screenshot)}
                    alt={`Screenshot of ${site.title}`}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className={styles.meta}>
                <span className={styles.idx}>{pad(i + 1)}</span>
                <div className={styles.text}>
                  <h3 className={`display ${styles.title}`}>{site.title}</h3>
                  {site.description && <p className={styles.desc}>{site.description}</p>}
                </div>
                <span className={styles.visit}>
                  {t("sites_visit")}
                  <Icon name="arrow-up-right" size={16} />
                </span>
              </div>
            </a>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
