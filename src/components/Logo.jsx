import logo from "../assets/logo-wide.png";

// Intrinsic size of the image file, used to keep its proportions.
const RATIO = 689 / 160;

/** The primary site logo: the emblem and the "All About UX" name in one image. */
export function Logo({ height }) {
  return (
    <img
      className="logo"
      src={logo}
      width={Math.round(height * RATIO)}
      height={height}
      alt="All About UX"
    />
  );
}
