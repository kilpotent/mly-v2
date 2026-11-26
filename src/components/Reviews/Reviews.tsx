import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/language";
import { fetchApprovedReviews } from "../../lib/data";
import { pad, usePrefersReducedMotion } from "../../lib/hooks";
import Icon from "../Icon/Icon";
import Reveal from "../Reveal/Reveal";
import ReviewForm from "./ReviewForm";
import styles from "./Reviews.module.css";
import type { Review } from "../../types";

const SLIDE_MS = 8000;

function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className={styles.stars} role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon key={n} name="star" size={15} className={n <= value ? styles.starOn : styles.starOff} />
      ))}
    </span>
  );
}

export default function Reviews() {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [error, setError] = useState(false);
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    fetchApprovedReviews()
      .then((data) => alive && setReviews(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error("Reviews load error:", err);
        if (alive) setError(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  // only auto-advance while the slider is actually on screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const count = reviews?.length ?? 0;
  const current = reviews && count > 0 ? reviews[Math.min(index, count - 1)] : null;
  const autoplay = count > 1 && !reducedMotion;
  const paused = hovering || !inView;

  const go = (next: number) => setIndex((next + count) % count);

  const average = count ? reviews!.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / count : 0;

  return (
    <section id="reviews" className={styles.reviews} aria-label={t("reviews_title")}>
      <div className="container">
        <Reveal className={styles.head}>
          <div>
            <span className="label">{t("reviews_label")}</span>
            <h2 className={`display ${styles.title}`}>{t("reviews_title")}</h2>
          </div>
          {count > 0 && (
            <div className={styles.summary}>
              <span className={`display ${styles.avg}`}>{average.toFixed(1)}</span>
              <div>
                <Stars value={Math.round(average)} label={t("review_star", { n: average.toFixed(1) })} />
                <p className={styles.avgText}>
                  {count === 1 ? t("reviews_avg_one") : t("reviews_avg", { n: count })}
                </p>
              </div>
            </div>
          )}
        </Reveal>

        <div
          ref={stageRef}
          className={styles.stage}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
        >
          <Icon name="quote" size={60} className={styles.quoteMark} />

          {error ? (
            <p className={styles.status}>{t("reviews_error")}</p>
          ) : !reviews ? (
            <p className={styles.status}>{t("reviews_loading")}</p>
          ) : !current ? (
            <p className={styles.status}>{t("reviews_empty")}</p>
          ) : (
            <>
              {/* announce changes only when the visitor drives them, not on every auto-advance */}
              <figure
                key={current.id}
                className={styles.quote}
                aria-live={autoplay && !paused ? "off" : "polite"}
              >
                <blockquote className={styles.text}>{current.review}</blockquote>
                <figcaption className={styles.author}>
                  <span className={styles.avatar} aria-hidden="true">
                    {current.name.trim().charAt(0).toUpperCase()}
                  </span>
                  <span className={styles.authorText}>
                    <span className={styles.name}>{current.name}</span>
                    <Stars value={current.rating} label={t("review_star", { n: current.rating })} />
                  </span>
                </figcaption>
              </figure>

              {count > 1 && (
                <div className={styles.controls}>
                  <div className={styles.people}>
                    {reviews.map((r, i) => (
                      <button
                        key={r.id}
                        type="button"
                        className={`${styles.person} ${i === index ? styles.personActive : ""}`}
                        onClick={() => setIndex(i)}
                        aria-label={t("reviews_goto", { name: r.name })}
                        aria-current={i === index ? "true" : undefined}
                      >
                        {r.name.trim().charAt(0).toUpperCase()}
                      </button>
                    ))}
                  </div>

                  <div className={styles.progress} aria-hidden="true">
                    {autoplay && (
                      <span
                        key={index}
                        className={styles.progressFill}
                        style={{
                          animationDuration: `${SLIDE_MS}ms`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                        onAnimationEnd={() => go(index + 1)}
                      />
                    )}
                  </div>

                  <span className={`display ${styles.counter}`}>
                    {pad(index + 1)}
                    <span> / {pad(count)}</span>
                  </span>

                  <div className={styles.arrows}>
                    <button
                      type="button"
                      className={styles.arrow}
                      onClick={() => go(index - 1)}
                      aria-label={t("reviews_prev")}
                    >
                      <Icon name="arrow-left" size={18} />
                    </button>
                    <button
                      type="button"
                      className={styles.arrow}
                      onClick={() => go(index + 1)}
                      aria-label={t("reviews_next")}
                    >
                      <Icon name="arrow-right" size={18} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className={styles.formToggleRow}>
          <button
            type="button"
            className={`${styles.formToggle} ${formOpen ? styles.formToggleOpen : ""}`}
            aria-expanded={formOpen}
            aria-controls="review-form-panel"
            onClick={() => setFormOpen((o) => !o)}
          >
            {t("reviews_cta")}
            <span className={styles.formToggleIcon}>
              <Icon name="plus" size={18} />
            </span>
          </button>
        </div>

        <div
          id="review-form-panel"
          className={`${styles.formPanel} ${formOpen ? styles.formPanelOpen : ""}`}
          inert={!formOpen}
        >
          <div className={styles.formPanelInner}>
            <ReviewForm />
          </div>
        </div>
      </div>
    </section>
  );
}
