/**
 * Identifies the kind of activity represented by a time slot.
 */
export enum TimeSlotType {
  FOCUS = 'FOCUS',
  BREAK = 'BREAK'
};

/**
 * Represents a scheduled period in a Pomodoro session.
 */
export interface TimeSlot {
  /** The category of activity for this time slot. */
  type: TimeSlotType;
  /** The length of the time slot, in minutes. */
  duration: number;
};