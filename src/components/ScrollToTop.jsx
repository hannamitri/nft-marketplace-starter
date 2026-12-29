import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const previousPathname = useRef(pathname);

  useLayoutEffect(() => {
    if (previousPathname.current !== pathname) {
      if (pathname === "/author" || pathname.startsWith("/author/")) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      } else {
        window.scrollTo(0, 0);
      }
      previousPathname.current = pathname;
    }
  }, [pathname]);

  return null;
};

export default ScrollToTop;
