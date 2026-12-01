import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function RouteFocusManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}
