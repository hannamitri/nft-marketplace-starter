import { useEffect, useState } from "react";

const getSlidesToShow = () => {
  if (window.innerWidth <= 576) return 1;
  if (window.innerWidth <= 992) return 2;
  return 4;
};

const useCarouselSlides = () => {
  const [slidesToShow, setSlidesToShow] = useState(getSlidesToShow);

  useEffect(() => {
    const updateSlides = () => setSlidesToShow(getSlidesToShow());
    window.addEventListener("resize", updateSlides);
    updateSlides();
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  return slidesToShow;
};

export default useCarouselSlides;
