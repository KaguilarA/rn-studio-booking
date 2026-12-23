import { Text } from 'react-native';
import { Button } from '../ui/Button.tsx';
import { Sheet } from '../ui/Sheet.tsx';
import { styles } from '../../styles/common.styles.ts';
import type { BookingPartProps } from '../../contracts/booking/booking-part-props.ts';

/**
 * Render the booking dialog using the owning feature contract.
 */
export default function BookingCancellation({ vm }: BookingPartProps) {
  const { cancel, setCancel, ready, cancelBooking } = vm;
  return (
    <Sheet visible={cancel !== null} close={() => setCancel(null)} title="Cancelar esta reserva">
      <Text style={styles.body}>Se liberará el horario para volver a reservarlo.</Text>
      <Button selected disabled={!ready} onPress={cancelBooking}>
        Sí, cancelar reserva
      </Button>
    </Sheet>
  );
}
