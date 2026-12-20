import { useState, useEffect, useCallback } from "react";

import { TimeSlot } from "../../types";
import './countdown.scss';

interface CountdownProps {
  timeSlot?: TimeSlot;
  paused?: boolean;
  onComplete?: () => void;
}

export const Countdown = ({ timeSlot, paused, onComplete }: CountdownProps) => {
  const [timeRemaining, setTimeRemaining] = useState(0);

  const getTimeRemaining = () => {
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

    const interval = setInterval(() => {
        setTimeRemaining((prev) => {
            if (paused) return prev;
            if (prev < 0) {
                clearInterval(interval);
                if (onComplete) onComplete();
                return 0;
            }
            return prev - 1;
        });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [timeSlot, paused, onComplete]);

  return (
    <div className="countdown-container">
      {getTimeRemaining()}
    </div>
  );
};