import { Text, View } from 'react-native';
import { endTime, formatTime, serviceFor } from '../../services/booking/booking.service.ts';
import { professionals } from '../../config/booking-options.ts';
import { Button } from '../ui/Button.tsx';
import { styles } from '../../styles/common.styles.ts';
import type { BookingRowProps } from '../../contracts/booking/booking-row-props.ts';

/**
 * Render the booking record row using the owning feature contract.
 */
export default function BookingRow({ vm, item }: BookingRowProps) {
  const { now, setCancel, ready } = vm;
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>{serviceFor(item.serviceId).name}</Text>
      <Text style={styles.body}>
        {new Date(item.startAt).toLocaleDateString('es')} · {formatTime(item.startAt)}–
        {formatTime(new Date(endTime(item)).toISOString())}
      </Text>
      <Text style={styles.muted}>
        {item.customer} · {professionals.find((p) => p.id === item.professionalId)?.name}
      </Text>
      {Date.parse(item.startAt) > now.getTime() && (
        <Button disabled={!ready} onPress={() => setCancel(item)}>
          Cancelar reserva
        </Button>
      )}
    </View>
  );
}
