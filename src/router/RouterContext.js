import { createContext } from "react";

export const RouterContext = createContext({
  route: "home",
  go: () => {},
});
