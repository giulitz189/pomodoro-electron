/**
 * Calculates the number of minutes from the current local time until a target
 * time, expressed in 24-hour `HH:mm` format.
 *
 * If the target time is earlier than or equal to the current time, it is
 * interpreted as occurring the next day.
 *
 * @param end - The target time in 24-hour `HH:mm` format.
 * @returns The number of minutes until the target time.
 */
export const getMinutesUntilTime = (end: string): number => {
  // Get current hours and minutes
  const now = new Date();
  const currentHours = now.getHours();
  const currentMinutes = now.getMinutes();

  // Parse end time string into hours and minutes
  const [endHours, endMinutes] = end.split(':').map(Number);
  
  // If end time is earlier than current time, assume it's for the next day
  let totalMinutes = 0;
  if (endHours < currentHours || (endHours === currentHours && endMinutes < currentMinutes)) {
    const totalHours = 24 - currentHours + endHours;
    totalMinutes = totalHours * 60 + (endMinutes - currentMinutes);
  } else {
    const totalHours = endHours - currentHours;
    totalMinutes = totalHours * 60 + (endMinutes - currentMinutes);
  }

  return totalMinutes;
};