import { TimeSlotType } from '../../types';
import './countdown-circle.scss';

interface CountdownCircleProps {
  type: TimeSlotType,
  duration: number,
  elapsed: number,
}

export const CountdownCircle = ({ type, duration, elapsed }: CountdownCircleProps) => {
  const total = duration * 60;
  const remaining = total - (elapsed <= 0 ? 0 : elapsed);

  return (
    <svg
      className={
        `countdown-circle${type === TimeSlotType.BREAK ? " break" : ""}${remaining === total ? " full" : ""}`
      }
    >
      <circle
        r="10.5rem" cx="50%" cy="50%"
        stroke={type === TimeSlotType.FOCUS ? "#8ffe09" : "#00f0ff"}
        fill="none"
        pathLength={total}
        strokeWidth="1rem"
        strokeDasharray={total}
        strokeDashoffset={remaining}
        strokeLinecap="round"
      />
    </svg>
  );
};