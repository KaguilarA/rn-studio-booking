import type { BookingPartProps } from './booking-part-props.ts';
import type { Booking } from './booking.ts';

/**
 * One list row and its feature actions.
 */
export interface BookingRowProps extends BookingPartProps {
  /**
   * Persisted record rendered by this row.
   */
  item: Booking;
}
