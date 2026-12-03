import { createContext, useContext } from "react";

export const LabContext = createContext(null);

/** The Heuristics Lab's own progress, kept apart from the territory fragments. */
export function useLab() {
  const ctx = useContext(LabContext);
  if (!ctx) throw Error("useLab outside LabProvider");
  return ctx;
}
