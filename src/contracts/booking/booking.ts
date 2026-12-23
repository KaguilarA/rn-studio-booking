import type { ServiceId } from './service-id.ts';
import type { ProfessionalId } from './professional-id.ts';

/**
 * Persisted local appointment with resource and service identities.
 */
export type Booking = {
  /**
   * Stable identity of this local record.
   */
  id: string;
  /**
   * Name displayed on the local appointment.
   */
  customer: string;
  /**
   * Identity of the selected configured service.
   */
  serviceId: ServiceId;
  /**
   * Identity of the independent professional resource.
   */
  professionalId: ProfessionalId;
  /**
   * Canonical ISO UTC instant at which the appointment starts.
   */
  startAt: string;
};
