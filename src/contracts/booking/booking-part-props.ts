import type { useBookingScreen } from '../../hooks/booking/use-booking-screen.ts';

/**
 * Presentation-only access to the owning booking hook contract.
 */
export interface BookingPartProps {
  /**
   * State and actions; this type-only dependency adds no runtime screen import.
   */
  vm: ReturnType<typeof useBookingScreen>;
}
