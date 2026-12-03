import { useEffect } from "react";
import { useRoute } from "./lib/router.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Pay from "./pages/Pay.jsx";
import Drivers from "./pages/Drivers.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Privacy from "./pages/Privacy.jsx";
import SmsTerms from "./pages/SmsTerms.jsx";
import NotFound from "./pages/NotFound.jsx";

const ROUTES = {
  "/": Home,
  "/services": Services,
  "/pay": Pay,
  "/drivers": Drivers,
  "/about": About,
  "/contact": Contact,
  "/privacy": Privacy,
  "/sms-terms": SmsTerms,
};

const TITLES = {
  "/": "KOC Logistic LLC — Power Only & Van Freight Dispatch",
  "/services": "Services — KOC Logistic LLC",
  "/pay": "Pay & Fees — KOC Logistic LLC",
  "/drivers": "Apply to Drive — KOC Logistic LLC",
  "/about": "About — KOC Logistic LLC",
  "/contact": "Contact — KOC Logistic LLC",
  "/privacy": "Privacy Policy — KOC Logistic LLC",
  "/sms-terms": "SMS Terms & Conditions — KOC Logistic LLC",
};

export default function App() {
  const route = useRoute();
  const [path, anchor] = route.split("#");
  const Page = ROUTES[path] || NotFound;

  useEffect(() => {
    document.title = TITLES[path] || "KOC Logistic LLC";
  }, [path]);

  // On navigation: jump to an in-page anchor (e.g. /services#power-only) if one
  // was given, otherwise reset to the top of the page.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (anchor) {
      const el = document.getElementById(anchor);
      if (el) {
        requestAnimationFrame(() =>
          el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
        );
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [path, anchor]);

  return (
    <Layout>
      <Page />
    </Layout>
  );
}
