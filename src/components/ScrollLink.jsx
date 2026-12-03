export function ScrollLink({ target, onClick, ...rest }) {
  return (
    <a
      href={`#${target}`}
      onClick={(event) => {
        onClick?.(event);
        event.preventDefault();
        const targetEl = document.getElementById(target);
        if (!targetEl) return;
        const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
        targetEl.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
        if (!targetEl.hasAttribute("tabindex")) {
          targetEl.setAttribute("tabindex", "-1");
        }
        targetEl.focus({
          preventScroll: true,
        });
      }}
      {...rest}
    />
  );
}
