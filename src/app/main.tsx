import { useState, useEffect } from 'react';
import useSound from 'use-sound';

import { CounterCircle } from '../components/counter-circle/counter-circle';
import { TimerButtons } from '../components/timer-buttons/timer-buttons';
import { CounterCircleMode } from '../utils/enums';
import { getMinutesUntilTime } from '../utils/time';
import { buildPomodoroSchedule } from '../utils/functions';
import { CountdownStatus, TimeSlot, TimeSlotType } from '../types';
import EndFocusSound from '../assets/finish-focus.mp3';
import EndBreakSound from '../assets/finish-break.mp3';
import './main.scss';

export const Main = () => {
  const [minutes, setMinutes] = useState(0);
  const [time, setTime] = useState(() => {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  });
  const [mode, setMode] = useState(CounterCircleMode.Minutes);

  const [countdownStatus, setCountdownStatus] = useState<CountdownStatus>({ isActive: false });
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  const [paused, setPaused] = useState(false);

  const [endFocusSound] = useSound(EndFocusSound);
  const [endBreakSound] = useSound(EndBreakSound);

  const handleStart = () => {
    const totalMinutes = mode === CounterCircleMode.Minutes ? minutes : getMinutesUntilTime(time);
    if (totalMinutes <= 0) {
      console.error('Invalid total minutes');
      return;
    }
    const timeSlots = buildPomodoroSchedule(totalMinutes);
    setTimeSlots(timeSlots);
    setCountdownStatus({ isActive: true, currentTimeSlot: timeSlots[0] });
  };
  const handleReset = () => {
    setCountdownStatus({ isActive: false, currentTimeSlot: undefined });
    setPaused(false);
  };

  useEffect(() => {
    if (timeSlots.length > 0)
      setCountdownStatus({ isActive: true, currentTimeSlot: timeSlots[0] });
    else setCountdownStatus({ isActive: false, currentTimeSlot: undefined });
  }, [timeSlots])

  const handleTimeslotComplete = () => {
    switch (countdownStatus.currentTimeSlot?.type) {
      case TimeSlotType.FOCUS:
        endFocusSound();
        break;
      case TimeSlotType.BREAK:
        endBreakSound();
        break;
    }
    const updatedTimeSlots = timeSlots && timeSlots.length > 0 ? timeSlots.slice(1) : [];
    setTimeSlots(updatedTimeSlots);
  };

  return (
    <div className="main-container">
      <CounterCircle
        mode={mode}
        minutes={minutes}
        time={time}
        countdownStatus={countdownStatus}
        paused={paused}
        setMode={setMode}
        setMinutes={setMinutes}
        setTime={setTime}
        onTimeslotComplete={handleTimeslotComplete}
      />
      <TimerButtons
        started={countdownStatus.isActive}
        paused={paused}
        onStart={handleStart}
        onPause={() => setPaused(prev => !prev)}
        onReset={handleReset}
      />
    </div>
  );
};