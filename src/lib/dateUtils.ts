import { format, addDays, formatDistanceToNow } from 'date-fns';

/**
 * Formats a date into a standard order date format.
 * @param date - The date to format.
 * @returns Formatted date string (e.g., "April 18, 2026")
 */
export const formatOrderDate = (date: Date | string | number) => {
  return format(new Date(date), 'MMMM d, yyyy');
};

/**
 * Calculates and formats an estimated delivery date.
 * @param date - The starting date (usually order date).
 * @param days - Number of days to add for delivery.
 * @returns Formatted date string.
 */
export const getDeliveryEstimate = (date: Date | string | number, days: number = 5) => {
  const estimate = addDays(new Date(date), days);
  return format(estimate, 'eeee, MMMM d');
};

/**
 * Returns a human-readable "time ago" string for reviews or activities.
 * @param date - The date to compare against now.
 * @returns Time ago string (e.g., "2 days ago")
 */
export const getTimeAgo = (date: Date | string | number) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};
