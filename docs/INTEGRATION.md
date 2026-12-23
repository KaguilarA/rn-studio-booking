# Integraciones de Studio Booking

Existe un backend de ejemplo separado: [rust-studio-booking-api](https://github.com/KaguilarA/rust-studio-booking-api). No está conectado automáticamente a esta app.

Punto actual de la funcionalidad: [src/hooks/booking/use-booking-screen.ts](../src/hooks/booking/use-booking-screen.ts). Introduce un adaptador en src/api/. Consulta servicios/profesionales y slots del servidor, confirma mediante POST y atiende conflictos. La app calcula en hora local; el servidor define calendario/jornada UTC. Convierte instantes solo para presentación y no combines ambos cálculos de disponibilidad.

El host de desarrollo del equipo y el loopback del teléfono son distintos. Configura el binding y origen exacto del backend para el entorno elegido; no presupongas que localhost del teléfono alcanza el ordenador. La API de demostración no aporta autenticación ni usuarios aislados.

[Datos](DATA_MODEL.md) · [Arquitectura](ARCHITECTURE.md)
