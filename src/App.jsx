import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import { RouterContext } from "./components/Link.jsx";
import Home from "./pages/Home.jsx";
import Impressum from "./pages/Impressum.jsx";
import { useReveal, useRoute } from "./hooks.js";

const PAGES = {
  "/": { component: Home, title: "Team Alpha Bar – Calisthenics in Wien | Kurse, Verein & Shows" },
  "/impressum": { component: Impressum, title: "Impressum & Datenschutz – Team Alpha Bar" },
};

export default function App() {
  const router = useRoute();
  const path = router.path.replace(/\/+$/, "") || "/";
  const page = PAGES[path] ?? PAGES["/"];
  const Page = page.component;

  useReveal(path);
  useEffect(() => { document.title = page.title; }, [page]);

  // deep links like /#kurs: content renders after the browser's own hash jump
  useEffect(() => {
    const { hash } = window.location;
    if (hash) requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView());
  }, []);

  return (
    <RouterContext.Provider value={{ ...router, path }}>
      <a className="skip" href="#main">Zum Inhalt springen</a>
      <Nav />
      <Page />
      <Footer />
    </RouterContext.Provider>
  );
}
