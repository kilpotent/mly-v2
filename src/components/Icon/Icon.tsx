import type { ReactNode } from "react";

export type IconName =
  | "arrow-right"
  | "arrow-left"
  | "arrow-up"
  | "arrow-down"
  | "arrow-up-right"
  | "close"
  | "plus"
  | "mail"
  | "phone"
  | "instagram"
  | "facebook"
  | "star"
  | "quote"
  | "spark";

const PATHS: Record<IconName, ReactNode> = {
  "arrow-right": <path d="M4 12h16M14 6l6 6-6 6" />,
  "arrow-left": <path d="M20 12H4M10 6l-6 6 6 6" />,
  "arrow-up": <path d="M12 20V4M6 10l6-6 6 6" />,
  "arrow-down": <path d="M12 4v16M6 14l6 6 6-6" />,
  "arrow-up-right": <path d="M6 18 18 6M8 6h10v10" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  phone: (
    <path d="M21.5 16.6v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.6 3.9 2 2 0 0 1 3.6 1.7h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.5 9.6a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: <path d="M15.5 3H13a4.5 4.5 0 0 0-4.5 4.5V10H6v4h2.5v7h4v-7h3l.5-4h-3.5V7.6a.6.6 0 0 1 .6-.6h2.4z" />,
  star: (
    <path
      d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z"
      fill="currentColor"
      stroke="none"
    />
  ),
  quote: (
    <path
      d="M9.6 6H5.8A1.8 1.8 0 0 0 4 7.8v4.4A1.8 1.8 0 0 0 5.8 14H8v.6A3.4 3.4 0 0 1 4.6 18H4v2.2h.8A5.6 5.6 0 0 0 10.4 14.6V6.8a.8.8 0 0 0-.8-.8zm10 0h-3.8A1.8 1.8 0 0 0 14 7.8v4.4a1.8 1.8 0 0 0 1.8 1.8H18v.6a3.4 3.4 0 0 1-3.4 3.4H14v2.2h.8a5.6 5.6 0 0 0 5.6-5.6V6.8a.8.8 0 0 0-.8-.8z"
      fill="currentColor"
      stroke="none"
    />
  ),
  spark: (
    <path
      d="M12 1.5c.7 5.6 2.6 9.1 10.5 10.5-7.9 1.4-9.8 4.9-10.5 10.5C11.3 16.9 9.4 13.4 1.5 12 9.4 10.6 11.3 7.1 12 1.5z"
      fill="currentColor"
      stroke="none"
    />
  ),
};

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export default function Icon({ name, size = 20, className, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
