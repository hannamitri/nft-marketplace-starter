import { useEffect } from "react";
import AOS from "aos";

export const revealProps = (animation, delay = 0) => ({
  "data-aos": animation,
  ...(delay
    ? {
        style: { animationDelay: `${delay}ms` },
      }
    : {}),
});

export const refreshScrollAnimations = () => {
  AOS.refreshHard();
};

export const useScrollAnimations = (routeKey) => {
  useEffect(() => {
    AOS.init({
      offset: 0,
      once: true,
      useClassNames: true,
      animatedClassName: "animated",
      disable: () =>
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  useEffect(() => {
    refreshScrollAnimations();
  }, [routeKey]);
};
