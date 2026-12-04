import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BADGES, FRAGMENTS } from "../../data/progress";
import { ProgressContext } from "./ProgressContext";

const PROGRESS_STORAGE_KEY = "aaux.progress.v1";

const EMPTY_PROGRESS = {
  visited: [],
  done: [],
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.visited) && Array.isArray(saved.done)) return saved;
  } catch {
    // Storage can be unavailable (private browsing, quota); carry on without it.
  }
  return EMPTY_PROGRESS;
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress);
  const [announcement, setAnnouncement] = useState("");
  const timerRef = useRef(undefined);
  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Storage can be unavailable (private browsing, quota); carry on without it.
    }
  }, [progress]);
  const announce = (message) => {
    setAnnouncement(message);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAnnouncement(""), 5200);
  };
  const visit = useCallback((id) => {
    setProgress((prev) =>
      prev.visited.includes(id)
        ? prev
        : {
            ...prev,
            visited: [...prev.visited, id],
          },
    );
  }, []);
  const complete = useCallback((id) => {
    setProgress((prev) => {
      if (prev.done.includes(id)) return prev;
      const done = [...prev.done, id];
      const element = id.split(".")[0];
      const fragment = FRAGMENTS[element]?.find((item) => item.id === id);
      const allFound = FRAGMENTS[element]?.every((item) => done.includes(item.id));
      announce(
        allFound
          ? `Badge earned: ${BADGES[element]}. Every ${element[0].toUpperCase() + element.slice(1)} fragment recovered.`
          : `Knowledge fragment recovered: ${fragment?.name ?? id}.`,
      );
      return {
        ...prev,
        done,
      };
    });
  }, []);
  const value = useMemo(
    () => ({
      state: progress,
      visit,
      complete,
      isDone: (id) => progress.done.includes(id),
      ratio: (element) => {
        const fragments = FRAGMENTS[element];
        return fragments.length
          ? fragments.filter((item) => progress.done.includes(item.id)).length / fragments.length
          : 0;
      },
      reset: () => {
        setProgress(EMPTY_PROGRESS);
        announce("Progress cleared.");
      },
      announcement,
    }),
    [progress, visit, complete, announcement],
  );
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}
