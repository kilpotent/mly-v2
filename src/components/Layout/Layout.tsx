import { useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLanguage } from "../../context/language";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Cursor from "../Cursor/Cursor";

export default function Layout() {
  const { t } = useLanguage();
  const { pathname } = useLocation();

  // New page → start at the top (unless a #hash asks for a section; the page handles that).
  useLayoutEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">
        {t("skip")}
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <Cursor />
    </>
  );
}
