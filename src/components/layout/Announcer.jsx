import { useProgress } from "../../app/progress/useProgress";
import { ElementGlyph } from "../ElementGlyph";

export function Announcer() {
  const { announcement } = useProgress();
  return (
    <>
      <div className="vh" aria-live="polite" role="status">
        {announcement}
      </div>
      <div className={`toast ${announcement ? "show" : ""}`} aria-hidden="true">
        <ElementGlyph id="earth" size={20} /> {announcement}
      </div>
    </>
  );
}
