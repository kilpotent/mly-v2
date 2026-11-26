export type Lang = "en" | "gr";

export interface PortfolioItem {
  title: string;
  src: string;
  full?: string;
  category?: string;
  alt?: string;
}

export interface Site {
  title: string;
  description?: string;
  screenshot: string;
  url: string;
  /** Text shown in the mock address bar instead of the real hostname (e.g. for concept sites hosted on vercel.app). */
  displayUrl?: string;
}

export interface Review {
  id: number;
  name: string;
  review: string;
  rating: number;
  approved?: boolean;
}
