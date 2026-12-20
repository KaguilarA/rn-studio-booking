import { useMemo, useState } from "react";
import { SectionList, Text, View } from "react-native";
import {
  addBooking,
  buildSlots,
  endTime,
  formatTime,
  isBookings,
  localDateKey,
  nextDays,
  professionals,
  serviceFor,
  services,
  type Booking,
  type ProfessionalId,
  type ServiceId,
} from "../domain/booking";
import { useNow } from "../hooks/useNow";
import { usePersistentState } from "../hooks/usePersistentState";
import { Button, Field, Header, Notice, Sheet, styles } from "../ui/components";
import { colors } from "../ui/theme";

const initialBookings: Booking[] = [];

export function MainScreen() {
  const store = usePersistentState(
    "studio.bookings.v1",
    initialBookings,
    isBookings,
  );
  const now = useNow();
  const [selectedDay, setDay] = useState(localDateKey(now));
  const day = selectedDay < localDateKey(now) ? localDateKey(now) : selectedDay;
  const [service, setService] = useState<ServiceId>("cut");
  const [professional, setProfessional] = useState<ProfessionalId>("alex");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [cancel, setCancel] = useState<Booking | null>(null);
  const days = nextDays(now);
  const slots = useMemo(
    () => buildSlots(day, service, professional, store.value, now),
    [day, service, professional, store.value, now],
  );
  const ready = store.status === "ready";
  const sections = [
    {
      title: "Próximas visitas",
      data: store.value
        .filter((b) => endTime(b) > now.getTime())
        .sort((a, b) => a.startAt.localeCompare(b.startAt)),
    },
    {
      title: "Historial",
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
      setName("");
      setError("");
      setNotice(
        `Reserva confirmada para ${formatTime(candidate.startAt)}. Te esperamos.`,
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo reservar.");
    }
  }

  return (
    <>
      <SectionList
        sections={sections}
        keyExtractor={(b) => b.id}
        contentContainerStyle={styles.content}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={
          <View style={{ gap: 18, marginBottom: 18 }}>
            <Header
              brand="STUDIO / SLOW BEAUTY"
              title={"Un momento\nsolo para ti."}
              subtitle="Elige tu servicio y encuentra un espacio en nuestra agenda."
            />
            <View style={[styles.card, { backgroundColor: colors.accent }]}>
              <Text style={[styles.heading, { color: "#fff" }]}>
                Tu próxima pausa, reservada.
              </Text>
              <Text style={{ color: "#ffe8dd", lineHeight: 23 }}>
                Lunes a domingo · 09:00–18:00{"\n"}Horario local del dispositivo
                · Precios en USD
              </Text>
            </View>
            <Text style={styles.heading}>01 / El servicio</Text>
            {services.map((s) => (
              <Button
                key={s.id}
                selected={service === s.id}
                onPress={() => {
                  setService(s.id);
                  setSelectedSlot(null);
                }}
              >
                {s.name} · {s.minutes} min · ${s.price}
              </Button>
            ))}
            <Text style={styles.heading}>02 / Con quién</Text>
            <View style={styles.row}>
              {professionals.map((p) => (
                <Button
                  key={p.id}
                  selected={professional === p.id}
                  onPress={() => {
                    setProfessional(p.id);
                    setSelectedSlot(null);
                  }}
                >
                  {p.name}
                </Button>
              ))}
            </View>
            <Text style={styles.heading}>03 / Tu día</Text>
            <View style={styles.row}>
              {days.map((d) => (
                <Button
                  key={d.key}
                  selected={d.key === day}
                  onPress={() => {
                    setDay(d.key);
                    setSelectedSlot(null);
                  }}
                >
                  {d.label}
                </Button>
              ))}
            </View>
            <Text style={styles.heading}>04 / Un espacio disponible</Text>
            <Text style={styles.muted}>
              Los horarios ocupados o que ya pasaron aparecen deshabilitados.
            </Text>
            {store.status === "loading" && (
              <Text style={styles.muted}>Recuperando reservas…</Text>
            )}
            <Notice message={store.error} />
            {store.status === "error" && (
              <Button onPress={store.reset}>Restablecer agenda local</Button>
            )}
            <View style={styles.row}>
              {slots.map((slot) => (
                <Button
                  key={slot.startAt}
                  disabled={!slot.available || !ready}
                  label={`${formatTime(slot.startAt)}${slot.reason === "occupied" ? ", ocupado" : slot.reason === "past" ? ", pasado" : ", disponible"}`}
                  onPress={() => {
                    setSelectedSlot(slot.startAt);
                    setError("");
                  }}
                >
                  {formatTime(slot.startAt)}
                </Button>
              ))}
            </View>
            {!slots.some((s) => s.available) && (
              <Text style={styles.muted}>
                No hay espacios para este servicio. Prueba otro día o
                profesional.
              </Text>
            )}
            {!!notice && (
              <Text accessibilityLiveRegion="polite" style={styles.body}>
                {notice}
              </Text>
            )}
            <Text style={styles.muted}>
              Agenda de demostración. Las reservas se guardan únicamente en este
              dispositivo; no se envían a un negocio real.
            </Text>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <View style={{ marginVertical: 16, gap: 10 }}>
            <Text style={styles.heading}>
              {section.title} · {section.data.length}
            </Text>
            {section.data.length === 0 && (
              <Text style={styles.muted}>
                Todavía no hay reservas en esta sección.
              </Text>
            )}
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.heading}>
              {serviceFor(item.serviceId).name}
            </Text>
            <Text style={styles.body}>
              {new Date(item.startAt).toLocaleDateString("es")} ·{" "}
              {formatTime(item.startAt)}–
              {formatTime(new Date(endTime(item)).toISOString())}
            </Text>
            <Text style={styles.muted}>
              {item.customer} ·{" "}
              {professionals.find((p) => p.id === item.professionalId)?.name}
            </Text>
            {Date.parse(item.startAt) > now.getTime() && (
              <Button disabled={!ready} onPress={() => setCancel(item)}>
                Cancelar reserva
              </Button>
            )}
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.divider} />}
      />
      <Sheet
        visible={selectedSlot !== null}
        close={() => setSelectedSlot(null)}
        title="Confirma tu visita"
      >
        <Text style={styles.heading}>{serviceFor(service).name}</Text>
        <Text style={styles.body}>
          {day} · {selectedSlot ? formatTime(selectedSlot) : ""} ·{" "}
          {serviceFor(service).minutes} min
        </Text>
        <Text style={styles.muted}>
          {professionals.find((p) => p.id === professional)?.name} · $
          {serviceFor(service).price} USD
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
      <Sheet
        visible={cancel !== null}
        close={() => setCancel(null)}
        title="Cancelar esta reserva"
      >
        <Text style={styles.body}>
          Se liberará el horario para volver a reservarlo.
        </Text>
        <Button
          selected
          disabled={!ready}
          onPress={() => {
            if (!cancel) return;
            store.update((current) =>
              current.filter((b) => b.id !== cancel.id),
            );
            setCancel(null);
            setNotice(
              "Reserva cancelada. El horario vuelve a estar disponible.",
            );
          }}
        >
          Sí, cancelar reserva
        </Button>
      </Sheet>
    </>
  );
}
