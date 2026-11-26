import { Link } from "react-router-dom";
import { useLanguage } from "../../context/language";
import Eclipse from "../../components/Eclipse/Eclipse";
import Icon from "../../components/Icon/Icon";
import styles from "./NotFound.module.css";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className={styles.page}>
      <Eclipse className={styles.eclipse} />
      <div className="grain" />
      <div className={`container ${styles.inner}`}>
        <p className={`display ${styles.code}`} aria-hidden="true">
          404
        </p>
        <h1 className={`display ${styles.title}`}>{t("notfound_title")}</h1>
        <Link to="/" className="pill">
          {t("notfound_back")}
          <span className="pill-icon">
            <Icon name="arrow-right" size={15} />
          </span>
        </Link>
      </div>
    </section>
  );
}
