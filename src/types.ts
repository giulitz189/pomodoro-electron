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

/**
 * Represents the current status of the countdown timer.
 */
export interface CountdownStatus {
  /** Indicates whether the countdown timer is currently active. */
  isActive: boolean;
  /** The time slot that is currently being counted down, if any. */
  currentTimeSlot?: TimeSlot;
}