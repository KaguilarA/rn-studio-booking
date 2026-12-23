# Pruebas de rn-studio-booking

Ejecuta npm test. Node ejecuta estos casos de servicios y adaptadores sin montar pantallas React Native.

## [booking.test.ts](booking.test.ts)

- intervals may touch without overlapping
- professionals have independent availability
- service duration must fit before closing
- past slots are disabled
- booked interval blocks all overlapping half-hour slots
- confirmation rechecks availability and blocks duplicate reservations
- confirmation rejects malformed names, past and off-grid times
- cancellation releases the slot
- calendar crosses year and month boundaries locally
- storage validation rejects invalid services and duplicate IDs
- stored timestamps must be canonical UTC instants

Las pruebas de reglas no cubren por sí solas teclado, lectores de pantalla, ciclo nativo o todas las carreras de efectos React.

[Guía de pruebas](../docs/TESTING.md) · [Evidencia registrada](../docs/VALIDATION.md)
