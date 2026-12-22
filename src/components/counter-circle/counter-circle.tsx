import React, { useState } from 'react';

import { MinuteCounter } from '../minute-counter/minute-counter';
import { TimeInput } from '../time-input/time-input';
import { Switcher } from '../switcher/switcher';
import { Countdown } from '../countdown/countdown';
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
  return (
    <>
      <div className="counter-circle">
        {countdownStatus.isActive ? (
          <Countdown timeSlot={countdownStatus.currentTimeSlot!} paused={paused} onComplete={onTimeslotComplete} />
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
        {/* TODO: to move in a separate component*/}
        <svg className="countdown-circle">
          <circle
            r="10.5rem" cx="50%" cy="50%"
            stroke="#8ffe09"
            fill="none"
            pathLength="360"
            strokeWidth="1rem"
            strokeDasharray="45 360"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  );
};