import { useMemo, useState } from 'react';
import {
  addBooking,
  buildSlots,
  endTime,
  formatTime,
  isBookings,
  localDateKey,
  nextDays,
} from '../../services/booking/booking.service.ts';
import type { Booking } from '../../contracts/booking/booking.ts';
import type { ProfessionalId } from '../../contracts/booking/professional-id.ts';
import type { ServiceId } from '../../contracts/booking/service-id.ts';
import { useNow } from './use-now.ts';
import { usePersistentState } from '../storage/use-persistent-state.ts';

const initialBookings: Booking[] = [];

/**
 * Coordinate booking state, selectors and user actions outside presentation components.
 */
export function useBookingScreen() {
  const store = usePersistentState('studio.bookings.v1', initialBookings, isBookings);
  const now = useNow();
  const [selectedDay, setDay] = useState(localDateKey(now));
  const day = selectedDay < localDateKey(now) ? localDateKey(now) : selectedDay;
  const [service, setService] = useState<ServiceId>('cut');
  const [professional, setProfessional] = useState<ProfessionalId>('alex');
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [cancel, setCancel] = useState<Booking | null>(null);
  const days = nextDays(now);
  const slots = useMemo(
    () => buildSlots(day, service, professional, store.value, now),
    [day, service, professional, store.value, now],
  );
  const ready = store.status === 'ready';
  const sections = [
    {
      title: 'Próximas visitas',
      data: store.value
        .filter((b) => endTime(b) > now.getTime())
        .sort((a, b) => a.startAt.localeCompare(b.startAt)),
    },
    {
      title: 'Historial',
      data: store.value
        .filter((b) => endTime(b) <= now.getTime())
        .sort((a, b) => b.startAt.localeCompare(a.startAt)),
    },
  ];

  function reserve() {
    if (!selectedSlot || !ready) return;
    const candidate: Booking = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      customer: name.trim(),
      serviceId: service,
      professionalId: professional,
      startAt: selectedSlot,
    };
    try {
      const next = addBooking(store.value, candidate, new Date());
      store.update(next);
      setSelectedSlot(null);
      setName('');
      setError('');
      setNotice(`Reserva confirmada para ${formatTime(candidate.startAt)}. Te esperamos.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo reservar.');
    }
  }

  function chooseService(id: ServiceId) {
    setService(id);
    setSelectedSlot(null);
  }
  function chooseProfessional(id: ProfessionalId) {
    setProfessional(id);
    setSelectedSlot(null);
  }
  function chooseDay(date: string) {
    setDay(date);
    setSelectedSlot(null);
  }
  function chooseSlot(iso: string) {
    setSelectedSlot(iso);
    setError('');
  }
  function cancelBooking() {
    if (!cancel) return;
    store.update((current) => current.filter((b) => b.id !== cancel.id));
    setCancel(null);
    setNotice('Reserva cancelada. El horario vuelve a estar disponible.');
  }
  return {
    store,
    now,
    selectedDay,
    setDay,
    day,
    service,
    setService,
    professional,
    setProfessional,
    selectedSlot,
    setSelectedSlot,
    name,
    setName,
    error,
    setError,
    notice,
    setNotice,
    cancel,
    setCancel,
    days,
    slots,
    ready,
    sections,
    reserve,
    chooseService,
    chooseProfessional,
    chooseDay,
    chooseSlot,
    cancelBooking,
  };
}
