import { useEffect, useState } from "react";
import { RouterContext } from "./RouterContext";
import { readRouteFromHash } from "./routes";

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(readRouteFromHash);
  useEffect(() => {
    const onHashChange = () => setRoute(readRouteFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  return (
    <RouterContext.Provider
      value={{
        route,
        go: (target) => {
          location.hash = target === "home" ? "home" : target;
        },
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}
