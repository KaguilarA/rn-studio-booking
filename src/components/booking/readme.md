# Presentación nativa: booking

Módulo de `rn-studio-booking` en `src/components/booking`. Contiene piezas visuales por funcionalidad, controles compartidos en ui y LazySection para Suspense y errores de carga.

## Archivos y módulos

- [BookingCancellation.tsx](BookingCancellation.tsx)
- [BookingConfirmation.tsx](BookingConfirmation.tsx)
- [BookingHeader.tsx](BookingHeader.tsx)
- [BookingRow.tsx](BookingRow.tsx)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                            | Declaraciones         |
| -------------------------------------------------- | --------------------- |
| [BookingCancellation.tsx](BookingCancellation.tsx) | `BookingCancellation` |
| [BookingConfirmation.tsx](BookingConfirmation.tsx) | `BookingConfirmation` |
| [BookingHeader.tsx](BookingHeader.tsx)             | `BookingHeader`       |
| [BookingRow.tsx](BookingRow.tsx)                   | `BookingRow`          |

## Mantenimiento

Usar props y callbacks; no ejecutar HTTP ni acceder a AsyncStorage desde componentes.

Volver a [components](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
