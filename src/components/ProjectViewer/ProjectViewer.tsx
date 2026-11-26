import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "../../context/language";
import { categoryLabelKey } from "../../lib/data";
import { asset } from "../../lib/config";
import { useLockScroll, pad } from "../../lib/hooks";
import Icon from "../Icon/Icon";
import styles from "./ProjectViewer.module.css";
import type { PortfolioItem } from "../../types";

interface ProjectViewerProps {
  items: PortfolioItem[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}

/**
 * Full-screen viewer. Projects with a `full` image are tall presentation
 * boards, so they open as a scrolling case study; the rest are fitted to the screen.
 */
export default function ProjectViewer({ items, index, onChange, onClose }: ProjectViewerProps) {
  const { t } = useLanguage();
  const open = index !== null && index < items.length;
  const item = open ? items[index] : null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useLockScroll(open);

  // focus the close button on open, give focus back to the tile on close
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => returnFocus.current?.focus();
  }, [open]);

  // each project starts at the top of its board
  useEffect(() => {
    stageRef.current?.scrollTo({ top: 0 });
  }, [index]);

  useEffect(() => {
    if (!open || index === null) return;
    const count = items.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onChange((index + 1) % count);
      else if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, items.length, onChange, onClose]);

  if (!item || index === null) return null;

  const count = items.length;
  const isCaseStudy = Boolean(item.full);

  return createPortal(
    <div className={styles.viewer} role="dialog" aria-modal="true" aria-label={item.title}>
      <header className={styles.bar}>
        <span className={styles.counter}>
          {pad(index + 1)}
          <span> / {pad(count)}</span>
        </span>
        <div className={styles.meta}>
          <h2 className={`display ${styles.title}`}>{item.title}</h2>
          <span className={styles.cat}>{t(categoryLabelKey(item))}</span>
        </div>
        <div className={styles.controls}>
          {count > 1 && (
            <>
              <button
                type="button"
                className={styles.ctrl}
                onClick={() => onChange((index - 1 + count) % count)}
                aria-label={t("viewer_prev")}
              >
                <Icon name="arrow-left" size={18} />
              </button>
              <button
                type="button"
                className={styles.ctrl}
                onClick={() => onChange((index + 1) % count)}
                aria-label={t("viewer_next")}
              >
                <Icon name="arrow-right" size={18} />
              </button>
            </>
          )}
          <button
            ref={closeRef}
            type="button"
            className={`${styles.ctrl} ${styles.close}`}
            onClick={onClose}
            aria-label={t("viewer_close")}
          >
            <Icon name="close" size={18} />
          </button>
        </div>
      </header>

      <div
        ref={stageRef}
        className={`${styles.stage} ${isCaseStudy ? styles.stageCase : styles.stageSingle}`}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <ViewerImage key={item.src} item={item} caseStudy={isCaseStudy} />
        {isCaseStudy && <p className={styles.hint}>{t("viewer_scroll")}</p>}
      </div>
    </div>,
    document.body,
  );
}

/** Shows the (already cached) thumbnail until the large board has loaded. */
function ViewerImage({ item, caseStudy }: { item: PortfolioItem; caseStudy: boolean }) {
  const [loaded, setLoaded] = useState(!item.full);

  return (
    <figure className={`${styles.figure} ${caseStudy ? styles.figureCase : ""}`}>
      {!loaded && <img className={styles.placeholder} src={asset(item.src)} alt="" />}
      <img
        className={`${styles.image} ${loaded ? styles.imageLoaded : ""}`}
        src={asset(item.full ?? item.src)}
        alt={item.alt ?? item.title}
        decoding="async"
        onLoad={() => setLoaded(true)}
      />
    </figure>
  );
}
