import {useEffect, useState } from "react";

function getTimeLeft(expiryDate){
  const difference = Number(expiryDate) - Date.now();

  if (Number.isNaN(difference)) return null;
  if (difference <= 0) return { expired:true };

  const totalSeconds = Math.floor(difference / 1000);

  return{
    expired: false,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds:totalSeconds % 60,
  };
}

function Countdown({ expiryDate }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(expiryDate));
  
  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft(expiryDate));
    update();
    
    const timerId = setInterval(update, 1000);
    return () => clearInterval(timerId);
  }, [expiryDate]);

  if (!timeLeft) return <span>No expiry date</span>
  if (!timeLeft || timeLeft.expired) return null;

  return (
    <div className="de_countdown">
      <span>
      {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
    </span>
    </div>
  );
}
 
export default Countdown;