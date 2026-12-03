import { useContext } from "react";
import { ProgressContext } from "./ProgressContext";

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw Error("useProgress outside provider");
  return ctx;
}
