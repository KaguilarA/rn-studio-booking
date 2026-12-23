import { Text, View } from 'react-native';
import { formatTime } from '../../services/booking/booking.service.ts';
import { professionals, services } from '../../config/booking-options.ts';
import { Button } from '../ui/Button.tsx';
import { Header } from '../ui/Header.tsx';
import { Notice } from '../ui/Notice.tsx';
import { styles } from '../../styles/common.styles.ts';
import { colors } from '../../config/theme.ts';
import type { BookingPartProps } from '../../contracts/booking/booking-part-props.ts';

/**
 * Render the booking header and controls using the owning feature contract.
 */
export default function BookingHeader({ vm }: BookingPartProps) {
  const {
    store,
    day,
    service,
    professional,
    notice,
    days,
    slots,
    ready,
    chooseService,
    chooseProfessional,
    chooseDay,
    chooseSlot,
  } = vm;
  return (
    <View style={{ gap: 18, marginBottom: 18 }}>
      <Header
        brand="STUDIO / SLOW BEAUTY"
        title={'Un momento\nsolo para ti.'}
        subtitle="Elige tu servicio y encuentra un espacio en nuestra agenda."
      />
      <View style={[styles.card, { backgroundColor: colors.accent }]}>
        <Text style={[styles.heading, { color: '#fff' }]}>Tu próxima pausa, reservada.</Text>
        <Text style={{ color: '#ffe8dd', lineHeight: 23 }}>
          Lunes a domingo · 09:00–18:00{'\n'}Horario local del dispositivo · Precios en USD
        </Text>
      </View>
      <Text style={styles.heading}>01 / El servicio</Text>
      {services.map((s) => (
        <Button key={s.id} selected={service === s.id} onPress={() => chooseService(s.id)}>
          {s.name} · {s.minutes} min · ${s.price}
        </Button>
      ))}
      <Text style={styles.heading}>02 / Con quién</Text>
      <View style={styles.row}>
        {professionals.map((p) => (
          <Button
            key={p.id}
            selected={professional === p.id}
            onPress={() => chooseProfessional(p.id)}
          >
            {p.name}
          </Button>
        ))}
      </View>
      <Text style={styles.heading}>03 / Tu día</Text>
      <View style={styles.row}>
        {days.map((d) => (
          <Button key={d.key} selected={d.key === day} onPress={() => chooseDay(d.key)}>
            {d.label}
          </Button>
        ))}
      </View>
      <Text style={styles.heading}>04 / Un espacio disponible</Text>
      <Text style={styles.muted}>
        Los horarios ocupados o que ya pasaron aparecen deshabilitados.
      </Text>
      {store.status === 'loading' && <Text style={styles.muted}>Recuperando reservas…</Text>}
      <Notice message={store.error} />
      {store.status === 'error' && <Button onPress={store.reset}>Restablecer agenda local</Button>}
      <View style={styles.row}>
        {slots.map((slot) => (
          <Button
            key={slot.startAt}
            disabled={!slot.available || !ready}
            label={`${formatTime(slot.startAt)}${slot.reason === 'occupied' ? ', ocupado' : slot.reason === 'past' ? ', pasado' : ', disponible'}`}
            onPress={() => chooseSlot(slot.startAt)}
          >
            {formatTime(slot.startAt)}
          </Button>
        ))}
      </View>
      {!slots.some((s) => s.available) && (
        <Text style={styles.muted}>
          No hay espacios para este servicio. Prueba otro día o profesional.
        </Text>
      )}
      {!!notice && (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          {notice}
        </Text>
      )}
      <Text style={styles.muted}>
        Agenda de demostración. Las reservas se guardan únicamente en este dispositivo; no se envían
        a un negocio real.
      </Text>
    </View>
  );
}
