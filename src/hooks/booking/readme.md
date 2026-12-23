# Estado y coordinación: booking

Módulo de `rn-studio-booking` en `src/hooks/booking`. Coordina estado React, efectos, acciones y reglas de servicios. storage gestiona hidratación y orden de escrituras.

## Archivos y módulos

- [use-booking-screen.ts](use-booking-screen.ts)
- [use-now.ts](use-now.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                        | Declaraciones      |
| ---------------------------------------------- | ------------------ |
| [use-booking-screen.ts](use-booking-screen.ts) | `useBookingScreen` |
| [use-now.ts](use-now.ts)                       | `useNow`           |

## Mantenimiento

Limpiar efectos al desmontar y conservar los estados de carga y error. El hook no debe asumir que el almacenamiento funciona.

Volver a [hooks](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
