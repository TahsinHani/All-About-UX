// Pops up a card for five seconds whenever the visitor earns an achievement.
import { useEffect, useState } from "react";
import { Icon } from "../components/icons";
import { onAchievement } from "../state/museumStore";

let nextKey = 0;

export function AchievementToasts() {
  const [toasts, setToasts] = useState([]);
  useEffect(() => {
    const timers = new Set();
    const unsubscribe = onAchievement((item) => {
      const key = ++nextKey;
      setToasts((list) => [...list, { ...item, key }]);
      const timer = setTimeout(() => {
        timers.delete(timer);
        setToasts((list) => list.filter((toast) => toast.key !== key));
      }, 5000);
      timers.add(timer);
    });
    return () => {
      unsubscribe();
      timers.forEach(clearTimeout);
    };
  }, []);
  return (
    <div aria-live="polite" className="lm-toasts">
      {toasts.map((toast) => (
        <div key={toast.key} className="lm-anim-drop lm-toast">
          <Icon name="award" size={22} className="flex-none" />
          <div>
            <div className="lm-placard">Achievement</div>
            <strong className="font-display text-lg">{toast.title}</strong>
            <div className="text-[14px]">{toast.detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
