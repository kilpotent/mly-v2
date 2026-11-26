import { useState, type FormEvent } from "react";
import { useLanguage } from "../../context/language";
import { submitReview } from "../../lib/data";
import Field from "../Field/Field";
import Icon from "../Icon/Icon";
import styles from "./Reviews.module.css";

interface Message {
  text: string;
  type: "success" | "error";
}

export default function ReviewForm() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<Message | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !text.trim() || !rating) {
      setMessage({ text: t("review_error_fields"), type: "error" });
      return;
    }

    setSending(true);
    setMessage(null);
    try {
      await submitReview({ name: name.trim(), review: text.trim(), rating });
      setMessage({ text: t("review_success"), type: "success" });
      setName("");
      setText("");
      setRating(0);
    } catch {
      setMessage({ text: t("review_error"), type: "error" });
    } finally {
      setSending(false);
    }
  };

  const shown = hoverRating || rating;

  return (
    <form className={styles.form} noValidate onSubmit={handleSubmit}>
      <div className={styles.formRow}>
        <Field
          label={t("review_name_placeholder")}
          name="name"
          value={name}
          onChange={setName}
          autoComplete="name"
        />
        <fieldset className={styles.rating}>
          <legend>{t("review_rating_label")}</legend>
          <div className={styles.ratingStars} onMouseLeave={() => setHoverRating(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <label
                key={n}
                className={`${styles.ratingStar} ${n <= shown ? styles.ratingStarOn : ""}`}
                onMouseEnter={() => setHoverRating(n)}
              >
                <input
                  type="radio"
                  name="rating"
                  value={n}
                  checked={rating === n}
                  onChange={() => setRating(n)}
                  className="sr-only"
                />
                <Icon name="star" size={28} />
                <span className="sr-only">{t("review_star", { n })}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <Field
        label={t("review_text_placeholder")}
        name="review"
        value={text}
        onChange={setText}
        multiline
        rows={4}
      />

      <div className={styles.formActions}>
        <button type="submit" className="pill" disabled={sending}>
          {sending ? t("review_sending") : t("reviews_submit")}
          <span className="pill-icon">
            <Icon name="arrow-right" size={15} />
          </span>
        </button>
        <p
          className={`${styles.formMessage} ${message?.type === "success" ? styles.success : styles.error}`}
          role="status"
        >
          {message?.text}
        </p>
      </div>
    </form>
  );
}
