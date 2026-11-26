import styles from "./Eclipse.module.css";

/**
 * The brand's purple glow, redrawn as a full eclipse: a black disc with a
 * rim of light. Static on purpose (cheap to paint). Position/size it with `className`.
 */
export default function Eclipse({ className = "" }: { className?: string }) {
  return (
    <div className={`${styles.eclipse} ${className}`} aria-hidden="true">
      <span className={styles.halo} />
      <span className={styles.rim} />
      <span className={styles.disc} />
    </div>
  );
}
