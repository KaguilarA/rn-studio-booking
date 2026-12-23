# Reglas y adaptadores: booking

Módulo de `rn-studio-booking` en `src/services/booking`. Los servicios de la funcionalidad contienen validación, reglas y transformaciones. storage es la frontera explícita con AsyncStorage.

## Archivos y módulos

- [booking.service.ts](booking.service.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                  | Declaraciones                                                                                                                        |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| [booking.service.ts](booking.service.ts) | `localDateKey`, `nextDays`, `serviceFor`, `endTime`, `isBooking`, `isBookings`, `overlaps`, `buildSlots`, `addBooking`, `formatTime` |

## Mantenimiento

Mantener las reglas puras; no importar React ni controles visuales. Concentrar I/O de almacenamiento en su adaptador.

Volver a [services](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
