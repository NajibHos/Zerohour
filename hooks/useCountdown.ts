'use client';

import { useState, useEffect } from "react";

interface TimeLeft {
  days: number,
  hours: number,
  minutes: number,
  seconds: number,
  isExpired: boolean
}

export const useCountdown = (targetDate: Date): TimeLeft => {
  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const target = new Date(targetDate).getTime();
    const difference = target - now;

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isExpired: true
      }
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isExpired: false
    }

  }

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    // update immediately on mount
    setTimeLeft(calculateTimeLeft());

    // update every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return clearInterval(timer);
  }, [targetDate])


  return timeLeft;

}