import { useLanguage } from "../../context/language";
import Eclipse from "../../components/Eclipse/Eclipse";
import SitesGrid from "../../components/SitesGrid/SitesGrid";
import styles from "./Sites.module.css";

export default function Sites() {
  const { t } = useLanguage();

  return (
    <section className={styles.page} aria-label={t("sites_title")}>
      <Eclipse className={styles.eclipse} />
      <div className="grain" />
      <div className="container">
        <header className={styles.head}>
          <span className="label">{t("label_web")}</span>
          <h1 className={`display caps ${styles.title}`}>{t("sites_title")}</h1>
          <p className={styles.sub}>{t("sites_sub")}</p>
        </header>
        <SitesGrid />
      </div>
    </section>
  );
}
