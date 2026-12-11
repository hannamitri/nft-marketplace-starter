import React from "react"
import { useEffect, useState } from "react";




let secondsLeft
let minutesLeft
let hoursLeft

const Countdown = ({time}) => {
  const [now, setNow] = useState(() => Date.now);

useEffect(() => {
  const interval = setInterval(() => setNow(Date.now()), 1000)
  return () => clearInterval(interval)
})
  const totalSeconds = Math.floor((0, time - Date.now()) / 1000)
  const hoursLeft = Math.floor(totalSeconds / 3600)
  const minutesLeft = Math.floor(totalSeconds / 60) % 60
  const secondsLeft = totalSeconds % 60

  return (
    <div className="de_countdown">
      {}
      {hoursLeft.toString().padStart(2, "0")}H
      {" " + minutesLeft.toString().padStart(2, "0")}M
      {" " + secondsLeft.toString().padStart(2, "0")}S
    </div>
  );
};
export default Countdown;