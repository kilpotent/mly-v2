import type { CSSProperties } from "react";
import { useLanguage } from "../../context/language";
import styles from "./Hero.module.css";

/**
 * Same composition as the live mlydesign.gr hero: the purple arc glow across
 * the top, the centred Courier line, "click below to explore" and a chevron.
 * The background is a resized copy of the original photo (13 MB → ~360 KB),
 * so the hero is a single static image — nothing animates behind the text.
 */
export default function Hero() {
  const { t } = useLanguage();
  const [line1, line2 = ""] = t("intro").split("<br>");

  const scrollToWork = () =>
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={styles.inner}>
        <h1 className={styles.intro}>
          <span className={styles.line} style={{ "--d": "150ms" } as CSSProperties}>
            {line1}
          </span>
          <span className={styles.line} style={{ "--d": "350ms" } as CSSProperties}>
            {line2}
          </span>
        </h1>
        <p className={styles.introSub}>{t("intro_sub")}</p>
      </div>

      <button type="button" className={styles.scrollBtn} onClick={scrollToWork} aria-label={t("intro_sub")}>
        <svg width="48" height="48" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
          />
        </svg>
      </button>
    </section>
  );
}
