import { TimeSlotType } from '../../types';
import './countdown-circle.scss';

interface CountdownCircleProps {
  type: TimeSlotType,
  duration: number,
  elapsed: number,
}

export const CountdownCircle = ({ type, duration, elapsed }: CountdownCircleProps) => {
  return (
    <svg className={`countdown-circle${type === TimeSlotType.BREAK ? " break" : ""}`}>
      {/* MAYBE: Make value transition graphically smooth */}
      <circle
        r="10.5rem" cx="50%" cy="50%"
        stroke={type === TimeSlotType.FOCUS ? "#8ffe09" : "#00f0ff"}
        fill="none"
        pathLength={duration * 60}
        strokeWidth="1rem"
        strokeDasharray={`${elapsed} ${duration * 60}`}
        strokeLinecap="round"
      />
    </svg>
  );
};