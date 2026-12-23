import { services, professionals } from '../../config/booking-options.ts';
import type { ServiceId } from '../../contracts/booking/service-id.ts';
import type { ProfessionalId } from '../../contracts/booking/professional-id.ts';
import type { Booking } from '../../contracts/booking/booking.ts';
import type { Slot } from '../../contracts/booking/slot.ts';

/**
 * Format the local calendar date without converting it to UTC.
 */
export function localDateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

/**
 * Build the selectable local calendar window across month and year boundaries.
 */
export function nextDays(now: Date, count = 7) {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + index, 12);
    return {
      key: localDateKey(date),
      label: date.toLocaleDateString('es', {
        weekday: 'short',
        day: 'numeric',
      }),
    };
  });
}

/**
 * Resolve a configured service by its validated local identifier.
 */
export function serviceFor(id: ServiceId) {
  return services.find((s) => s.id === id)!;
}

/**
 * Calculate the booking end instant from its configured service duration.
 */
export function endTime(booking: Booking) {
  return new Date(booking.startAt).getTime() + serviceFor(booking.serviceId).minutes * 60000;
}

/**
 * Validate a stored booking and require a canonical ISO UTC start instant.
 */
export function isBooking(value: unknown): value is Booking {
  if (typeof value !== 'object' || value === null) return false;
  const b = value as Booking;
  return (
    typeof b.id === 'string' &&
    b.id.length > 0 &&
    typeof b.customer === 'string' &&
    b.customer.trim().length >= 2 &&
    b.customer.length <= 60 &&
    services.some((s) => s.id === b.serviceId) &&
    professionals.some((p) => p.id === b.professionalId) &&
    typeof b.startAt === 'string' &&
    /^\d{4}-\d{2}-\d{2}T/.test(b.startAt) &&
    Number.isFinite(Date.parse(b.startAt)) &&
    new Date(b.startAt).toISOString() === b.startAt
  );
}

/**
 * Validate the booking collection and reject duplicate booking identifiers.
 */
export function isBookings(value: unknown): value is Booking[] {
  return (
    Array.isArray(value) &&
    value.every(isBooking) &&
    new Set(value.map((b) => b.id)).size === value.length
  );
}

/**
 * Half-open intervals allow back-to-back appointments; resources are independent.
 */
export function overlaps(candidate: Booking, existing: Booking) {
  return (
    candidate.professionalId === existing.professionalId &&
    Date.parse(candidate.startAt) < endTime(existing) &&
    endTime(candidate) > Date.parse(existing.startAt)
  );
}

/**
 * Generate half-hour options that fit the workday and mark past or overlapping starts.
 */
export function buildSlots(
  day: string,
  serviceId: ServiceId,
  professionalId: ProfessionalId,
  bookings: Booking[],
  now: Date,
): Slot[] {
  const opening = new Date(`${day}T09:00:00`);
  const closing = new Date(`${day}T18:00:00`).getTime();
  if (!Number.isFinite(opening.getTime()) || localDateKey(opening) !== day) return [];
  const slots: Slot[] = [];
  for (
    let start = opening.getTime();
    start + serviceFor(serviceId).minutes * 60000 <= closing;
    start += 30 * 60000
  ) {
    const candidate: Booking = {
      id: 'candidate',
      customer: 'Demo',
      serviceId,
      professionalId,
      startAt: new Date(start).toISOString(),
    };
    const reason =
      start <= now.getTime()
        ? 'past'
        : bookings.some((b) => overlaps(candidate, b))
          ? 'occupied'
          : null;
    slots.push({
      startAt: candidate.startAt,
      available: reason === null,
      reason,
    });
  }
  return slots;
}

/**
 * Revalidates on confirmation; never trusts a slot selected earlier by the UI.
 */
export function addBooking(bookings: Booking[], candidate: Booking, now: Date): Booking[] {
  if (!isBooking(candidate)) throw new Error('Completa tu nombre (entre 2 y 60 caracteres).');
  if (bookings.some((b) => b.id === candidate.id)) throw new Error('Esta reserva ya existe.');
  const start = new Date(candidate.startAt);
  const slot = buildSlots(
    localDateKey(start),
    candidate.serviceId,
    candidate.professionalId,
    bookings,
    now,
  ).find((s) => s.startAt === candidate.startAt);
  if (!slot || !slot.available) throw new Error('Ese horario ya no está disponible. Elige otro.');
  return [...bookings, candidate].sort((a, b) => Date.parse(a.startAt) - Date.parse(b.startAt));
}

/**
 * Format an ISO instant for local-clock display using a 24-hour clock.
 */
export function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('es', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}
