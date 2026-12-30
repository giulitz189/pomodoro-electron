import { useState, useEffect, useCallback } from "react";

import { TimeSlot } from "../../types";
import './countdown.scss';

interface CountdownProps {
  timeSlot?: TimeSlot;
  timeRemaining: number;
  paused?: boolean;
  setTimeRemaining: (time: number) => void;
  onComplete?: () => void;
}

export const Countdown = ({ timeSlot, timeRemaining, paused, setTimeRemaining, onComplete }: CountdownProps) => {
  const getTimeRemaining = () => {
    if (timeRemaining < 0) return "00:00";
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (timeSlot) {
      setTimeRemaining(timeSlot.duration * 60);
    }
  }, [timeSlot]);

  useEffect(() => {
    if (!timeSlot) return;

    const timeout = setTimeout(() => {
      if (paused) return;
      if (timeRemaining < 0) {
        clearTimeout(timeout);
        if (onComplete) onComplete();
        setTimeRemaining(0);
      } else setTimeRemaining(timeRemaining - 1);
    }, 1000);
    
    return () => clearTimeout(timeout);
  }, [timeSlot, timeRemaining, paused, setTimeRemaining, onComplete]);

  return (
    <div className="countdown-container">
      {getTimeRemaining()}
    </div>
  );
};