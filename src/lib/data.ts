import { useEffect, useState } from "react";
import { SUPABASE_KEY, SUPABASE_URL } from "./config";
import type { PortfolioItem, Review } from "../types";

/* ---------- JSON files in /public (cached so every section shares one request) ---------- */

const jsonCache = new Map<string, Promise<unknown>>();

function loadJson<T>(url: string): Promise<T> {
  let request = jsonCache.get(url);
  if (!request) {
    request = fetch(url).then((res) => {
      if (!res.ok) throw new Error(`Failed to load ${url}`);
      return res.json();
    });
    jsonCache.set(url, request);
    request.catch(() => jsonCache.delete(url));
  }
  return request as Promise<T>;
}

export interface Loadable<T> {
  data: T | null;
  error: boolean;
}

export function useJson<T>(url: string): Loadable<T> {
  const [state, setState] = useState<Loadable<T>>({ data: null, error: false });

  useEffect(() => {
    let alive = true;
    loadJson<T>(url)
      .then((data) => alive && setState({ data, error: false }))
      .catch((err) => {
        console.error(err);
        if (alive) setState({ data: null, error: true });
      });
    return () => {
      alive = false;
    };
  }, [url]);

  return state;
}

/* ---------- portfolio filtering (same rules as the live site) ---------- */

export const CATEGORIES = [
  { key: "all", labelKey: "nav_all" },
  { key: "branding", labelKey: "nav_branding" },
  { key: "logo", labelKey: "nav_logo" },
  { key: "prints", labelKey: "nav_prints" },
  { key: "packaging", labelKey: "nav_packaging" },
] as const;

export function filterPortfolio(items: PortfolioItem[], category: string): PortfolioItem[] {
  return items.filter((item) => {
    const cats = (item.category || "").split(" ");
    const packagingOnly = cats.includes("packaging-only");
    if (category === "all") return !packagingOnly;
    if (category === "packaging") return cats.includes("packaging") || packagingOnly;
    return cats.includes(category);
  });
}

/** Translation key for the small category tag shown on a tile. */
export function categoryLabelKey(item: PortfolioItem): string {
  const first = (item.category || "").split(" ")[0];
  if (first === "packaging-only") return "cat_packaging";
  return `cat_${first}`;
}

/* ---------- reviews (Supabase REST) ---------- */

const supabaseHeaders = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
};

export async function fetchApprovedReviews(): Promise<Review[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/reviews?approved=eq.true&order=id.desc`, {
    headers: supabaseHeaders,
  });
  if (!res.ok) throw new Error("Failed to load reviews");
  return res.json();
}

export async function submitReview(review: { name: string; review: string; rating: number }) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/reviews`, {
    method: "POST",
    headers: {
      ...supabaseHeaders,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ ...review, approved: false }),
  });
  if (!res.ok) throw new Error("Submission failed");
}
