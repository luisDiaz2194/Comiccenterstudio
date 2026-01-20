import { useEffect } from "react";

const useBodyClassByBreakpoint = (breakpoint = 1024) => {
  useEffect(() => {
    const media = window.matchMedia(`(min-width: ${breakpoint}px)`);

    const updateBodyClass = (isDesktop) => {
      document.body.classList.toggle("is-desktop", isDesktop);
      document.body.classList.toggle("is-mobile", !isDesktop);
    };

    // inicial
    updateBodyClass(media.matches);

    const handler = (e) => updateBodyClass(e.matches);
    media.addEventListener("change", handler);

    return () => {
      media.removeEventListener("change", handler);
      document.body.classList.remove("is-desktop", "is-mobile");
    };
  }, [breakpoint]);
};

export default useBodyClassByBreakpoint;
