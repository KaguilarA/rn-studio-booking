import { professionals } from '../../config/booking-options.ts';

/**
 * Identity of an independent professional resource.
 */
export type ProfessionalId = (typeof professionals)[number]['id'];
