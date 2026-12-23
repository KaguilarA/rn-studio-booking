import { SectionList, Text, View } from 'react-native';
import { styles } from '../../styles/common.styles.ts';
import { useBookingScreen } from '../../hooks/booking/use-booking-screen.ts';
import BookingHeader from '../../components/booking/BookingHeader.tsx';
import BookingRow from '../../components/booking/BookingRow.tsx';
import { lazy } from 'react';
import { LazySection } from '../../components/LazySection.tsx';

const BookingConfirmation = lazy(() => import('../../components/booking/BookingConfirmation'));

const BookingCancellation = lazy(() => import('../../components/booking/BookingCancellation'));

/**
 * Compose the booking screen while feature hooks own state and side effects.
 */
export default function BookingScreen() {
  const vm = useBookingScreen();
  const { selectedSlot, cancel, sections } = vm;
  return (
    <>
      <SectionList
        sections={sections}
        keyExtractor={(b) => b.id}
        contentContainerStyle={styles.content}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={<BookingHeader vm={vm} />}
        renderSectionHeader={({ section }) => (
          <View style={{ marginVertical: 16, gap: 10 }}>
            <Text style={styles.heading}>
              {section.title} · {section.data.length}
            </Text>
            {section.data.length === 0 && (
              <Text style={styles.muted}>Todavía no hay reservas en esta sección.</Text>
            )}
          </View>
        )}
        renderItem={({ item }) => <BookingRow vm={vm} item={item} />}
        ItemSeparatorComponent={() => <View style={styles.divider} />}
      />
      {selectedSlot && (
        <LazySection>
          <BookingConfirmation vm={vm} />
        </LazySection>
      )}
      {cancel && (
        <LazySection>
          <BookingCancellation vm={vm} />
        </LazySection>
      )}
    </>
  );
}
