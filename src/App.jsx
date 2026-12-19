import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import { RouterContext } from "./components/Link.jsx";
import Home from "./pages/Home.jsx";
import Impressum from "./pages/Impressum.jsx";
import Datenschutz from "./pages/Datenschutz.jsx";
import NotFound from "./pages/NotFound.jsx";
import EventToast from "./components/EventToast.jsx";
import ConsentBanner from "./components/ConsentBanner.jsx";
import { useReveal, useRoute } from "./hooks.js";
import { CONTACT } from "./data.js";

const PAGES = {
  "/": { component: Home, title: "Team Alpha Bar – Calisthenics in Wien | Kurs, Verein & Shows" },
  "/impressum": { component: Impressum, title: "Impressum – Team Alpha Bar" },
  "/datenschutz": { component: Datenschutz, title: "Datenschutzerklärung – Team Alpha Bar" },
};
PAGES["/index.html"] = PAGES["/"];
const NOT_FOUND = { component: NotFound, title: "Seite nicht gefunden – Team Alpha Bar" };

// Event admin lives in the portal (login with portal account, admins only). Render redirects too, see render.yaml.
const ADMIN_PATH = "/tabiatenadmin";
if (window.location.pathname.replace(/\/+$/, "") === ADMIN_PATH) window.location.replace(new URL("tabiatenadmin", CONTACT.portal));

export default function App() {
  const router = useRoute();
  const path = router.path.replace(/\/+$/, "") || "/";
  const page = PAGES[path] ?? NOT_FOUND;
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
      {path === "/" && <EventToast />}
      <ConsentBanner />
    </RouterContext.Provider>
  );
}
