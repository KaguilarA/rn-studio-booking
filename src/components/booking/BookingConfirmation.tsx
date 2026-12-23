import { Text } from 'react-native';
import { formatTime, serviceFor } from '../../services/booking/booking.service.ts';
import { professionals } from '../../config/booking-options.ts';
import { Button } from '../ui/Button.tsx';
import { Field } from '../ui/Field.tsx';
import { Notice } from '../ui/Notice.tsx';
import { Sheet } from '../ui/Sheet.tsx';
import { styles } from '../../styles/common.styles.ts';
import type { BookingPartProps } from '../../contracts/booking/booking-part-props.ts';

/**
 * Render the booking dialog using the owning feature contract.
 */
export default function BookingConfirmation({ vm }: BookingPartProps) {
  const {
    day,
    service,
    professional,
    selectedSlot,
    setSelectedSlot,
    name,
    setName,
    error,
    ready,
    reserve,
  } = vm;
  return (
    <Sheet
      visible={selectedSlot !== null}
      close={() => setSelectedSlot(null)}
      title="Confirma tu visita"
    >
      <Text style={styles.heading}>{serviceFor(service).name}</Text>
      <Text style={styles.body}>
        {day} · {selectedSlot ? formatTime(selectedSlot) : ''} · {serviceFor(service).minutes} min
      </Text>
      <Text style={styles.muted}>
        {professionals.find((p) => p.id === professional)?.name} · ${serviceFor(service).price} USD
      </Text>
      <Field
        label="Tu nombre"
        placeholder="¿Cómo te llamas?"
        value={name}
        onChangeText={setName}
        maxLength={60}
        autoCapitalize="words"
      />
      <Notice message={error} />
      <Button selected disabled={!ready} onPress={reserve}>
        Confirmar reserva local
      </Button>
    </Sheet>
  );
}
