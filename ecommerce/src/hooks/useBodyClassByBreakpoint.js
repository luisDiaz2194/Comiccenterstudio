import { useEffect } from "react";

const RESOLUTIONS = [
  { name: "res320", max: 320 },
  { name: "res480", max: 480 },
  { name: "res720", max: 720 },
  { name: "res940", max: 940 },
  { name: "res1770", max: 1770 },
  { name: "res1810", max: Infinity }
];

const useBodyResolutionClass = () => {
  useEffect(() => {
    const updateBodyClass = () => {
      const width = window.innerWidth;

      // limpia clases previas
      document.body.classList.remove(
        "res320",
        "res480",
        "res720",
        "res940",
        "res1770",
        "res1810"
      );

      const current = RESOLUTIONS.find(r => width <= r.max);
      if (current) {
        document.body.classList.add(current.name);
      }
    };

    updateBodyClass(); // inicial
    window.addEventListener("resize", updateBodyClass);

    return () => {
      window.removeEventListener("resize", updateBodyClass);
      document.body.classList.remove(
        "res320",
        "res480",
        "res720",
        "res940",
        "res1770",
        "res1810"
      );
    };
  }, []);
};

export default useBodyResolutionClass;
