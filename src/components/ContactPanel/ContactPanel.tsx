import { useState, type FormEvent } from "react";
import { useLanguage } from "../../context/language";
import { CONTACT, FORMSPREE_ENDPOINT } from "../../lib/config";
import Eclipse from "../Eclipse/Eclipse";
import Field from "../Field/Field";
import Icon from "../Icon/Icon";
import Reveal from "../Reveal/Reveal";
import styles from "./ContactPanel.module.css";

interface Message {
  text: string;
  type: "success" | "error";
}

export default function ContactPanel() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Message | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ text: t("contact_error_fields"), type: "error" });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus({ text: t("contact_success"), type: "success" });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus({ text: t("contact_error"), type: "error" });
    } finally {
      setSending(false);
    }
  };

  const channels = [
    {
      href: `mailto:${CONTACT.email}`,
      label: t("contact_email"),
      value: CONTACT.email,
      icon: "mail" as const,
    },
    {
      href: `tel:${CONTACT.phone.replace(/\s+/g, "")}`,
      label: t("contact_phone"),
      value: CONTACT.phone,
      icon: "phone" as const,
    },
  ];

  return (
    <section id="contact" className={styles.contact} aria-label={t("contact_title")}>
      <div className="container">
        <Reveal className={styles.card}>
          <div className={styles.info}>
            <Eclipse className={styles.eclipse} />
            <div className="grain" />
            <span className="label">{t("label_contact")}</span>
            <h2 className={`display caps ${styles.title}`}>{t("contact_title")}</h2>
            <p className={styles.lead}>{t("contact_lead")}</p>

            <ul className={styles.channels}>
              {channels.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className={styles.channel}>
                    <span className={styles.channelIcon}>
                      <Icon name={c.icon} size={18} />
                    </span>
                    <span className={styles.channelText}>
                      <span className={styles.channelLabel}>{c.label}</span>
                      <span className={styles.channelValue}>{c.value}</span>
                    </span>
                    <Icon name="arrow-up-right" size={18} className={styles.channelArrow} />
                  </a>
                </li>
              ))}
            </ul>

            <div className={styles.social}>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" size={16} /> Instagram
              </a>
              <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                <Icon name="facebook" size={16} /> Facebook
              </a>
            </div>
          </div>

          <form className={styles.form} noValidate onSubmit={handleSubmit}>
            <Field
              label={t("contact_name_placeholder")}
              name="name"
              value={name}
              onChange={setName}
              autoComplete="name"
            />
            <Field
              label={t("contact_email_placeholder")}
              name="email"
              type="email"
              value={email}
              onChange={setEmail}
              autoComplete="email"
            />
            <Field
              label={t("contact_message_placeholder")}
              name="message"
              value={message}
              onChange={setMessage}
              multiline
              rows={5}
            />
            <div className={styles.actions}>
              <button type="submit" className="pill" disabled={sending}>
                {sending ? t("contact_sending") : t("contact_submit")}
                <span className="pill-icon">
                  <Icon name="arrow-right" size={15} />
                </span>
              </button>
              <p
                className={`${styles.status} ${status?.type === "success" ? styles.success : styles.error}`}
                role="status"
              >
                {status?.text}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
