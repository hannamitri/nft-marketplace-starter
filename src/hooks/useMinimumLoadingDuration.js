import { useEffect, useState } from "react";

const useMinimumLoadingDuration = (isReady, minimumDuration = 1000) => {
  const [minimumElapsed, setMinimumElapsed] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setMinimumElapsed(true);
    }, minimumDuration);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [minimumDuration]);

  return !isReady || !minimumElapsed;
};

export default useMinimumLoadingDuration;
