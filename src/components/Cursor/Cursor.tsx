import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./Cursor.module.css";

/**
 * Dot + trailing ring. The ring grows over links/buttons and turns into a
 * filled purple "View" badge over anything with `data-cursor-label`.
 * Mouse-only: touch and pen keep the system behaviour.
 */
export default function Cursor() {
  const [enabled] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches,
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!enabled || !root || !ring || !dot || !label) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let shown = false;
    let frame = 0;
    let lastTime = 0;

    // Ring catches up ~45% of the gap per 60 Hz frame (≈80 ms to settle),
    // scaled by real frame time so it feels the same at 120 Hz or under load.
    const loop = (now: number) => {
      const dt = Math.min(64, now - lastTime || 16.7);
      lastTime = now;
      const k = reduced ? 1 : 1 - Math.pow(0.55, dt / 16.7);
      rx += (x - rx) * k;
      ry += (y - ry) * k;
      if (Math.abs(x - rx) < 0.15 && Math.abs(y - ry) < 0.15) {
        rx = x;
        ry = y;
        frame = 0; // settled: stop until the mouse moves again
      } else {
        frame = requestAnimationFrame(loop);
      }
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    };

    const kick = () => {
      if (frame) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const show = () => {
      shown = true;
      root.classList.add(styles.visible);
    };
    const hide = () => {
      shown = false;
      root.classList.remove(styles.visible);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!shown) {
        rx = x;
        ry = y;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        show();
      }
      kick();
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest<HTMLElement>("[data-cursor-label]");
      const field = target?.closest("input, textarea, select");
      const interactive = target?.closest("a, button, label, [role='button'], summary");
      ring.classList.toggle(styles.labelled, !!labelled);
      ring.classList.toggle(styles.hover, !labelled && !!interactive);
      root.classList.toggle(styles.overField, !!field);
      label.textContent = labelled?.dataset.cursorLabel ?? "";
    };

    const onDown = () => ring.classList.add(styles.pressed);
    const onUp = () => ring.classList.remove(styles.pressed);
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) hide();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("blur", hide);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    // Without this, a hot reload leaves the old loop running.
    import.meta.hot?.dispose(() => cancelAnimationFrame(frame));

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", hide);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return createPortal(
    <div ref={rootRef} className={styles.cursor} aria-hidden="true">
      <div ref={ringRef} className={styles.ring}>
        <span className={styles.ringShape} />
        <span ref={labelRef} className={styles.label} />
      </div>
      <div ref={dotRef} className={styles.dot} />
    </div>,
    document.body,
  );
}
