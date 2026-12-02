import { useEffect, useState } from "react";

function CountdownTimer({ expiryDate }) {
  const [secondsLeft, setSecondsLeft] = useState(() =>
    Math.max(0, Math.floor((expiryDate - Date.now()) / 1000))
  );

  useEffect(() => {
    const updateCountdown = () => {
      const remaining = Math.max(
        0,
        Math.floor((expiryDate - Date.now()) / 1000)
      );

      setSecondsLeft(remaining);
    };

    // Update immediately, then once per second.
    updateCountdown();
    const intervalId = setInterval(updateCountdown, 1000);

    // Clean up when the item changes or the component is removed.
    return () => clearInterval(intervalId);
  }, [expiryDate]);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

if (secondsLeft === 0) {
  return null;
}

return (
  <div className="de_countdown">
    {`${hours}h ${minutes}m ${seconds}s`}
  </div>
);
}

export default CountdownTimer;