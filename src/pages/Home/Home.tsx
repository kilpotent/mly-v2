import { useJson } from "../../lib/data";
import { useHashScroll } from "../../lib/hooks";
import Hero from "../../components/Hero/Hero";
import Work from "../../components/Work/Work";
import Services from "../../components/Services/Services";
import Reviews from "../../components/Reviews/Reviews";
import type { PortfolioItem } from "../../types";

/* Work leads (straight after the hero), then services, then reviews. */
export default function Home() {
  const portfolio = useJson<PortfolioItem[]>("/JSON/portfolio.json");

  // Wait for the grid before honouring /#services or /#reviews, otherwise the
  // grid would load in above the target and push it down after we've scrolled.
  useHashScroll(portfolio.data !== null || portfolio.error);

  return (
    <>
      <Hero />
      <Work portfolio={portfolio} />
      <Services />
      <Reviews />
    </>
  );
}
