import { services } from '../../config/booking-options.ts';

/**
 * Identity of a service defined by the local studio configuration.
 */
export type ServiceId = (typeof services)[number]['id'];
