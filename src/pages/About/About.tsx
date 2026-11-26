import type { CSSProperties } from "react";
import { useLanguage } from "../../context/language";
import { useHashScroll, pad } from "../../lib/hooks";
import Eclipse from "../../components/Eclipse/Eclipse";
import Reveal from "../../components/Reveal/Reveal";
import ContactPanel from "../../components/ContactPanel/ContactPanel";
import styles from "./About.module.css";

export default function About() {
  const { t } = useLanguage();
  useHashScroll();

  const [line1, line2 = ""] = t("about_heading").split("<br>");
  const words = line2.trim().split(" ");
  const lastWord = words.pop() ?? "";
  const leadWords = words.join(" ");

  const stats = [
    { value: "2020", label: t("about_stat_since") },
    { value: "05", label: t("about_stat_fields") },
    { value: "GR", label: t("about_stat_base") },
  ];

  return (
    <>
      <section className={styles.hero} aria-label={t("label_about")}>
        <Eclipse className={styles.eclipse} />
        <div className="grain" />
        <div className={`container ${styles.heroInner}`}>
          <span className={`label ${styles.heroLabel}`}>{t("label_about")}</span>
          <h1 className={`display caps ${styles.heading}`}>
            <span className={styles.line} style={{ "--d": "80ms" } as CSSProperties}>
              {line1}
            </span>
            <span className={styles.line} style={{ "--d": "220ms" } as CSSProperties}>
              {leadWords}{" "}
              <span className={styles.accent}>{lastWord}</span>
            </span>
          </h1>

          <div className={styles.heroBottom}>
            <p className={styles.sub}>{t("about_sub")}</p>
            <dl className={styles.stats}>
              {stats.map((s) => (
                <div key={s.label} className={styles.stat}>
                  <dt>{s.label}</dt>
                  <dd className="display">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className={styles.approach} aria-label={t("label_approach")}>
        <div className="container">
          <span className="label">{t("label_approach")}</span>
          <ol className={styles.steps}>
            {[1, 2, 3].map((n, i) => (
              <li key={n} className={styles.step}>
                <span className={styles.node} aria-hidden="true" />
                <Reveal delay={i * 140}>
                  <span className={styles.stepNum} aria-hidden="true">
                    {pad(n)}
                  </span>
                  <h2 className={`display ${styles.stepTitle}`}>{t(`about_step${n}`)}</h2>
                  <p className={styles.stepText}>{t(`about_point${n}`)}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactPanel />
    </>
  );
}
