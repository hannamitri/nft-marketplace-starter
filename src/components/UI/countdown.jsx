import React, { useState, useEffect } from "react";

const Countdown = ({ expiryDate }) => {
  const remainingTime = Math.floor(
    (expiryDate - Date.now()) / 1000
  );

  const [time, setTime] = useState(
    Math.max(0, remainingTime)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(
        Math.max(0, Math.floor((expiryDate - Date.now()) / 1000))
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [expiryDate]);

  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;

  return (
    <div className="de_countdown">
      {time > 0
        ? `${hours}h ${minutes}m ${seconds}s`
        : "Expired"}
    </div>
  );
};

export default Countdown;