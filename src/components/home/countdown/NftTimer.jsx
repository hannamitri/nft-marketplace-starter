import React, { useEffect, useState } from 'react';

function NftTimer({endTime} = {}) {
const [timeLeft, setTimeLeft] = useState(null)
useEffect(() => {
   if (!endTime) {
     setTimeLeft(null);
    return;
  }
  const targetTime = new Date(endTime).getTime();

   if (Number.isNaN(targetTime)) {
   setTimeLeft(null);
   return;
    }

  function updateTimer() {
    const remaining = Math.max(0, targetTime - Date.now());
    setTimeLeft(remaining);
  }

    updateTimer(); 
    const intervalId = setInterval(updateTimer, 1000);


    return () => clearInterval(intervalId);
  }, [endTime]);

  if (timeLeft === null) return null;


    
  let milliLeft = endTime - Date.now()
  let secondsLeft = milliLeft / 1000
  let minutesLeft = secondsLeft / 60
  let hoursLeft = minutesLeft / 60
  console.log(secondsLeft, milliLeft, minutesLeft, hoursLeft)

  let secondsText = Math.floor(secondsLeft % 60)
  let minutesText = Math.floor(minutesLeft % 60)
  let hoursText = Math.floor(hoursLeft)

  let totalTime = `${hoursText}h ${minutesText}m ${secondsText}s`

  return <div className="de_countdown">{totalTime < 0 ? "EXPIRED" : totalTime}</div>
}

export default NftTimer