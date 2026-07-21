import { useCallback, useEffect, useState } from "react";
import Linktree from "./pages/Linktree";
import Site from "./pages/Site";

type Route = "links" | "site";

const getRoute = (): Route =>
  window.location.hash.startsWith("#/site") ? "site" : "links";

export default function App() {
  const [route, setRoute] = useState<Route>(getRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const goToSite = useCallback(() => {
    window.location.hash = "#/site";
  }, []);

  const goToLinks = useCallback(() => {
    window.location.hash = "#/";
  }, []);

  return route === "site" ? (
    <Site goToLinks={goToLinks} />
  ) : (
    <Linktree goToSite={goToSite} />
  );
}
