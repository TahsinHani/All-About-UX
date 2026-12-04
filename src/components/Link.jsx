import { routeHref } from "../app/router/routes";
import { useRouter } from "../app/router/useRouter";

export function Link({ to, onClick, ...rest }) {
  const { go } = useRouter();
  return (
    <a
      href={routeHref(to)}
      onClick={(event) => {
        onClick?.(event);
        if (
          !event.defaultPrevented &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          event.button === 0
        ) {
          event.preventDefault();
          go(to);
        }
      }}
      {...rest}
    />
  );
}
