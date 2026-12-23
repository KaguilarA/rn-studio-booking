# Contratos TypeScript: booking

Módulo de `rn-studio-booking` en `src/contracts/booking`. Define tipos de dominio y props; cada contrato nombrado ocupa su propio archivo. shared contiene el estado del límite lazy.

## Archivos y módulos

- [booking-part-props.ts](booking-part-props.ts)
- [booking-row-props.ts](booking-row-props.ts)
- [booking.ts](booking.ts)
- [professional-id.ts](professional-id.ts)
- [service-id.ts](service-id.ts)
- [slot.ts](slot.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                        | Declaraciones      |
| ---------------------------------------------- | ------------------ |
| [booking-part-props.ts](booking-part-props.ts) | `BookingPartProps` |
| [booking-row-props.ts](booking-row-props.ts)   | `BookingRowProps`  |
| [booking.ts](booking.ts)                       | `Booking`          |
| [professional-id.ts](professional-id.ts)       | `ProfessionalId`   |
| [service-id.ts](service-id.ts)                 | `ServiceId`        |
| [slot.ts](slot.ts)                             | `Slot`             |

## Mantenimiento

Usar import type y evitar lógica o valores de runtime dentro de los contratos.

Volver a [contracts](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
