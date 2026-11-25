import { TimeSlot, TimeSlotType } from '../types';
import { MAX_SHORT_SESSION, SHORT_PAUSE, LONG_PAUSE } from '../constants';

/**
 * Builds a Pomodoro schedule for a given total duration.
 *
 * Short durations are represented by a single focus session. Longer durations
 * are divided into focus sessions and alternating short and long breaks.
 *
 * @param duration - The total scheduled duration, in minutes.
 * @returns An array of focus and break time slots.
 * @throws {Error} If `duration` is less than or equal to zero.
 */
export const buildPomodoroSchedule = (duration: number): TimeSlot[] => {
  // If duration is less than or equal to 0, throw exception
  if (duration <= 0) throw new Error('Duration must be greater than 0');

  // Short session: no pauses needed
  if (duration <= MAX_SHORT_SESSION - SHORT_PAUSE) {
    return [
      {
        type: TimeSlotType.FOCUS,
        duration
      }
    ];
  }
  
  // Medium and long sessions: calculate number of focus sessions and breaks
  const focusSessionsNo = Math.ceil(duration / MAX_SHORT_SESSION);
  const breaksNo = focusSessionsNo - 1;
  const longBreaksNo = Math.floor(breaksNo / 4);
  const focusDuration = duration - LONG_PAUSE * longBreaksNo - SHORT_PAUSE * (breaksNo - longBreaksNo);

  // Create array of focus sessions and breaks
  const sessionArray: TimeSlot[] = [];
  Array.from({ length: focusSessionsNo }, (_, i) => {
    sessionArray.push({
      type: TimeSlotType.FOCUS,
      duration: Math.floor(focusDuration / focusSessionsNo)
    });
    if (i < breaksNo) {
      sessionArray.push({
        type: TimeSlotType.BREAK,
        duration: (i + 1) % 4 === 0 ? LONG_PAUSE : SHORT_PAUSE
      });
    }
  });

  return sessionArray;
};