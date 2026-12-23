import React, { useState } from 'react';

import { MinuteCounter } from '../minute-counter/minute-counter';
import { TimeInput } from '../time-input/time-input';
import { Switcher } from '../switcher/switcher';
import { Countdown } from '../countdown/countdown';
import { CountdownCircle } from '../countdown-circle/countdown-circle';
import { CounterCircleMode } from '../../utils/enums';
import { CountdownStatus } from '../../types';
import './counter-circle.scss';

interface CounterCircleProps {
  mode: CounterCircleMode;
  minutes: number;
  time: string;
  countdownStatus: CountdownStatus;
  paused?: boolean;
  setMode: (mode: CounterCircleMode) => void;
  setMinutes: (minutes: number) => void;
  setTime: (time: string) => void;
  onTimeslotComplete?: () => void;
};

export const CounterCircle = ({
  mode,
  minutes,
  time,
  countdownStatus,
  paused,
  setMode,
  setMinutes,
  setTime,
  onTimeslotComplete
}: CounterCircleProps) => {
  const [timeRemaining, setTimeRemaining] = useState(0);

  return (
    <>
      <div className="counter-circle">
        {countdownStatus.isActive ? (
          <>
            <Countdown
              timeSlot={countdownStatus.currentTimeSlot!}
              timeRemaining={timeRemaining}
              paused={paused}
              onComplete={onTimeslotComplete}
              setTimeRemaining={setTimeRemaining}
            />
            <CountdownCircle
              type={countdownStatus.currentTimeSlot!.type}
              duration={countdownStatus.currentTimeSlot!.duration}
              elapsed={timeRemaining}
            />
          </>
        ) : (
          <>
            <Switcher
              labels={['Minutes', 'Time']}
              value={mode === CounterCircleMode.Time}
              onChange={(v) => setMode(v ? CounterCircleMode.Time : CounterCircleMode.Minutes)}
            />
            {mode === CounterCircleMode.Minutes && (
              <MinuteCounter value={minutes} onChange={setMinutes} />
            )}
            {mode === CounterCircleMode.Time && (
              <TimeInput
                time={time}
                onTimeChange={(time) => setTime(time)}
              />
            )}
          </>
        )}
      </div>
    </>
  );
};