"use client";
import React, { useState, useEffect } from "react";
import Countdown from "react-countdown";

function CountDown() {
  // Only render countdown on client to avoid hydration issues
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const endingDate = new Date("2025-09-05T00:00:00");

  // Custom renderer for reliability
  const pad = (num: number) => String(num).padStart(2, "0");
  const renderer = ({ days, hours, minutes, seconds, completed }: any) => {
    if (completed) {
      return (
        <span className="font-bold text-amber-200 text-4xl md:text-5xl">
          Offer ended!
        </span>
      );
    } else {
      return (
        <span className="font-bold text-amber-200 text-4xl md:text-5xl">
          {pad(days)}:{pad(hours)}:{pad(minutes)}:{pad(seconds)}
        </span>
      );
    }
  };

  if (!mounted) return null;

  return <Countdown date={endingDate} renderer={renderer} />;
}

export default CountDown;
