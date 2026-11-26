import { useLanguage } from "../../context/language";
import styles from "./LangSwitch.module.css";
import type { Lang } from "../../types";

const LANGS: Lang[] = ["en", "gr"];

export default function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className={`${styles.switch} ${className}`} role="group" aria-label={t("lang_switch")}>
      <span className={styles.thumb} data-pos={lang} aria-hidden="true" />
      {LANGS.map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
