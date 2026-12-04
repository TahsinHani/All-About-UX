import { fastTap } from "./fastTap";

/** A button that acts on pointer-down (see fastTap), for timed experiments. */
export function TapButton({ onTap, children, ...rest }) {
  return (
    <button type="button" {...rest} {...fastTap(onTap)}>
      {children}
    </button>
  );
}
