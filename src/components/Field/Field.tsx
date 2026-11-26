import { useId } from "react";
import styles from "./Field.module.css";

interface FieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email";
  multiline?: boolean;
  rows?: number;
  autoComplete?: string;
}

/** Underlined input whose label floats up when focused or filled. */
export default function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  multiline = false,
  rows = 4,
  autoComplete,
}: FieldProps) {
  const id = useId();

  return (
    <div className={styles.field}>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          value={value}
          placeholder=" "
          required
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder=" "
          autoComplete={autoComplete}
          required
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      <label htmlFor={id}>{label}</label>
      <span className={styles.bar} aria-hidden="true" />
    </div>
  );
}
