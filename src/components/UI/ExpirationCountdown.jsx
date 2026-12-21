import React, { useEffect, useState } from "react";

const Countdown = ({ expiryDate }) => {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const intervalId = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(intervalId);
  }, []);

  const expiryTime = new Date(expiryDate).getTime();
  if (Number.isNaN(expiryTime)) {
    return <div className="de_countdown">—</div>;
  }

  const secondsRemaining = Math.max(0, Math.floor((expiryTime - now) / 1000));
  if (secondsRemaining === 0) return null;

  const days = Math.floor(secondsRemaining / 86400);
  const hours = Math.floor((secondsRemaining % 86400) / 3600);
  const minutes = Math.floor((secondsRemaining % 3600) / 60);
  const seconds = secondsRemaining % 60;

  return (
    <div className="de_countdown">
      {`${days ? `${days}d ` : ""}${hours}h ${minutes}m ${seconds}s`}
    </div>
  );
};

export default Countdown;
